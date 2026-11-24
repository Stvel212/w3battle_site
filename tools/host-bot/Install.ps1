$ErrorActionPreference='Stop'
$InstallDirectory='C:\GHost\map-agent'
if(-not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)){throw 'Run the installer as Administrator.'}
$data='C:\Users\bot1\AppData\Local\GHostMapAgent'
$cli='C:\Users\bot1\AppData\Local\GHostReforged-Builds\bot1-20261124.1\ghost-reforged-cli.exe'
if((Get-FileHash -LiteralPath $cli).Hash -ne '22EA18D8ED0E740E507E148385B1A62C469DFD2276614161ED32BE146239B447'){throw 'The installed bot build differs from the verified build.'}
$botSid=([Security.Principal.NTAccount]::new("$env:COMPUTERNAME\bot1")).Translate([Security.Principal.SecurityIdentifier])
$systemSid=[Security.Principal.SecurityIdentifier]::new('S-1-5-18')
$adminSid=[Security.Principal.SecurityIdentifier]::new('S-1-5-32-544')
function SetAgentAcl([string]$Path,[bool]$Code) {
    $item=Get-Item -LiteralPath $Path
    if($item.Attributes -band [IO.FileAttributes]::ReparsePoint){throw 'An agent path is a reparse point.'}
    $acl=Get-Acl -LiteralPath $Path
    $acl.SetAccessRuleProtection($true,$false)
    foreach($rule in @($acl.Access)){$acl.RemoveAccessRuleSpecific($rule)}
    $inherit=if($item.PSIsContainer){[Security.AccessControl.InheritanceFlags]'ContainerInherit,ObjectInherit'}else{[Security.AccessControl.InheritanceFlags]::None}
    foreach($sid in @($systemSid,$adminSid,$botSid)) {
        $rights=if($sid -eq $botSid -and $Code){'ReadAndExecute'}else{'FullControl'}
        $acl.AddAccessRule([Security.AccessControl.FileSystemAccessRule]::new($sid,$rights,$inherit,[Security.AccessControl.PropagationFlags]::None,[Security.AccessControl.AccessControlType]::Allow))
    }
    Set-Acl -LiteralPath $Path -AclObject $acl
}
foreach($dir in @($InstallDirectory,$data)){
    if(Test-Path -LiteralPath $dir){if((Get-Item -LiteralPath $dir).Attributes -band [IO.FileAttributes]::ReparsePoint){throw 'An agent directory is a reparse point.'}}
    else{New-Item -ItemType Directory -Path $dir|Out-Null}
    SetAgentAcl $dir ($dir -eq $InstallDirectory)
    foreach($child in @(Get-ChildItem -LiteralPath $dir -Force)){
        if($child.PSIsContainer){throw 'Unexpected nested agent directory.'}
        SetAgentAcl $child.FullName ($dir -eq $InstallDirectory)
    }
}
$installLock=[IO.File]::Open((Join-Path $data 'agent.lock'),[IO.FileMode]::OpenOrCreate,[IO.FileAccess]::ReadWrite,[IO.FileShare]::None)
try {
if(Test-Path -LiteralPath (Join-Path $data 'journal.json')){throw 'A map operation is pending; do not replace the agent during an operation.'}
foreach($name in @('Agent.ps1','HostMapInspection.cs')){Copy-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Destination (Join-Path $InstallDirectory $name) -Force;SetAgentAcl (Join-Path $InstallDirectory $name) $true}
Unblock-File -LiteralPath (Join-Path $InstallDirectory 'Agent.ps1')
$utf8=New-Object Text.UTF8Encoding $false
$config=@{site='https://w3battle.net';cli=$cli;data='C:\Users\bot1\AppData\Local\GHostReforged';maps='C:\Users\bot1\Documents\Warcraft III\Maps\Download'}
[IO.File]::WriteAllText((Join-Path $data 'config.json'),($config|ConvertTo-Json),$utf8)
Write-Host 'In the site admin Map page, create a one-time agent pairing code. Enter it here only.'
$secure=Read-Host 'Pairing code (hidden)' -AsSecureString
$pointer=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try{$code=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)}finally{[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)}
if($code -notmatch '^[a-f0-9]{64}$'){throw 'Invalid pairing code.'}
$pair=@{code=$code;keyfile=('pair-'+[guid]::NewGuid().ToString('N')+'.dpapi')}
[IO.File]::WriteAllText((Join-Path $data 'pairing.json'),($pair|ConvertTo-Json),$utf8)
$code=$null;$pair=$null;$secure.Dispose()
$exe=Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'
$action=New-ScheduledTaskAction -Execute $exe -Argument ('-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File "'+(Join-Path $InstallDirectory 'Agent.ps1')+'"')
$principal=New-ScheduledTaskPrincipal -UserId "$env:COMPUTERNAME\bot1" -LogonType Interactive -RunLevel Limited
$trigger=New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 1)
$settings=New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 50) -StartWhenAvailable
Register-ScheduledTask -TaskName 'GHost-bot1-map-agent' -Action $action -Principal $principal -Trigger $trigger -Settings $settings -Force|Out-Null
} finally {$installLock.Dispose()}
Start-ScheduledTask -TaskName 'GHost-bot1-map-agent'
Write-Host 'Agent task installed and started. The bot map was not changed. Check agent status in /admin/map.'
