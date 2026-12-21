#requires -Version 5.1
param([string]$Installer)
$ErrorActionPreference='Stop'
# Use a fresh Windows PowerShell process. The optional unpacked installer
# provides the production map and profile validators, never its entry point.
if('HostMapInspection' -as [type]){throw 'Use a fresh PowerShell process for this fixture.'}
if($Installer){. $Installer}
$script:passed=0
$script:errors=@()
function Check-Bot2([bool]$Value,[string]$Case) {
    if($Value){$script:passed++}else{$script:errors+=$Case;Write-Host "FAILED $Case"}
}
function Check-Failure([scriptblock]$Block,[string]$Case) {
    $failed=$false
    try {& $Block}catch{$failed=$true}
    Check-Bot2 $failed $Case
}
function Copy-Value($Value){$Value|ConvertTo-Json -Depth 20 -Compress|ConvertFrom-Json}
function Read-Step {
    if(Test-Path -LiteralPath $script:Journal){Get-Content -LiteralPath $script:Journal -Raw -Encoding UTF8|ConvertFrom-Json}
}
function Set-Seats([int]$Players) {
    $script:live.lobby.humans=$Players
    foreach($seat in $script:live.lobby.slots){
        if($seat.number -le 4){$seat.status=if($seat.number -le $Players){2}else{0}}
    }
}
function Reset-HostCase([string]$Name,[int]$Players=0,[string]$Mode='empty') {
    $script:StateDirectory=Join-Path $sandbox $Name
    $script:Journal=Join-Path $StateDirectory 'journal.json'
    $script:Paths.Want=Join-Path $StateDirectory 'intent.json'
    $script:Config=[pscustomobject]@{maps=Join-Path $StateDirectory 'Download';site='';cli='';data=$StateDirectory}
    $null=[IO.Directory]::CreateDirectory($Config.maps)
    $script:BaseMap=Join-Path $Config.maps $script:MapFile
    [IO.File]::WriteAllText($BaseMap,'mapA'*256)
    $script:MapHash=(Get-FileHash -LiteralPath $BaseMap).Hash.ToLowerInvariant()
    $script:source=Join-Path $StateDirectory 'payload'
    [IO.File]::WriteAllText($source,'mapB'*256)
    $digest=(Get-FileHash -LiteralPath $source).Hash.ToLowerInvariant()
    $script:targetMap=Join-Path $Config.maps ('w3battle-host-'+$digest+'.w3x')
    $script:jobRow=[pscustomobject]@{id=[guid]::NewGuid().ToString();state='queued';mode=$Mode;size=(Get-Item -LiteralPath $source).Length;sha256=$digest;restore_local=$false}
    $script:profileRow=New-Bot2Profile $BaseMap
    $script:profileRow.next_number=1000250
    $script:profileRow.bot2_lobby_origin=1000040
    $script:live=[pscustomobject]@{running=$true;quitting=$false;last_error=$null;status='Lobby open';client_pid=521;
        lobby=[pscustomobject]@{name='[MMR>1550]SurvChaos #210';humans=0;slots=@(1..17|ForEach-Object{
            [pscustomobject]@{number=$_;status=2;own=$_ -eq 17;observer=$false;computer=$_ -in 5..16}
        })}}
    Set-Seats $Players
    $script:fx=@{now=1800000000;writes=@();reports=@();heartbeats=@();receipt=0;offline=$false;detail='';fail='';downloads=0}
    Set-Bot2Wanted $Paths.Want $true
}

