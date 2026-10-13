# Native lifecycle check for an installed receiver. No game or other task is touched.
param([string]$Root = 'C:\ProgramData\W3Ladder')
$ErrorActionPreference = 'Stop'
$taskName = 'W3Ladder DNS Receiver'
$task = Get-ScheduledTask -TaskName $taskName
$python = Join-Path $Root 'runtime\python.exe'
if ($task.Actions.Count -ne 1 -or $task.Actions[0].Execute -ne $python -or
    $task.Actions[0].Arguments -notlike '*run-windows.py*') {
    throw 'Unexpected scheduled task; refusing to stop it.'
}
function Wait-Listener {
    $deadline = [DateTime]::UtcNow.AddSeconds(40)
    do {
        Start-Sleep -Seconds 1
        $ports = @(Get-NetUDPEndpoint -LocalPort 53 -ErrorAction SilentlyContinue)
        if ($ports.Count -eq 1) {
            $process = Get-CimInstance Win32_Process -Filter "ProcessId=$($ports[0].OwningProcess)"
            if ($process.ExecutablePath -ne $python -or $process.CommandLine -notlike '*run-windows.py*') {
                throw 'Unexpected process owns the DNS port.'
            }
            if (Get-NetTCPConnection -LocalPort 53 -State Listen -ErrorAction SilentlyContinue) {
                return $ports[0].OwningProcess
            }
        }
    } until ([DateTime]::UtcNow -ge $deadline)
    throw 'Receiver did not bind both DNS ports.'
}
Start-ScheduledTask -TaskName $taskName
$before = Wait-Listener
try {
    Stop-ScheduledTask -TaskName $taskName
    # Task termination is asynchronous; a two-second delay is not a valid oracle.
    $deadline = [DateTime]::UtcNow.AddSeconds(40)
    do {
        Start-Sleep -Seconds 1
        $alive = Get-Process -Id $before -ErrorAction SilentlyContinue
    } until (!$alive -or [DateTime]::UtcNow -ge $deadline)
    if ($alive) { throw 'Receiver process survived task termination.' }
} finally {
    Start-ScheduledTask -TaskName $taskName
}
$after = Wait-Listener
if ($before -eq $after) { throw 'Receiver did not restart.' }
[ordered]@{ restarted=$true; previous_process_stopped=$true;
    udp=$true; tcp=$true; account=$task.Principal.UserId } | ConvertTo-Json
