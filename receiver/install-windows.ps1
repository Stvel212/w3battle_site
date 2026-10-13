# Supply the existing collector key as a base64 UTF-8 line on standard input.
# Keep credentials out of command arguments, logs and the scheduled task XML.
# The Python ZIP must come from python.org; provide its published SHA-256.
param(
    [Parameter(Mandatory=$true)][string]$PythonZip,
    [Parameter(Mandatory=$true)][string]$PythonSha256,
    [string]$Root = 'C:\ProgramData\W3Ladder'
)
$ErrorActionPreference = 'Stop'
$taskName = 'W3Ladder DNS Receiver'
if (Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue) {
    throw 'Receiver already installed; preserve its queue and use a deliberate update.'
}
if ((Test-Path -LiteralPath $Root) -or
    (Get-NetUDPEndpoint -LocalPort 53 -ErrorAction SilentlyContinue) -or
    (Get-NetTCPConnection -LocalPort 53 -ErrorAction SilentlyContinue)) {
    throw 'Installation directory or DNS port is already in use.'
}
if ((Get-FileHash -LiteralPath $PythonZip -Algorithm SHA256).Hash -ne $PythonSha256) {
    throw 'Python download checksum mismatch.'
}
$keyBytes = [Convert]::FromBase64String([Console]::ReadLine())
try {
    if ([Text.Encoding]::UTF8.GetString($keyBytes) -cnotmatch '^[A-Za-z0-9_-]{43,128}$') {
        throw 'Invalid collector key.'
    }
    New-Item -ItemType Directory -Path $Root | Out-Null
    # Administrators manage the deployment; LocalService can only read its code/key.
    $acl = New-Object Security.AccessControl.DirectorySecurity
    $acl.SetAccessRuleProtection($true, $false)
    foreach ($sid in @('S-1-5-18', 'S-1-5-32-544', 'S-1-5-19')) {
        $rights = if ($sid -eq 'S-1-5-19') { 'ReadAndExecute' } else { 'FullControl' }
        $rule = New-Object Security.AccessControl.FileSystemAccessRule(
            (New-Object Security.Principal.SecurityIdentifier($sid)), $rights,
            'ContainerInherit,ObjectInherit', 'None', 'Allow')
        $acl.AddAccessRule($rule)
    }
    Set-Acl -LiteralPath $Root -AclObject $acl
    foreach ($directory in @('receiver', 'runtime', 'data')) {
        New-Item -ItemType Directory -Path (Join-Path $Root $directory) | Out-Null
    }
    $data = Join-Path $Root 'data'
    $dataAcl = Get-Acl -LiteralPath $data
    $dataAcl.AddAccessRule((New-Object Security.AccessControl.FileSystemAccessRule(
        (New-Object Security.Principal.SecurityIdentifier('S-1-5-19')), 'Modify',
        'ContainerInherit,ObjectInherit', 'None', 'Allow')))
    Set-Acl -LiteralPath $data -AclObject $dataAcl
    Add-Type -AssemblyName System.Security
    [IO.File]::WriteAllBytes((Join-Path $Root 'collector.dpapi'),
        [Security.Cryptography.ProtectedData]::Protect($keyBytes, $null,
            [Security.Cryptography.DataProtectionScope]::LocalMachine))
    Expand-Archive -LiteralPath $PythonZip -DestinationPath (Join-Path $Root 'runtime')
    # Embedded Python uses an explicit import path, independent of machine settings.
    $pth = @(Get-ChildItem (Join-Path $Root 'runtime') -Filter 'python*._pth')
    if ($pth.Count -ne 1) { throw 'Unexpected Python package layout.' }
    Add-Content -LiteralPath $pth[0].FullName -Value "`n..\receiver" -Encoding ASCII
    foreach ($file in @('serve.py', 'dnswire.py', 'outbox.py', 'test_receiver.py',
                       'run-windows.py', 'test_windows.py', 'test-windows-task.ps1')) {
        Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination (Join-Path $Root 'receiver')
    }
    $python = Join-Path $Root 'runtime\python.exe'
    & $python (Join-Path $Root 'receiver\test_receiver.py')
    if ($LASTEXITCODE -ne 0) { throw 'Receiver native tests failed.' }
    & $python (Join-Path $Root 'receiver\test_windows.py')
    if ($LASTEXITCODE -ne 0) { throw 'Windows credential/log tests failed.' }
    foreach ($protocol in @('UDP', 'TCP')) {
        New-NetFirewallRule -Name "W3Ladder-DNS-$protocol" -DisplayName "W3Ladder DNS $protocol" `
            -Direction Inbound -Action Allow -Protocol $protocol -LocalPort 53 `
            -Program $python -Profile Any | Out-Null
    }
    # The task directly owns the DNS process, so stopping it cannot orphan a child.
    $arguments = '"' + (Join-Path $Root 'receiver\run-windows.py') + '" --root "' + $Root + '"'
    $action = New-ScheduledTaskAction -Execute $python -Argument $arguments
    $principal = New-ScheduledTaskPrincipal -UserId 'S-1-5-19' -LogonType ServiceAccount
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew `
        -ExecutionTimeLimit ([TimeSpan]::Zero) -RestartCount 999 `
        -RestartInterval (New-TimeSpan -Minutes 1) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
    Register-ScheduledTask -TaskName $taskName -Action $action -Principal $principal `
        -Trigger (New-ScheduledTaskTrigger -AtStartup) -Settings $settings | Out-Null
    Start-ScheduledTask -TaskName $taskName
    $deadline = [DateTime]::UtcNow.AddSeconds(20)
    do {
        Start-Sleep -Milliseconds 500
        $udp = Get-NetUDPEndpoint -LocalPort 53 -ErrorAction SilentlyContinue
        $tcp = Get-NetTCPConnection -LocalPort 53 -State Listen -ErrorAction SilentlyContinue
    } until (($udp -and $tcp) -or [DateTime]::UtcNow -ge $deadline)
    if (!$udp -or !$tcp) { throw 'Receiver did not bind both DNS ports; inspect its task/logs.' }
    Write-Output 'Receiver installed: startup task, restricted account, UDP/TCP 53 listening.'
} finally {
    if ($keyBytes) { [Array]::Clear($keyBytes, 0, $keyBytes.Length) }
}
