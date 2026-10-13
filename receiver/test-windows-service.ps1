# Native lifecycle regression: stop/start and forced child exit must recover DNS.
# This intentionally interrupts only the installed receiver; run before matches.
param([string]$Root = 'C:\ProgramData\W3Ladder')
$ErrorActionPreference = 'Stop'
$python = Join-Path $Root 'runtime\python.exe'
$service = Get-CimInstance Win32_Service -Filter "Name='W3LadderDNS'"
if (!$service -or $service.PathName.Trim('"') -ne (Join-Path $Root 'w3ladder-dns.exe')) {
    throw 'Unexpected service executable; refusing to stop it.'
}
function Wait-Receiver {
    $deadline = [DateTime]::UtcNow.AddSeconds(40)
    do {
        Start-Sleep -Seconds 1
        $ports = @(Get-NetUDPEndpoint -LocalPort 53 -ErrorAction SilentlyContinue)
        if ($ports.Count -eq 1) {
            $owner = $ports[0].OwningProcess
            $process = Get-CimInstance Win32_Process -Filter "ProcessId=$owner"
            if ($process.ExecutablePath -ne $python -or $process.CommandLine -notlike '*run-windows.py*') {
                throw 'Unexpected process owns the DNS port.'
            }
            if (Get-NetTCPConnection -LocalPort 53 -State Listen -OwningProcess $owner -ErrorAction SilentlyContinue) {
                return $owner
            }
        }
    } until ([DateTime]::UtcNow -ge $deadline)
    throw 'Receiver did not bind both DNS ports.'
}
Start-Service W3LadderDNS
$before = Wait-Receiver
try {
    Stop-Service W3LadderDNS
    if (Get-Process -Id $before -ErrorAction SilentlyContinue) {
        throw 'Receiver process survived service termination.'
    }
} finally { Start-Service W3LadderDNS }
$restarted = Wait-Receiver
if ($before -eq $restarted) { throw 'Receiver did not restart.' }
# No manual start here: Windows Service Control Manager must recover this failure.
$watch = [Diagnostics.Stopwatch]::StartNew()
Stop-Process -Id $restarted -Force
try {
    $recovered = Wait-Receiver
    if ($recovered -eq $restarted) { throw 'Old receiver survived forced termination.' }
    if ((Get-Service W3LadderDNS).Status -ne 'Running') { throw 'Service did not recover.' }
} catch {
    Start-Service W3LadderDNS
    throw
}
[ordered]@{ stop_start=$true; previous_process_stopped=$true; automatic_recovery=$true;
    recovery_seconds=[Math]::Round($watch.Elapsed.TotalSeconds, 2);
    udp=$true; tcp=$true; account=$service.StartName; start_mode=$service.StartMode } | ConvertTo-Json
