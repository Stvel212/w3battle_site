#requires -Version 5.1
param([ValidateSet('Pair','Tick','RecoverOffline','Library')][string]$Action='Tick')
$ErrorActionPreference='Stop'
. (Join-Path $PSScriptRoot 'Agent.ps1') -StateDirectory $PSScriptRoot -LibraryOnly -Bot2Library
$script:Token=$null

function Initialize-SiteBot {
    $id=[Security.Principal.WindowsIdentity]::GetCurrent()
    if($id.Name -ine ($env:COMPUTERNAME+'\bot2') -or
       ([Security.Principal.WindowsPrincipal]::new($id)).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator) -or
       !(Get-Process -Id $PID).SessionId -or $PSVersionTable.PSEdition -ne 'Desktop' -or ![Environment]::Is64BitProcess){
        throw 'Use ordinary Windows PowerShell as bot2.'
    }
    $script:Paths=Get-Bot2Paths ([Environment]::GetFolderPath('LocalApplicationData'))
    if($PSScriptRoot -ine (Join-Path $Paths.Root 'GHostMapAgent')){throw 'Wrong agent directory.'}
    Assert-Bot2Agent $Paths
    $maps=Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Warcraft III\Maps\Download'
    $script:BaseMap=Join-Path $maps $script:MapFile
    $script:Config=[pscustomobject]@{site='https://w3battle.net';data=$Paths.Data;cli=$Paths.Cli;maps=$maps}
}

function Read-AgentKey([string]$Path) {
    $item=Get-Item -LiteralPath $Path
    if(($item.Attributes -band [IO.FileAttributes]::ReparsePoint) -or $item.Length -gt 8192){throw 'Invalid key file.'}
    $bytes=[Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($Path),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)
    try{
        $value=[Text.Encoding]::ASCII.GetString($bytes)
        if($value -cnotmatch '\A[a-f0-9]{64}\z'){throw 'Invalid agent key.'}
        $value
    }finally{[Array]::Clear($bytes,0,$bytes.Length)}
}

function Connect-SiteAgent([string]$Key) {
    if(Test-Path -LiteralPath $script:Journal){throw 'A map job is pending. Wait until it is complete.'}
    # Retain an encrypted pending key if the server reply is lost. No pairing code on disk.
    $next=Join-Path $StateDirectory 'new-key.dpapi'
    if(!(Test-Path -LiteralPath $next)){
        $rng=[Security.Cryptography.RandomNumberGenerator]::Create()
        $random=New-Object byte[] 32
        try{
            $rng.GetBytes($random)
            $bytes=[Text.Encoding]::ASCII.GetBytes([BitConverter]::ToString($random).Replace('-','').ToLowerInvariant())
            $enc=[Security.Cryptography.ProtectedData]::Protect($bytes,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)
            [IO.File]::WriteAllBytes($next,$enc)
        }finally{
            $rng.Dispose()
            [Array]::Clear($random,0,$random.Length)
            if($bytes){[Array]::Clear($bytes,0,$bytes.Length)}
        }
    }
    $newKey=Read-AgentKey $next
    $secure=Read-Host 'Only the BOT2 pairing code from w3battle.net/admin/map (hidden)' -AsSecureString
    $ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try{
        $code=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim()
        if($code -cnotmatch '\A[a-f0-9]{64}\z'){throw 'Wrong pairing code format.'}
        $reply=Api '/pair' @{code=$code;token=$newKey}
        if($reply.ok -ne $true -or $reply.bot -cne 'bot2'){throw 'Pairing not confirmed.'}
    }finally{
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
        $secure.Dispose()
        $code=$null
    }
    if([IO.File]::Exists($Key)){[IO.File]::Replace($next,$Key,$Key+'.previous')}else{[IO.File]::Move($next,$Key)}
    $script:Token=Read-AgentKey $Key
    Send-SiteHeartbeat
    'BOT2 PAIRED. Heartbeat accepted. No change to the map or the rating.'
}

