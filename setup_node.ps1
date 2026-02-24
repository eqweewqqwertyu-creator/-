$ErrorActionPreference = "Stop"

$NodeVersion = "v20.11.0"
$ZipName = "node-$NodeVersion-win-x64.zip"
$Url = "https://nodejs.org/dist/$NodeVersion/$ZipName"
$DestDir = Join-Path $PWD ".node_runtime"
$NodeExtractDir = Join-Path $DestDir "node-$NodeVersion-win-x64"

if (-not (Test-Path $NodeExtractDir)) {
    Write-Host "Downloading Node.js ($NodeVersion)..."
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri $Url -OutFile $ZipName -UseBasicParsing
    } catch {
        Write-Error "Failed to download Node.js. Please check your internet connection."
        exit 1
    }

    Write-Host "Extracting Node.js..."
    if (-not (Test-Path $DestDir)) {
        New-Item -ItemType Directory -Path $DestDir | Out-Null
    }
    
    Expand-Archive -Path $ZipName -DestinationPath $DestDir -Force
    
    # Cleanup zip
    Remove-Item $ZipName
    Write-Host "Node.js installed locally to $NodeExtractDir"
} else {
    Write-Host "Node.js already exists at $NodeExtractDir"
}

# Verify
$NodeExe = Join-Path $NodeExtractDir "node.exe"
if (Test-Path $NodeExe) {
    Write-Host "Node.js executable found."
    & $NodeExe -v
} else {
    Write-Error "Node.exe not found after extraction."
    exit 1
}