$parent=[IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd('\')
$sandbox=Join-Path $parent ('Bot2Agent-'+[guid]::NewGuid().ToString('N'))
$fixture=Join-Path $sandbox 'GHostMapAgent'
$null=New-Item -ItemType Directory -Path $fixture -Force
try {
    foreach($leaf in 'Agent.ps1','Bot2Agent.ps1'){
        Copy-Item -LiteralPath (Join-Path $PSScriptRoot $leaf) -Destination $fixture
    }
    # Small synthetic maps. Actual .w3x inspection has a separate integration test.
    [IO.File]::WriteAllText((Join-Path $fixture 'HostMapInspection.cs'),'public static class HostMapInspection { public static string Inspect(string path) {if(!System.IO.File.ReadAllText(path).StartsWith("map")) throw new System.Exception("Unsupported map");return "Survival Chaos Reborn 1.59c Ranked";} }')
    . (Join-Path $fixture 'Bot2Agent.ps1') -Action Library
    Check-Bot2 ($script:HostRoute -ceq '/v1/host-bots/bot2') 'isolated BOT2 API route'
    $script:MaintenancePath=Join-Path $sandbox 'not-bot1'
    $script:Paths=[pscustomobject]@{Root=$sandbox;Want=''}
    if($Installer){
        foreach($leaf in 'Agent.ps1','Bot2Agent.ps1','HostMapInspection.cs'){
            $script:AgentPins[$leaf]=(Get-FileHash -LiteralPath (Join-Path $fixture $leaf)).Hash
        }
    }else{
        $script:MapFile='Survival_Chaos_Reborn_1_59c_Ranked.w3x'
        function New-Bot2Profile($Map){[pscustomobject]@{map=$Map;next_number=0;bot2_lobby_origin=0;lobby_pattern='[MMR>1550]SurvChaos #{n}'}}
        function Get-Bot2VisibleNumber([string]$Name){if($Name -cmatch '^\[MMR>1550\]SurvChaos #([1-9][0-9]*)$'){[long]$Matches[1]}}
        function Get-Bot2InternalNumber($Profile,[long]$Visible){$Profile.bot2_lobby_origin+$Visible-1}
        function Test-Bot2Lobby($Status){
            $hostSeat=@($Status.lobby.slots|Where-Object {$_.own -and $_.number -eq 17 -and !$_.observer})
            return ($Status.running -and !$Status.last_error -and $Status.status -ceq 'Lobby open' -and
                (Get-Bot2VisibleNumber $Status.lobby.name) -and $hostSeat.Count -eq 1)
        }
        function Assert-Bot2File($File,$Digest){if((Get-FileHash -LiteralPath $File).Hash -ine $Digest){throw 'Map hash mismatch.'}}
        function Assert-Bot2Profile($Profile,$Map){if(!(SameMap $Profile.map $Map)){throw 'Unexpected profile map.'}}
        function Get-Bot2VerifiedMap($Paths,$Profile,$Map){
            if(SameMap $Profile.map $Map){return $Map}
            if(SameMap $Profile.map $targetMap){return $targetMap}
            throw 'Unexpected active map.'
        }
    }
    function Get-NowSeconds {$fx.now}
    function Get-Bot2Supervisor {if(!$fx.offline){'fixture'}}
    function Set-Bot2Wanted($File,[bool]$Enabled){SaveJson $File @{version=1;hosting=$Enabled;quit=$false}}
    function Test-Bot2Wanted($File){(Get-Content -LiteralPath $File -Raw|ConvertFrom-Json).hosting}
    function Start-Sleep([int]$Seconds){$fx.now+=$Seconds}
    function InvokeBotCli([string[]]$Arguments){
        switch($Arguments[0]){
            'profile-get'{return Copy-Value $profileRow}
            'status'{return Copy-Value $script:live}
            'stop'{
                $fx.writes+='stop';$script:live.running=$false;$script:live.status='Stopped'
                Set-Bot2Wanted $Paths.Want $false
                return @{accepted='stop';quitting=$false}
            }
            'profile-set'{
                if($Arguments[1] -ne '--file' -or $Arguments[2] -ine (Join-Path $StateDirectory 'profile-map-patch.json')){throw 'Unexpected patch path.'}
                $patch=Get-Content -LiteralPath $Arguments[2] -Raw -Encoding UTF8|ConvertFrom-Json
                Check-Bot2 ((@($patch.PSObject.Properties.Name|Sort-Object) -join ',') -ceq 'lobby_pattern,map' -and $patch.lobby_pattern -ceq $profileRow.lobby_pattern) 'only map and original name pattern in profile update'
                $fx.writes+='set';$profileRow.map=$patch.map
                if($fx.fail -eq 'save'){$fx.fail='';throw 'Lost save acknowledgement.'}
                return @{accepted='profile-set'}
            }
            'host'{
                $fx.writes+='host';$script:live.running=$true;$script:live.status='Lobby open'
                $script:live.lobby.name='[MMR>1550]SurvChaos #'+($profileRow.next_number-$profileRow.bot2_lobby_origin+1)
                $profileRow.next_number++;Set-Seats 0;Set-Bot2Wanted $Paths.Want $true
                return @{accepted='host'}
            }
            default {throw 'Unexpected CLI operation.'}
        }
    }
    $transitions=@{queued='downloading','failed';downloading='waiting','applying','failed';waiting='waiting','applying','failed';
        applying='verifying','rolling_back','succeeded','rolled_back','failed';verifying='verifying','succeeded','rolling_back','rolled_back';
        rolling_back='rolling_back','rolled_back','failed'}
    function Api([string]$Route,$Body=$null,[string]$File=$null,[long]$Size=0){
        if($Route -ceq '/next'){return @{job=(Copy-Value $jobRow)}}
        if($Route -ceq '/heartbeat'){
            $fx.heartbeats+=@(Copy-Value $Body)
            if($fx.fail -eq 'heartbeat'){throw 'Simulated heartbeat outage.'}
            if($fx.fail -eq 'missing-status' -and $Body.verify_from){return @{ok=$true}}
            if($fx.fail -eq 'missing-receipt'){return @{ok=$true}}
            return @{ok=$true;registered=($Body.verify_from -and $fx.receipt -ge $Body.verify_from)}
        }
        if($Route -ceq ('/jobs/'+$jobRow.id+'/file')){
            if((Split-Path -Parent $File) -ine $Config.maps -or $Size -ne $jobRow.size){throw 'Bad transfer.'}
            $fx.downloads++;[IO.File]::Copy($source,$File,$false);return
        }
        if($Route -ceq ('/jobs/'+$jobRow.id+'/report')){
            $state=$Body.state
            if($state -eq 'applying' -and $fx.fail -eq 'cancel'){$jobRow.state='cancelled';throw 'Cancelled before apply.'}
            if($state -eq 'applying' -and $fx.fail -eq 'race'){$script:live.status='Starting in 1 s'}
            if($state -eq 'applying' -and $fx.fail -eq 'arrival'){Set-Seats 2}
            if($state -notin $transitions[$jobRow.state]){throw "Invalid transition $($jobRow.state) -> $state"}
            if($fx.fail -eq ('reject-'+$state)){$fx.fail='';throw 'Temporary reporting failure.'}
            $fx.reports+=$state;$jobRow.state=$state;$fx.detail=$Body.message
            if($fx.fail -eq ('lose-'+$state)){$fx.fail='';throw 'Result accepted but response lost.'}
            return @{ok=$true}
        }
        throw 'Unexpected API route.'
    }

    Reset-HostCase 'heartbeat' 2
    Send-SiteHeartbeat
    $beat=$fx.heartbeats[-1]
    Check-Bot2 ($beat.lobby_number -eq 1000249 -and $beat.status -ceq 'Lobby open' -and $beat.humans -eq 2) 'online number from name #210 + origin, not next_number'
    $script:live.status='Starting in 10 s';Send-SiteHeartbeat
    Check-Bot2 ($fx.heartbeats[-1].lobby_number -eq 1000249) 'number retained during countdown'
    $script:live.status='Game in progress';Send-SiteHeartbeat
    Check-Bot2 ($null -eq $fx.heartbeats[-1].lobby_number) 'inactive lobby not advertised in game'
    $script:live.status='Lobby open';$profileRow.map='\\?\'+$BaseMap
    try {Send-SiteHeartbeat;Check-Bot2 ($fx.heartbeats[-1].map -ceq $script:MapFile) 'heartbeat with Windows extended path'}
    catch {Check-Bot2 $false ('heartbeat with Windows extended path: '+$_.Exception.Message)}

    Reset-HostCase 'lifecycle' 1
    Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).phase -eq 'waiting' -and $jobRow.state -eq 'waiting' -and !$fx.writes.Count) 'default waits for empty lobby'
    Set-Seats 0;Invoke-AgentTick $false
    $op=Read-Step
    Check-Bot2 ($op.phase -eq 'verify' -and $op.number -eq 1000250 -and $jobRow.state -eq 'verifying') 'capture lower bound before rehost'
    Check-Bot2 (($fx.writes -join ',') -ceq 'stop,set,host' -and (SameMap $profileRow.map $targetMap) -and $profileRow.next_number -eq 1000251) 'one switch with unchanged origin and a single reservation'
    $fx.receipt=1000249
    Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).placed -and $fx.heartbeats[-1].verify_from -eq 1000250 -and $jobRow.state -eq 'verifying') 'previous game cannot confirm new map'
    $fx.receipt=1000250
    Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'succeeded' -and !(Read-Step) -and $fx.heartbeats[-1].previous.sha256 -ceq $MapHash) 'registered game commits previous map'
    Invoke-AgentTick $false
    Check-Bot2 ($fx.writes.Count -eq 3) 'terminal job never repeated'
    $jobRow.state='queued';$jobRow.id=[guid]::NewGuid().ToString();$jobRow.restore_local=$true;$jobRow.sha256=$MapHash
    Invoke-AgentTick $false
    Check-Bot2 ((SameMap $profileRow.map $BaseMap) -and $fx.downloads -eq 1 -and (Read-Step).phase -eq 'verify') 'explicit local restore without download'
    $fx.receipt=1000251;Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'succeeded' -and $profileRow.next_number -eq 1000252) 'restored game confirmed with a new receipt'

    Reset-HostCase 'occupied' 3 'immediate'
    Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).phase -eq 'verify' -and $fx.writes.Count -eq 3) 'immediate permits occupied lobby with a free seat'
    Reset-HostCase 'full' 4 'immediate'
    Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).phase -eq 'waiting' -and !$fx.writes.Count) 'full lobby untouched'
    Set-Seats 3;$script:live.lobby.slots[3].status=1
    Check-Bot2 (!(Test-ChangeWindow $script:live $true)) 'three guests and closed final slot are full'
    $script:live.lobby.slots[3].status=0
    foreach($phase in 'Starting in 1 s','Game countdown','Game in progress','Next lobby in 1 s'){
        $script:live.status=$phase;Invoke-AgentTick $false
        Check-Bot2 (!(Test-ChangeWindow $script:live $true) -and !$fx.writes.Count) "protected $phase"
    }
    $script:live.status='Lobby open';$script:live.lobby.humans=2
    Check-Bot2 (!(Test-ChangeWindow $script:live $true)) 'seat count disagreement'
    $script:live.lobby.humans=3;$script:live.lobby.slots[1].observer=$true
    Check-Bot2 (!(Test-ChangeWindow $script:live $true)) 'untrusted observer'
    $fx.now+=901;Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'failed' -and $fx.detail -eq 'empty_lobby_timeout' -and !$fx.writes.Count) 'deadline without restarting'
    Reset-HostCase 'cancel' 1
    Invoke-AgentTick $false
    $jobRow.state='cancelled';Set-Seats 0;Invoke-AgentTick $false
    Check-Bot2 (!(Read-Step) -and !$fx.writes.Count -and $jobRow.state -eq 'cancelled') 'cancelled while waiting'
    Reset-HostCase 'last-cancel'
    $fx.fail='cancel'
    Check-Failure {Invoke-AgentTick $false} 'last cancellation aborts applying'
    Invoke-AgentTick $false
    Check-Bot2 (!(Read-Step) -and !$fx.writes.Count -and $jobRow.state -eq 'cancelled') 'cancel race cleaned up without stop'
    foreach($race in 'race','arrival'){
        Reset-HostCase $race 1 'immediate'
        $fx.fail=$race;Invoke-AgentTick $false
        Check-Bot2 (!$fx.writes.Count -and $jobRow.state -ne 'verifying') "changed lobby before stop ($race)"
    }
    Reset-HostCase 'wrong-hash'
    [IO.File]::WriteAllText($source,'mapX'*256)
    Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'failed' -and !$fx.writes.Count -and !(Test-Path -LiteralPath $targetMap) -and
        !@(Get-ChildItem -LiteralPath $Config.maps -Filter '*.part').Count) 'wrong hash rejected and temporary download removed'
    Reset-HostCase 'changed-download' 1
    Invoke-AgentTick $false
    [IO.File]::WriteAllText($targetMap,'mapX'*256);Set-Seats 0;Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'failed' -and $fx.detail -eq 'checksum' -and !$fx.writes.Count) 'recheck downloaded map immediately before switch'

    foreach($loss in 'lose-verifying','lose-succeeded','reject-succeeded','heartbeat','missing-status'){
        Reset-HostCase $loss
        if($loss -eq 'lose-verifying'){
            $fx.fail=$loss
            Check-Failure {Invoke-AgentTick $false} 'verifying acknowledgement lost'
        }else{
            Invoke-AgentTick $false
            if($loss -in 'heartbeat','missing-status'){$fx.now+=1600}
            $fx.fail=$loss;$fx.receipt=1000250
            Check-Failure {Invoke-AgentTick $false} "response dropped ($loss)"
        }
        Check-Bot2 ((Read-Step).phase -in 'verify','done') "durable state after $loss"
        $fx.fail='';$fx.receipt=1000250
        Invoke-AgentTick $false
        Check-Bot2 ($jobRow.state -eq 'succeeded' -and !(Read-Step) -and $fx.writes.Count -eq 3) "retry without restart after $loss"
    }
    Reset-HostCase 'deadline'
    Invoke-AgentTick $false
    $fx.now+=1600;Set-Seats 1;Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).phase -eq 'verify' -and $fx.writes.Count -eq 3) 'occupied lobby not rolled back at timeout'
    Set-Seats 0;Invoke-AgentTick $false
    Check-Bot2 ((Read-Step).phase -eq 'restored' -and (SameMap $profileRow.map $BaseMap) -and $fx.writes.Count -eq 6) 'timeout rolls back only on empty lobby'
    Invoke-AgentTick $false
    Check-Bot2 ($jobRow.state -eq 'rolled_back' -and !(Read-Step) -and $profileRow.next_number -eq 1000252) 'rollback confirmed with advanced counter'
    Reset-HostCase 'damaged-original'
    Invoke-AgentTick $false
    [IO.File]::WriteAllText($BaseMap,'mapX'*256)
    $fx.now+=1600
    Check-Failure {Invoke-AgentTick $false} 'cannot restore changed original'
    Check-Bot2 ((Read-Step).phase -eq 'restore' -and $fx.writes.Count -eq 3 -and (SameMap $profileRow.map $targetMap)) 'damaged rollback map never replaces working map'
    Reset-HostCase 'identical-original'
    $jobRow.sha256=$script:MapHash
    Invoke-AgentTick $false
    Check-Bot2 (!$fx.writes.Count -and !$fx.downloads -and $jobRow.state -eq 'succeeded') 'no-op map change does not restart'
    foreach($recovery in 'online','offline','manual'){
        Reset-HostCase $recovery
        $fx.fail='save'
        Check-Failure {Invoke-AgentTick $false} "post-save failure in $recovery case"
        Check-Bot2 ((Read-Step).phase -eq 'restore' -and !$script:live.running) "record rollback for $recovery"
        $fx.offline=$recovery -ne 'online'
        if($recovery -eq 'manual'){
            SaveJson $Paths.Want @{version=1;hosting=$false;quit=$true}
            Check-Failure {Invoke-AgentTick $true} 'manual quit prevents offline rearm'
            Check-Bot2 ($fx.writes.Count -eq 2 -and !(Test-Bot2Wanted $Paths.Want)) 'manual stop respected'
            continue
        }
        Invoke-AgentTick $fx.offline
        Check-Bot2 ((Read-Step).phase -eq 'restored' -and (SameMap $profileRow.map $BaseMap) -and (Test-Bot2Wanted $Paths.Want)) "saved map restored $recovery"
        if($fx.offline){
            Check-Bot2 (($fx.writes -join ',') -ceq 'stop,set,set') 'offline recovery requests existing supervisor only'
            $script:live.running=$true;$script:live.status='Lobby open';$fx.offline=$false
        }
        Invoke-AgentTick $false
        Check-Bot2 ($jobRow.state -eq 'rolled_back' -and !(Read-Step)) "completed $recovery recovery"
    }
    Check-Bot2 (!(Test-Path -LiteralPath $script:MaintenancePath)) 'no BOT1 maintenance file'
    if($script:errors.Count){throw ("$($script:passed) passed. Failed: "+($script:errors -join ' | '))}
    "PASS $script:passed offline BOT2 agent checks ($($PSVersionTable.PSVersion))"
} finally {
    $checked=(Resolve-Path -LiteralPath $sandbox).Path
    if((Split-Path $checked -Parent) -ieq $parent -and (Split-Path $checked -Leaf) -cmatch '^Bot2Agent-[a-f0-9]{32}$'){
        Remove-Item -LiteralPath $checked -Recurse -Force
    }
}