function Get-SiteMap {
    $profile=InvokeBotCli @('profile-get')
    $file=Get-Bot2VerifiedMap $Paths $profile $BaseMap
    Metadata $file
}
function Send-SiteHeartbeat([long]$VerifyFrom=0) {
    $profile=InvokeBotCli @('profile-get')
    $s=InvokeBotCli @('status')
    $meta=Metadata ($profile.map -replace '^\\\\\?\\','')
    $report=@{map=$meta.name;map_title=$meta.title;sha256=$meta.sha256;build='BOT2 1550+ site v1';status='Transition';humans=0}
    $visible=Get-Bot2VisibleNumber $s.lobby.name
    if($s.running -and !$s.quitting -and !$s.last_error -and $visible -and
       ($s.status -ceq 'Lobby open' -or $s.status -cmatch '^Starting in \d+ s$') -and
       $null -ne $s.lobby.humans -and $s.lobby.humans -in 0,1,2,3,4) {
        $report.status=$s.status
        $report.humans=[int]$s.lobby.humans
        $report.lobby_number=Get-Bot2InternalNumber $profile $visible
    }elseif(!$s.running){$report.status='Stopped'}
    elseif($s.last_error){$report.status='Error'}
    $history=Join-Path $StateDirectory 'previous.json'
    if(Test-Path -LiteralPath $history){
        $old=Get-Content -LiteralPath $history -Raw -Encoding UTF8|ConvertFrom-Json
        if([IO.File]::Exists($old.path)){$report.previous=ReportView $old}
    }
    if($VerifyFrom){$report.verify_from=$VerifyFrom}
    $ack=Api '/heartbeat' $report
    if($ack.ok -ne $true){throw 'No heartbeat confirmation.'}
    if($VerifyFrom){
        if($ack.registered -isnot [bool]){throw 'Missing registration status. Will retry.'}
        return $ack.registered
    }
}

function Assert-MapTarget($Meta) {
    $hash=$Meta.sha256
    if($hash -cnotmatch '\A[a-f0-9]{64}\z'){throw 'Map hash invalid.'}
    $target=if($hash -ieq $script:MapHash){$BaseMap}else{Join-Path $Config.maps ("w3battle-host-$hash.w3x")}
    if(!(SameMap $target $Meta.path)){throw 'Invalid map destination.'}
    Assert-Bot2File $target $hash
    $checked=Metadata $target
    if($checked.sha256 -cne $hash -or $checked.size -ne $Meta.size){throw 'Map hash or size mismatch.'}
    $checked
}
function Get-RequestedMap($Job) {
    if($Job.restore_local){
        $prev=Get-Content -LiteralPath (Join-Path $StateDirectory 'previous.json') -Raw -Encoding UTF8|ConvertFrom-Json
        if($prev.sha256 -cne $Job.sha256 -or $prev.size -ne $Job.size){throw 'Previous map hash mismatch.'}
        return Assert-MapTarget $prev
    }
    $path=if($Job.sha256 -ieq $script:MapHash){$BaseMap}else{Join-Path $Config.maps ('w3battle-host-'+$Job.sha256+'.w3x')}
    if(![IO.File]::Exists($path)){
        $temp=Join-Path $Config.maps ('bot2-'+[guid]::NewGuid().ToString('N')+'.part')
        try{
            Api ('/jobs/'+$Job.id+'/file') $null $temp $Job.size
            Assert-Bot2File $temp $Job.sha256
            [HostMapInspection]::Inspect($temp)|Out-Null
            [IO.File]::Move($temp,$path)
        }finally{if([IO.File]::Exists($temp)){Remove-Item -LiteralPath $temp}}
    }
    Assert-MapTarget ([pscustomobject]@{path=$path;sha256=$Job.sha256;size=$Job.size})
}

