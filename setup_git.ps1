$ErrorActionPreference = "Stop"

$GitVersion = "2.43.0"
$ZipName = "MinGit-$GitVersion-64-bit.zip"
$Url = "https://github.com/git-for-windows/git/releases/download/v$GitVersion.windows.1/$ZipName"
$DestDir = Join-Path $PWD ".git_runtime"

if (-not (Test-Path $DestDir)) {
    Write-Host "Downloading Git (MinGit $GitVersion)..."
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri $Url -OutFile $ZipName -UseBasicParsing
    } catch {
        Write-Error "Failed to download Git. Please check your internet connection."
        exit 1
    }

    Write-Host "Extracting Git..."
    New-Item -ItemType Directory -Path $DestDir -Force | Out-Null
    Expand-Archive -Path $ZipName -DestinationPath $DestDir -Force
    
    # Cleanup zip
    Remove-Item $ZipName
    Write-Host "Git installed locally to $DestDir"
} else {
    Write-Host "Git already exists at $DestDir"
}

# Verify
$GitExe = Join-Path $DestDir "cmd\git.exe"
if (Test-Path $GitExe) {
    Write-Host "Git executable found."
    & $GitExe --version
} else {
    Write-Error "Git executable not found."
    exit 1
}
