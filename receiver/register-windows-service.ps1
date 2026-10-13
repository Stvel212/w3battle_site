# Run as administrator after installing the runtime, protected key and queue folder.
param(
    [Parameter(Mandatory=$true)][string]$WinSW,
    [string]$Root = 'C:\ProgramData\W3Ladder'
)
$ErrorActionPreference = 'Stop'
if (Get-Service -Name W3LadderDNS -ErrorAction SilentlyContinue) {
    throw 'Receiver service already exists; preserve its data and update deliberately.'
}
# Pin the official https://github.com/winsw/winsw/releases/tag/v2.12.0 asset.
if ((Get-FileHash -LiteralPath $WinSW -Algorithm SHA256).Hash -ne
    'B5066B7BBDFBA1293E5D15CDA3CAAEA88FBEAB35BD5B38C41C913D492AADFC4F') {
    throw 'WinSW v2.12.0 download checksum mismatch.'
}
foreach ($file in @('runtime\python.exe', 'receiver\run-windows.py', 'collector.dpapi', 'data')) {
    if (!(Test-Path -LiteralPath (Join-Path $Root $file))) {
        throw "Receiver installation is incomplete: $file"
    }
}
$wrapper = Join-Path $Root 'w3ladder-dns.exe'
Copy-Item -LiteralPath $WinSW -Destination $wrapper
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'w3ladder-dns.xml') -Destination $Root
& $wrapper install
if ($LASTEXITCODE -ne 0) { throw 'Windows service registration failed.' }
Start-Service -Name W3LadderDNS
(Get-Service -Name W3LadderDNS).WaitForStatus('Running', (New-TimeSpan -Seconds 20))