function Test-ChangeWindow($Status,[bool]$Occupied) {
    if(!(Test-Bot2Lobby $Status) -or $Status.quitting -isnot [bool] -or $Status.quitting -or $Status.client_pid -le 0 -or
        ($Status.lobby.humans -isnot [int] -and $Status.lobby.humans -isnot [long]) -or $Status.lobby.humans -notin 0,1,2,3){return $false}
    $seats=@($Status.lobby.slots|Where-Object {$_.number -ge 1 -and $_.number -le 16})
    if(!@($seats|Where-Object {$_.status -eq 0 -and !$_.observer}).Count){return $false}
    $people=@($Status.lobby.slots|Where-Object {$_.status -eq 2 -and !$_.own -and !$_.computer})
    if(@($people|Where-Object {$_.observer}).Count){return $false}
    return ($people.Count -eq $Status.lobby.humans -and ($Occupied -or !$people.Count))
}
function Set-SiteMap($Meta) {
    $verified=Assert-MapTarget $Meta
    $before=InvokeBotCli @('profile-get')
    SetMap $verified.path
    $after=InvokeBotCli @('profile-get')
    Assert-Bot2Profile $after $verified.path
    if($after.next_number -ne $before.next_number -or $after.bot2_lobby_origin -ne $before.bot2_lobby_origin){
        throw 'Unexpected counter change.'
    }
}
function Save-Operation($Op){SaveJson $script:Journal $Op}
function Complete-Operation($Op,[string]$State,[string]$Detail) {
    $Op.phase='done';$Op.result=$State;$Op.detail=$Detail;Save-Operation $Op
    Send-Result $Op
}
function Send-Result($Op) {
    $remote=(Api '/next').job
    if($remote.id -eq $Op.job.id -and $remote.state -notin @('succeeded','failed','cancelled','rolled_back')){
        Progress $Op.job $Op.result $Op.detail
    }elseif(!$remote -or ($remote.id -eq $Op.job.id -and $remote.state -ne $Op.result -and $remote.state -ne 'cancelled')){
        throw 'Cannot confirm job result.'
    }
    Remove-Item -LiteralPath $script:Journal
    try{Send-SiteHeartbeat}catch{Log 'Heartbeat deferred.'}
}
function Request-Restore($Op) {
    $Op.phase='restore';Save-Operation $Op
    try{Progress $Op.job 'rolling_back' 'restoring'}catch{Log 'Restore notification deferred.'}
}
function Restore-SiteMap($Op,[bool]$Offline){
    $old=Assert-MapTarget $Op.old
    $current=InvokeBotCli @('profile-get')
    if(!(SameMap $current.map $Op.target.path) -and !(SameMap $current.map $old.path)){throw 'Unexpected active map.'}
    if($Offline){
        if(@(Get-Bot2Supervisor $Paths).Count -or (Test-Bot2Wanted $Paths.Want)){throw 'Controller active.'}
        $intent=[IO.File]::ReadAllText($Paths.Want)|ConvertFrom-Json
        if($intent.quit -ne $false){throw 'Manual quit detected.'}
    }else{
        $s=InvokeBotCli @('status')
        if($s.quitting -ne $false){throw 'Controller is quitting.'}
        if($s.running){
            if($s.status -eq 'Lobby open' -and (SameMap $current.map $old.path) -and (Test-Bot2Lobby $s)){
                Complete-Operation $Op 'rolled_back' 'rolled_back'
                return
            }
            # Never close a full or occupied lobby, a countdown or an active game on rollback.
            if(!(Test-ChangeWindow $s $false) -and !($s.last_error -and !$s.lobby -and $s.status -match 'Retrying automatically')){return}
            StopHosting
        }
    }
    Set-SiteMap $old
    if($Offline){Set-Bot2Wanted $Paths.Want $true}else{InvokeBotCli @('host')|Out-Null}
    $Op.phase='restored';Save-Operation $Op
}

