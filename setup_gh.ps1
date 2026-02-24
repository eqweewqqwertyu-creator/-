$ErrorActionPreference = "Stop"
$GhVersion = "2.40.0"
$ZipName = "gh_${GhVersion}_windows_amd64.zip"
$Url = "https://github.com/cli/cli/releases/download/v${GhVersion}/${ZipName}"
$DestDir = Join-Path $PWD ".gh_runtime"

if (-not (Test-Path $DestDir)) {
    Write-Host "Downloading GitHub CLI..."
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri $Url -OutFile $ZipName -UseBasicParsing
    
    Write-Host "Extracting GitHub CLI..."
    Expand-Archive -Path $ZipName -DestinationPath $DestDir -Force
    Remove-Item $ZipName
    
    # Move binary up one level for easier access if nested
    $NestedDir = Join-Path $DestDir "gh_${GhVersion}_windows_amd64"
    if (Test-Path $NestedDir) {
        Move-Item -Path "$NestedDir\bin\*" -Destination $DestDir -Force
        Remove-Item -Recurse -Force $NestedDir
    }
    
    Write-Host "GitHub CLI installed."
} else {
    Write-Host "GitHub CLI already installed."
}
