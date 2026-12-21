param([string]$StateDirectory = "$env:LOCALAPPDATA\GHostMapAgent", [switch]$LibraryOnly, [switch]$Bot2Library)
$ErrorActionPreference = 'Stop'
if($Bot2Library -and !$LibraryOnly){throw 'Use Bot2Agent.ps1 for the dedicated host.'}
$script:HostRoute=if($Bot2Library){'/v1/host-bots/bot2'}else{'/v1/host-bots/bot1'}
Add-Type -AssemblyName System.Security
Add-Type -AssemblyName System.Net.Http
if (-not ('HostMapInspection' -as [type])) { Add-Type -Path (Join-Path $PSScriptRoot 'HostMapInspection.cs') }
$script:Utf8 = New-Object System.Text.UTF8Encoding $false
$script:MetaCache = @{}
$script:MaintenancePath = 'C:\Users\Public\bot1-maintenance'
function SaveJson([string]$Path, $Value) {
    $temp=$Path+'.new'
    [IO.File]::WriteAllText($temp,($Value | ConvertTo-Json -Depth 20),$script:Utf8)
    if (!(Test-Path -LiteralPath $Path)) { [IO.File]::Move($temp,$Path);return }
    # A short Windows sharing violation must not turn a verified update into a rollback.
    for($retry=0;;$retry++){
        try{[IO.File]::Replace($temp,$Path,$Path+'.bak');return}
        catch [IO.IOException] {
            if($retry -ge 5 -or ($_.Exception.HResult -band 65535) -notin 32,33){throw}
            [Threading.Thread]::Sleep(100)
        }
    }
}
function Log([string]$Text) { Add-Content -LiteralPath (Join-Path $StateDirectory 'agent.log') -Value ((Get-Date -Format o)+' '+$Text) -Encoding UTF8 }
function FailureCode([string]$Text) {
    if($Text -match 'not supported|Unsupported map|compatibility review'){return 'unsupported_map'}
    if($Text -match 'Fixed Player Settings'){return 'fixed_player_settings'}
    if($Text -match 'hash|size mismatch'){return 'checksum'}
    if($Text -match 'No empty lobby'){return 'empty_lobby_timeout'}
    if($Text -match 'metadata|Expected four players|No MPQ|No Warcraft|war3map.w3i'){return 'invalid_map'}
    'not_changed'
}
function ReadChunk($Stream,[byte[]]$Buffer,[DateTime]$Deadline) {
    $remaining=[Math]::Min([int]::MaxValue,[Math]::Ceiling(($Deadline-[DateTime]::UtcNow).TotalMilliseconds))
    if($remaining -le 0){throw 'Site response timed out.'}
    $read=$Stream.ReadAsync($Buffer,0,$Buffer.Length)
    if(!$read.Wait([int]$remaining)){throw 'Site response timed out.'}
    $read.GetAwaiter().GetResult()
}
function Api([string]$Route, $Body=$null, [string]$File=$null, [long]$Size=0) {
    if ($Route -notmatch '^/(pair|heartbeat|next|jobs/[a-f0-9-]{36}/(report|file))$') {throw 'Invalid agent route.'}
    $handler=New-Object System.Net.Http.HttpClientHandler
    $handler.AllowAutoRedirect=$false
    $client=New-Object System.Net.Http.HttpClient $handler
    $client.Timeout=[TimeSpan]::FromSeconds($(if($File){300}else{20}))
    $deadline=[DateTime]::UtcNow.Add($client.Timeout)
    $method=if($null -eq $Body){[Net.Http.HttpMethod]::Get}else{[Net.Http.HttpMethod]::Post}
    $request=New-Object System.Net.Http.HttpRequestMessage $method,($script:Config.site+$script:HostRoute+$Route)
    if($script:Token) {$request.Headers.Authorization=New-Object Net.Http.Headers.AuthenticationHeaderValue 'Bearer',$script:Token}
    if($null -ne $Body) {$request.Content=[Net.Http.StringContent]::new(($Body|ConvertTo-Json -Depth 12),[Text.Encoding]::UTF8,'application/json')}
    try {
        $response=$client.SendAsync($request,[Net.Http.HttpCompletionOption]::ResponseHeadersRead).GetAwaiter().GetResult()
        try {
            if(-not $response.IsSuccessStatusCode) {throw ('Site request rejected: HTTP '+[int]$response.StatusCode)}
            if($File) {
                if($response.Content.Headers.ContentLength -ne $Size -or $Size -le 0 -or $Size -gt 536870912) {throw 'Map download size mismatch.'}
                $downloadInput=$response.Content.ReadAsStreamAsync().GetAwaiter().GetResult()
                $output=[IO.File]::Open($File,[IO.FileMode]::CreateNew,[IO.FileAccess]::Write,[IO.FileShare]::None)
                try {$buffer=New-Object byte[] 65536;[long]$total=0;while(($n=ReadChunk $downloadInput $buffer $deadline) -gt 0){$total+=$n;if($total -gt $Size){throw 'Map download too large.'};$output.Write($buffer,0,$n)};if($total -ne $Size){throw 'Incomplete map download.'}}finally{$output.Dispose();$downloadInput.Dispose()}
                return
            }
            $jsonInput=$response.Content.ReadAsStreamAsync().GetAwaiter().GetResult();$memory=New-Object IO.MemoryStream
            try{$buffer=New-Object byte[] 4096;while(($n=ReadChunk $jsonInput $buffer $deadline) -gt 0){if($memory.Length+$n -gt 65536){throw 'Oversized site response.'};$memory.Write($buffer,0,$n)};$text=$script:Utf8.GetString($memory.ToArray())}finally{$memory.Dispose();$jsonInput.Dispose()}
            $text | ConvertFrom-Json
        } finally {$response.Dispose()}
    } finally {$request.Dispose();$client.Dispose();$handler.Dispose()}
}
function InvokeBotCli([string[]]$Arguments) {
    $text=& $script:Config.cli --data-dir $script:Config.data @Arguments
    if($LASTEXITCODE -ne 0){throw 'The bot controller rejected the operation.'}
    ($text -join "`n") | ConvertFrom-Json
}
function Metadata([string]$Path) {
    $item=Get-Item -LiteralPath $Path
    $key=$item.FullName+'|'+$item.LastWriteTimeUtc.Ticks+'|'+$item.Length
    if(!$script:MetaCache.ContainsKey($key)) {
        $script:MetaCache[$key]=[pscustomobject]@{path=$item.FullName;name=$item.Name;title=[HostMapInspection]::Inspect($item.FullName);size=$item.Length;sha256=(Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant()}
    }
    $script:MetaCache[$key]
}
function ReportView($Meta) { @{name=$Meta.name;title=$Meta.title;size=$Meta.size;sha256=$Meta.sha256} }
function SameMap([string]$First,[string]$Second) {
    if($First.StartsWith('\\?\')){$First=$First.Substring(4)}
    if($Second.StartsWith('\\?\')){$Second=$Second.Substring(4)}
    [IO.Path]::GetFullPath($First).Equals([IO.Path]::GetFullPath($Second),[StringComparison]::OrdinalIgnoreCase)
}
function Heartbeat {
    $profile=InvokeBotCli @('profile-get'); $status=InvokeBotCli @('status'); $meta=Metadata $profile.map
    $report=@{map=$meta.name;map_title=$meta.title;sha256=$meta.sha256;build=(Split-Path (Split-Path $script:Config.cli) -Leaf);status=[string]$status.status}
    if($null -ne $status.lobby.humans){$report.humans=[int]$status.lobby.humans}
    $last=Join-Path $StateDirectory 'previous.json'
    if(Test-Path -LiteralPath $last){$report.previous=ReportView (Get-Content -LiteralPath $last -Raw -Encoding UTF8 | ConvertFrom-Json)}
    Api '/heartbeat' $report | Out-Null
}
function Progress($Job,[string]$State,[string]$Message='') {Api ('/jobs/'+$Job.id+'/report') @{state=$State;message=$Message} | Out-Null;Log ($Job.id+' '+$State)}
function SetMap([string]$Path) {
    $profile=InvokeBotCli @('profile-get')
    # The CLI merges this patch into its current profile; next_number stays authoritative.
    $patch=@{map=$Path;lobby_pattern=$profile.lobby_pattern}
    $file=Join-Path $StateDirectory 'profile-map-patch.json';SaveJson $file $patch
    InvokeBotCli @('profile-set','--file',$file) | Out-Null
}
function StopHosting {
    InvokeBotCli @('stop') | Out-Null
    $deadline=(Get-Date).AddSeconds(45)
    do {Start-Sleep -Seconds 2;$s=InvokeBotCli @('status');if($s.running -eq $false){return}}while((Get-Date) -lt $deadline)
    throw 'The controller did not stop hosting.'
}
function WaitLobby([int]$Minutes=6) {
    $deadline=(Get-Date).AddMinutes($Minutes)
    do {
        $s=InvokeBotCli @('status');$own=@($s.lobby.slots | Where-Object {$_.own -eq $true})
        if($s.running -eq $true -and $s.status -eq 'Lobby open' -and !$s.last_error -and @($s.lobby.slots).Count -eq 17 -and $own.Count -eq 1 -and $own[0].number -eq 17 -and $own[0].observer -eq $false){return}
        Start-Sleep -Seconds 5
    }while((Get-Date) -lt $deadline)
    throw 'HostBot did not take slot 17.'
}
function ReleaseMaintenance {
    $file=Join-Path $StateDirectory 'journal.json'
    $j=Get-Content -LiteralPath $file -Raw -Encoding UTF8 | ConvertFrom-Json
    if(Test-Path -LiteralPath $script:MaintenancePath){
        $owner=Get-Content -LiteralPath $script:MaintenancePath -Raw -Encoding UTF8
        if($owner.Trim() -eq $j.job.id){Remove-Item -LiteralPath $script:MaintenancePath}
    }
}
function Restore($Journal) {
    if(!$Journal.old){throw 'Recovery needs the saved previous map.'}
    $old=Metadata $Journal.old.path
    if($old.sha256 -ne $Journal.old.sha256){throw 'Previous map hash changed.'}
    $p=InvokeBotCli @('profile-get');$s=InvokeBotCli @('status')
    if(!(SameMap $p.map $Journal.old.path) -or $s.status -ne 'Lobby open' -or $s.running -ne $true -or $s.last_error){
        StopHosting;SetMap $Journal.old.path;InvokeBotCli @('host') | Out-Null
    }
    WaitLobby
    try {Heartbeat}catch{Log 'Status delivery postponed after local recovery.'}
}
function Finish($Journal,[string]$State,[string]$Message) {
    $Journal.phase='done';$Journal.result=$State;$Journal.message=$Message
    SaveJson (Join-Path $StateDirectory 'journal.json') $Journal
    ReleaseMaintenance
    Progress $Journal.job $State $Message
    Remove-Item -LiteralPath (Join-Path $StateDirectory 'journal.json')
}
function ProcessJob($Job) {
    if($Job.id -notmatch '^[a-f0-9-]{36}$' -or $Job.sha256 -notmatch '^[a-f0-9]{64}$' -or $Job.mode -notin @('empty','immediate') -or $Job.size -le 0 -or $Job.size -gt 536870912){throw 'Invalid map command.'}
    $journal=[pscustomobject]@{job=$Job;old=$null;phase='download';maintenanceOwned=$false;result='';message=''}
    SaveJson (Join-Path $StateDirectory 'journal.json') $journal
    try {
        Progress $Job 'downloading'
        if($Job.restore_local) {
            $last=Get-Content -LiteralPath (Join-Path $StateDirectory 'previous.json') -Raw -Encoding UTF8 | ConvertFrom-Json
            if($last.sha256 -ne $Job.sha256){throw 'The saved previous map changed.'};$path=$last.path
        } else {
            $path=Join-Path $script:Config.maps ('w3battle-host-'+$Job.sha256+'.w3x')
            if(!(Test-Path -LiteralPath $path)) {
                $temp=Join-Path $script:Config.maps ('w3battle-download-'+[guid]::NewGuid().ToString('N')+'.tmp')
                try {Api ('/jobs/'+$Job.id+'/file') $null $temp $Job.size;if((Get-FileHash -LiteralPath $temp).Hash.ToLowerInvariant() -ne $Job.sha256){throw 'Map hash mismatch.'};[HostMapInspection]::Inspect($temp)|Out-Null;[IO.File]::Move($temp,$path)}
                finally {if(Test-Path -LiteralPath $temp){Remove-Item -LiteralPath $temp}}
            }
        }
        $meta=Metadata $path
        if($meta.sha256 -ne $Job.sha256 -or $meta.size -ne $Job.size){throw 'Map hash or size mismatch.'}
        $cliHash=(Get-FileHash -LiteralPath $script:Config.cli).Hash
        if($cliHash -ne '22EA18D8ED0E740E507E148385B1A62C469DFD2276614161ED32BE146239B447'){throw 'The bot build needs a compatibility review.'}
        Progress $Job 'waiting'
        $deadline=(Get-Date).AddMinutes(15);$ready=$false
        do {
            Heartbeat
            $s=InvokeBotCli @('status')
            if($s.running -ne $true -or $s.last_error){throw 'The bot is not hosting normally.'}
            if($Job.mode -eq 'immediate' -or ($s.status -eq 'Lobby open' -and $null -ne $s.lobby.humans -and $s.lobby.humans -eq 0)){$ready=$true;break}
            Progress $Job 'waiting';Start-Sleep -Seconds 10
        }while((Get-Date) -lt $deadline)
        if(!$ready){throw 'No empty lobby within 15 minutes; the map was not changed.'}
        $profile=InvokeBotCli @('profile-get');$journal.old=Metadata $profile.map
        # Claim maintenance exclusively, without taking another operator's maintenance flag.
        $stream=[IO.File]::Open($script:MaintenancePath,[IO.FileMode]::CreateNew,[IO.FileAccess]::Write,[IO.FileShare]::Read)
        try {$bytes=$script:Utf8.GetBytes($Job.id);$stream.Write($bytes,0,$bytes.Length)}finally{$stream.Dispose()}
        $journal.maintenanceOwned=$true;SaveJson (Join-Path $StateDirectory 'journal.json') $journal
        Progress $Job 'applying' # A cancelled/revoked command must fail here, before stopping the host.
        $journal.phase='changing';SaveJson (Join-Path $StateDirectory 'journal.json') $journal
        StopHosting;SetMap $path
        $since=[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
        InvokeBotCli @('host') | Out-Null
        try {Progress $Job 'verifying'}catch{Log 'Status delivery postponed after starting the host.'}
        $deadline=(Get-Date).AddMinutes(25);$seatDeadline=(Get-Date).AddMinutes(6);$placed=$false;$registered=$false
        do {
            $s=InvokeBotCli @('status');$own=@($s.lobby.slots | Where-Object {$_.own -eq $true})
            if($s.status -eq 'Lobby open' -and !$s.last_error -and @($s.lobby.slots).Count -eq 17 -and $own.Count -eq 1 -and $own[0].number -eq 17 -and $own[0].observer -eq $false){$placed=$true}
            if(!$placed -and (Get-Date) -gt $seatDeadline){throw 'HostBot did not take slot 17.'}
            $lines=@(Get-Content -LiteralPath (Join-Path $script:Config.data 'logs\hosting.log') -Tail 1500 -Encoding UTF8 | Where-Object {$_ -match '^unix=(\d+) ' -and [long]$Matches[1] -ge $since})
            if(@($lines | Where-Object {$_ -match 'did not confirm|rejected a ladder|No spare lobby color|preparation timed out|computer slot is missing|packet was changed'}).Count -ge 3){throw 'Repeated ladder preparation failure.'}
            if($placed -and @($lines | Where-Object {$_ -match 'started game\(s\) registered'}).Count){$registered=$true;break}
            try {Heartbeat;Progress $Job 'verifying'}catch{Log 'Status delivery postponed; local verification continues.'}
            Start-Sleep -Seconds 10
        }while((Get-Date) -lt $deadline)
        if(!$registered){throw 'No registered game within 25 minutes.'}
        if(!(SameMap (InvokeBotCli @('profile-get')).map $path)){throw 'The selected map changed during verification.'}
        SaveJson (Join-Path $StateDirectory 'previous.json') $journal.old
        Finish $journal 'succeeded' 'applied'
        try {Heartbeat}catch{Log 'Status delivery postponed after success.'}
    } catch {
        Log ('Job error: '+$_.Exception.Message)
        if($journal.phase -eq 'done'){throw} # The durable result will be resent on the next run.
        if($journal.phase -eq 'changing') {
            try {Progress $Job 'rolling_back' 'restoring'}catch{}
            Restore $journal
            Finish $journal 'rolled_back' 'rolled_back'
        } else {
            ReleaseMaintenance
            Finish $journal 'failed' (FailureCode $_.Exception.Message)
        }
    }
}
function RecoverJournal {
    $journalFile=Join-Path $StateDirectory 'journal.json'
    if(!(Test-Path -LiteralPath $journalFile)){return}
    $j=Get-Content -LiteralPath $journalFile -Raw -Encoding UTF8 | ConvertFrom-Json
    if($j.phase -eq 'done'){ReleaseMaintenance;Progress $j.job $j.result $j.message;Remove-Item -LiteralPath $journalFile}
    elseif($j.phase -eq 'changing'){try{Progress $j.job 'rolling_back' 'restoring'}catch{};Restore $j;Finish $j 'rolled_back' 'interrupted'}
    else {
        ReleaseMaintenance
        $current=Api '/next'
        if($current.job.id -eq $j.job.id -and $current.job.state -notin @('cancelled','failed','succeeded','rolled_back')){
            if($current.job.state -eq 'applying'){Progress $j.job 'rolling_back';Restore $j;Finish $j 'rolled_back' 'interrupted'}
            else{Finish $j 'failed' 'not_changed'}
        } else {Remove-Item -LiteralPath $journalFile}
    }
}
function RunAgent {
    $script:Config=Get-Content -LiteralPath (Join-Path $StateDirectory 'config.json') -Raw -Encoding UTF8 | ConvertFrom-Json
    if($script:Config.site -ne 'https://w3battle.net' -or [Security.Principal.WindowsIdentity]::GetCurrent().Name -notlike '*\bot1'){throw 'Run the agent as bot1 for https://w3battle.net only.'}
    $key=Join-Path $StateDirectory 'key.dpapi';$pending=Join-Path $StateDirectory 'pairing.json'
    if(Test-Path -LiteralPath $pending) {
        $pair=Get-Content -LiteralPath $pending -Raw -Encoding UTF8 | ConvertFrom-Json
        $code=$pair.code
        if($pair.keyfile -notmatch '^pair-[a-f0-9]{32}\.dpapi$'){throw 'Invalid local pairing state.'}
        $pairKey=Join-Path $StateDirectory $pair.keyfile
        # Save the key before the one-time exchange: a lost response must not lose the identity.
        if(Test-Path -LiteralPath $pairKey){$script:Token=$script:Utf8.GetString([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($pairKey),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser))}
        else{
            $bytes=New-Object byte[] 32;$rng=[Security.Cryptography.RandomNumberGenerator]::Create();try{$rng.GetBytes($bytes)}finally{$rng.Dispose()}
            $script:Token=([BitConverter]::ToString($bytes)).Replace('-','').ToLowerInvariant()
            [IO.File]::WriteAllBytes($pairKey,[Security.Cryptography.ProtectedData]::Protect($script:Utf8.GetBytes($script:Token),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser))
        }
        Api '/pair' @{code=$code;token=$script:Token}|Out-Null
        [IO.File]::WriteAllBytes($key,[IO.File]::ReadAllBytes($pairKey))
        Remove-Item -LiteralPath $pending
        Remove-Item -LiteralPath $pairKey
    }
    $script:Token=$script:Utf8.GetString([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($key),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser))
    RecoverJournal
    Heartbeat
    $next=Api '/next'
    if($next.job -and $next.job.state -eq 'queued'){ProcessJob $next.job}
}
if(!$LibraryOnly) {
    $lock=$null
    try {$lock=[IO.File]::Open((Join-Path $StateDirectory 'agent.lock'),[IO.FileMode]::OpenOrCreate,[IO.FileAccess]::ReadWrite,[IO.FileShare]::None)}catch{exit 0}
    try {RunAgent}catch{
        Log ('Agent needs attention: '+$_.Exception.Message)
        try {
            $file=Join-Path $StateDirectory 'journal.json'
            if(Test-Path -LiteralPath $file){$j=Get-Content -LiteralPath $file -Raw -Encoding UTF8|ConvertFrom-Json;if($j.phase -eq 'changing'){Progress $j.job 'rolling_back' 'recovery_attention'}}
        }catch{}
        exit 1
    }finally{if($lock){$lock.Dispose()};$script:Token=$null}
}