function Get-NowSeconds {[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()}

function Start-MapJob($Job) {
    if($Job.id -cnotmatch '\A[a-f0-9-]{36}\z' -or $Job.sha256 -cnotmatch '\A[a-f0-9]{64}\z' -or
        $Job.mode -notin 'empty','immediate' -or $Job.size -lt 512 -or $Job.size -gt 536870912){throw 'Invalid map command.'}
    $op=[pscustomobject]@{job=$Job;phase='download';old=$null;target=$null;result='';detail='';deadline=0;number=0;placed=$false}
    Save-Operation $op
    Progress $Job 'downloading'
    try {
        $op.old=Get-SiteMap
        $op.target=Get-RequestedMap $Job
    }catch{
        $why=FailureCode $_.Exception.Message
        Complete-Operation $op 'failed' $why
        return
    }
    Progress $Job 'waiting'
    $op.phase='waiting';$op.deadline=(Get-NowSeconds)+900
    Save-Operation $op
    Invoke-MapWindow $op
}

function Invoke-MapWindow($Op) {
    $job=$Op.job
    $live=(Api '/next').job
    if($live.id -ne $job.id -or $live.state -ne 'waiting'){
        Complete-Operation $Op 'failed' 'not_changed'
        return
    }
    if((Get-NowSeconds) -gt $Op.deadline){Complete-Operation $Op 'failed' 'empty_lobby_timeout';return}
    $immediate=($job.mode -ceq 'immediate')
    $s=InvokeBotCli @('status')
    if(!(Test-ChangeWindow $s $immediate)){return}
    $current=Get-SiteMap
    if($current.sha256 -ne $Op.old.sha256){Complete-Operation $Op 'failed' 'not_changed';return}
    try{$null=Assert-MapTarget $Op.target}catch{Complete-Operation $Op 'failed' 'checksum';return}
    # Serialize with operator updates. Cancellation must fail closed even after the last poll.
    Progress $job 'applying'
    $checked=InvokeBotCli @('status')
    if(!(Test-ChangeWindow $checked $immediate) -or $checked.client_pid -ne $s.client_pid -or $checked.lobby.humans -ne $s.lobby.humans -or
       $checked.lobby.name -cne $s.lobby.name -or !(Test-Bot2Wanted $Paths.Want)){
        Complete-Operation $Op 'failed' 'not_changed'
        return
    }
    if($Op.old.sha256 -ceq $Op.target.sha256){Complete-Operation $Op 'succeeded' 'already_active';return}
    $Op.phase='changing'
    Save-Operation $Op
    try {
        $last=InvokeBotCli @('status')
        if(!(Test-ChangeWindow $last $immediate) -or $last.client_pid -ne $s.client_pid -or $last.lobby.humans -ne $s.lobby.humans -or $last.lobby.name -cne $s.lobby.name){
            Complete-Operation $Op 'failed' 'not_changed'
            return
        }
        StopHosting
        Set-SiteMap $Op.target
        $Op.number=(InvokeBotCli @('profile-get')).next_number
        $Op.deadline=(Get-NowSeconds)+1500
        $null=InvokeBotCli @('host')
        $Op.phase='verify'
        Save-Operation $Op
    }catch{
        if($Op.phase -ne 'done'){Request-Restore $Op}
        throw
    }
    Progress $job 'verifying'
}

function Confirm-SiteMap($Op) {
    $s=InvokeBotCli @('status')
    if(!(SameMap (InvokeBotCli @('profile-get')).map $Op.target.path)){throw 'Map changed during verification.'}
    if(!$Op.placed -and (Test-Bot2Lobby $s)){
        $Op.placed=$true; Save-Operation $Op
    }
    # The receipt is for this collector and its new counter range, never a delayed
    # delivery of an earlier game. A validated start also implies the host seat.
    if(Send-SiteHeartbeat $Op.number){
        SaveJson (Join-Path $StateDirectory 'previous.json') $Op.old
        Complete-Operation $Op 'succeeded' 'applied'
        return
    }
    $now=Get-NowSeconds
    if($now -gt $Op.deadline -or (!$Op.placed -and $now -gt ($Op.deadline-1140))){
        # A player may still be waiting at the deadline. Keep checking for a real start.
        if((Test-ChangeWindow $s $false) -or !$s.running -or ($s.last_error -and !$s.lobby)){
            Request-Restore $Op
            Restore-SiteMap $Op $false
        }
        return
    }
    Progress $Op.job 'verifying'
}
function Invoke-AgentTick([bool]$Offline) {
    $op=$null
    if(Test-Path -LiteralPath $script:Journal){$op=Get-Content -LiteralPath $script:Journal -Raw -Encoding UTF8|ConvertFrom-Json}
    if($Offline) {
        if($op -and $op.phase -in 'changing','restore'){
            Request-Restore $op
            Restore-SiteMap $op $true
        }
        return
    }
    if($op -and $op.phase -eq 'verify'){Confirm-SiteMap $op;return}
    try{Send-SiteHeartbeat}catch{if(!$op -or $op.phase -notin 'changing','restore'){throw}}
    if(!$op) {
        $next=(Api '/next').job
        if($next -and $next.state -eq 'queued'){Start-MapJob $next}
        return
    }
    switch($op.phase) {
        'done' {Send-Result $op}
        'download' {Complete-Operation $op 'failed' 'not_changed'}
        'waiting' {Invoke-MapWindow $op}
        'changing' {Request-Restore $op;Restore-SiteMap $op $false}
        'restore' {Restore-SiteMap $op $false}
        'restored' {
            if((Test-Bot2Lobby (InvokeBotCli @('status'))) -and (SameMap (InvokeBotCli @('profile-get')).map $op.old.path)){
                Complete-Operation $op 'rolled_back' 'rolled_back'
            }
        }
        default {throw 'Unknown local operation.'}
    }
}
if($Action -eq 'Library'){return}
. (Join-Path (Split-Path $PSScriptRoot -Parent) 'Install-HsvdsBot2.ps1')
Initialize-SiteBot
$script:Journal=Join-Path $StateDirectory 'journal.json'
$key=Join-Path $StateDirectory 'key.dpapi'
$lock=[IO.File]::Open((Join-Path $StateDirectory 'agent.lock'),'OpenOrCreate','ReadWrite','None')
try{
    if($Action -eq 'Pair'){Connect-SiteAgent $key;return}
    $script:Token=Read-AgentKey $key
    $control=[IO.File]::Open($Paths.Lock,'OpenOrCreate','ReadWrite','None')
    try{
        if($Action -eq 'Tick' -and !@(Get-Bot2Supervisor $Paths).Count){return}
        Invoke-AgentTick ($Action -eq 'RecoverOffline')
    }finally{$control.Dispose()}
}catch{
    Log ('Agent failed: '+$_.Exception.GetType().Name)
    if($Action -eq 'Pair'){throw 'BOT2 pairing or first heartbeat failed. Verify the BOT2 tab, site and host status.'}
    exit 1
}finally{$lock.Dispose();$script:Token=$null}
