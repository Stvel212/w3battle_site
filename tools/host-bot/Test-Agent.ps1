$ErrorActionPreference='Stop'
$fixtures=Join-Path $PSScriptRoot ('.audit\test-'+[guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $fixtures -Force|Out-Null
. (Join-Path $PSScriptRoot 'Agent.ps1') -StateDirectory $fixtures -LibraryOnly
$script:MaintenancePath=Join-Path $fixtures 'maintenance'
$script:Config=[pscustomobject]@{cli=(Join-Path $fixtures 'test-build\ghost-reforged-cli.exe');data=$fixtures;maps=$fixtures;site='https://w3battle.net'}
New-Item -ItemType Directory -Path (Join-Path $fixtures 'logs')|Out-Null
$script:Now=[DateTime]::Now
function Get-Date {param([string]$Format) $script:Now=$script:Now.AddSeconds(1);if($Format){return $script:Now.ToString($Format)};$script:Now}
function Start-Sleep {param([int]$Seconds) $script:Now=$script:Now.AddSeconds($Seconds)}
function Get-FileHash {param([string]$LiteralPath,[string]$Algorithm) if($LiteralPath -eq $script:Config.cli){return [pscustomobject]@{Hash='22EA18D8ED0E740E507E148385B1A62C469DFD2276614161ED32BE146239B447'}};Microsoft.PowerShell.Utility\Get-FileHash -LiteralPath $LiteralPath -Algorithm SHA256}
function Metadata([string]$Path) {
    if($script:InvalidMap){throw 'Unsupported map.'}
    $new=$Path -like '*w3battle-host-*'
    [pscustomobject]@{path=$Path;name=[IO.Path]::GetFileName($Path);title='Survival Chaos Reborn 1.59c Ranked';sha256=$(if($new){'a'*64}else{'b'*64});size=2}
}
function InvokeBotCli([string[]]$Arguments) {
    $script:Calls+=($Arguments -join ' ')
    switch($Arguments[0]) {
        'profile-get' {return [pscustomobject]@{map=$script:Map;lobby_pattern='[MMR>1000]SurvChaos #{n}';next_number=4500}}
        'status' {return [pscustomobject]@{running=$script:Running;status=$(if($script:Running){'Lobby open'}else{'Stopped'});last_error=$null;lobby=[pscustomobject]@{humans=$script:Humans;slots=@(1..17|ForEach-Object{[pscustomobject]@{own=$_ -eq 17;number=$_;observer=$false}})}}}
        'stop' {$script:Running=$false;return @{accepted='stop'}}
        'host' {$script:Running=$true;return @{accepted='host'}}
        'profile-set' {
            $patch=Get-Content -LiteralPath $Arguments[2] -Raw -Encoding UTF8|ConvertFrom-Json
            if($patch.PSObject.Properties.Name -contains 'next_number' -or $patch.lobby_pattern -ne '[MMR>1000]SurvChaos #{n}'){throw 'Unrelated profile settings were changed.'}
            $script:Map=$patch.map
            if($script:FailSet -and $script:Map -like '*w3battle-host-*'){$script:FailSet=$false;throw 'Simulated post-save failure.'}
            return @{accepted='profile-set'}
        }
        default {throw 'Unexpected controller command.'}
    }
}
function Api([string]$Route,$Body=$null,[string]$File=$null,[long]$Size=0) {
    if($Route -eq '/next'){return @{job=@{id=$script:Job.id;state=$script:RemoteState}}}
    if($Route -like '*/report'){
        if($script:Cancel -and $Body.state -eq 'applying'){$script:RemoteState='cancelled';throw 'Cancelled.'}
        if($script:RejectResult -and $Body.state -eq 'succeeded'){throw 'Temporary site outage.'}
        if($script:RemoteState -eq 'cancelled' -and $Body.state -eq 'failed'){return @{ok=$true;state='cancelled'}}
        if($script:RemoteState -eq 'cancelled' -and $Body.state -ne 'cancelled'){throw 'Cancelled.'}
        $script:RemoteState=$Body.state;return @{ok=$true}
    }
    if($Route -eq '/heartbeat'){return @{ok=$true}}
    throw 'Unexpected site request.'
}
function Reset([string]$Mode='immediate') {
    foreach($name in @('journal.json','previous.json','maintenance')){ $p=Join-Path $fixtures $name;if(Test-Path -LiteralPath $p){Remove-Item -LiteralPath $p} }
    $script:Map=Join-Path $fixtures 'old.w3x';$script:Running=$true;$script:Humans=3;$script:Calls=@();$script:InvalidMap=$false;$script:FailSet=$false;$script:Cancel=$false;$script:RejectResult=$false;$script:RemoteState='queued'
    $script:Job=[pscustomobject]@{id=[guid]::NewGuid().ToString();sha256='a'*64;size=2;mode=$Mode;restore_local=$false}
    [IO.File]::WriteAllBytes((Join-Path $fixtures ('w3battle-host-'+('a'*64)+'.w3x')),[byte[]]@(1,2))
    [IO.File]::WriteAllText((Join-Path $fixtures 'logs\hosting.log'),('unix='+([DateTimeOffset]::UtcNow.ToUnixTimeSeconds()+100)+' elapsed=1s 1 started game(s) registered on w3battle.net.'))
}
function Check([bool]$Value,[string]$Label){if(!$Value){Write-Host ('Calls: '+($script:Calls -join ' | '));Write-Host ('Map: '+$script:Map);throw ('FAIL: '+$Label)}}
Check (SameMap '\\?\C:\Maps\Example.w3x' 'c:\maps\Example.w3x') 'Windows canonical map paths'
Reset;ProcessJob $script:Job
Check ($script:RemoteState -eq 'succeeded') 'immediate switch with players'
Check ($script:Map -like '*w3battle-host-*') 'new map selected'
Check (!(Test-Path -LiteralPath (Join-Path $fixtures 'journal.json'))) 'acknowledged journal cleared'
Check (!(Test-Path -LiteralPath $script:MaintenancePath)) 'owned maintenance released'
Check ((Get-Content -LiteralPath (Join-Path $fixtures 'previous.json') -Raw -Encoding UTF8|ConvertFrom-Json).path -like '*old.w3x') 'previous map saved'
Reset -Mode 'empty';ProcessJob $script:Job
Check ($script:RemoteState -eq 'failed') 'empty lobby wait times out'
Check (!($script:Calls -contains 'stop')) 'busy lobby never stopped on timeout'
Reset;$script:InvalidMap=$true;ProcessJob $script:Job
Check (!($script:Calls -contains 'stop')) 'unsupported map rejected before stopping'
Reset -Mode 'empty';$script:Humans=0;ProcessJob $script:Job
Check ($script:RemoteState -eq 'succeeded') 'empty lobby switches successfully'
Reset
[IO.File]::WriteAllText((Join-Path $fixtures 'logs\hosting.log'),'No registered game yet.')
ProcessJob $script:Job
Check ($script:RemoteState -eq 'rolled_back' -and $script:Map -like '*old.w3x' -and $script:Running) 'missing first game rolls back'
Reset
$errorLine='unix='+([DateTimeOffset]::UtcNow.ToUnixTimeSeconds()+100)+' elapsed=1s packet was changed'
[IO.File]::WriteAllLines((Join-Path $fixtures 'logs\hosting.log'),[string[]]@($errorLine,$errorLine,$errorLine))
ProcessJob $script:Job
Check ($script:RemoteState -eq 'rolled_back' -and $script:Map -like '*old.w3x') 'repeated ladder errors roll back'
Reset
[IO.File]::WriteAllText($script:MaintenancePath,'another-maintenance-operation')
ProcessJob $script:Job
Check (!($script:Calls -contains 'stop') -and (Get-Content -LiteralPath $script:MaintenancePath -Raw) -eq 'another-maintenance-operation') 'another operator maintenance flag is preserved'
Reset;$script:FailSet=$true;ProcessJob $script:Job
Check ($script:RemoteState -eq 'rolled_back' -and $script:Map -like '*old.w3x' -and $script:Running) 'partial profile write rolls back and restarts'
Reset;$script:Cancel=$true;ProcessJob $script:Job
Check (!($script:Calls -contains 'stop') -and $script:RemoteState -eq 'cancelled') 'cancellation before apply wins'
Reset;$script:RejectResult=$true
try{ProcessJob $script:Job}catch{}
$journal=Get-Content -LiteralPath (Join-Path $fixtures 'journal.json') -Raw -Encoding UTF8|ConvertFrom-Json
Check ($journal.phase -eq 'done' -and $journal.result -eq 'succeeded' -and $script:Map -like '*w3battle-host-*') 'lost result acknowledgement keeps durable success, without rollback'
$script:RejectResult=$false;Progress $journal.job $journal.result $journal.message
Check ($script:RemoteState -eq 'succeeded') 'result can be retried'
Reset
$old=Metadata $script:Map
$script:Map=Join-Path $fixtures ('w3battle-host-'+('a'*64)+'.w3x');$script:Running=$false;$script:RemoteState='applying'
SaveJson (Join-Path $fixtures 'journal.json') ([pscustomobject]@{job=$script:Job;old=$old;phase='changing';maintenanceOwned=$false;result='';message=''})
# Simulate loss of power in the tiny window between claiming maintenance and saving its flag.
[IO.File]::WriteAllText($script:MaintenancePath,$script:Job.id)
RecoverJournal
Check ($script:Map -like '*old.w3x' -and $script:Running -and $script:RemoteState -eq 'rolled_back') 'interrupted operation recovers the previous map'
Check (!(Test-Path -LiteralPath $script:MaintenancePath)) 'maintenance ownership survives interruption'
'PASS: path normalization, profile preservation, immediate switch, empty-lobby timeout, validation, partial-write rollback, cancellation, durable result retry, crash recovery.'
