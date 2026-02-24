$ErrorActionPreference = "Stop"
$ZipName = "MinGit-2.43.0-64-bit.zip"
$Url = "https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/MinGit-2.43.0-64-bit.zip"
$DestDir = Join-Path $PWD ".git_runtime"

# Remove existing zip if small (corrupt)
if (Test-Path $ZipName) {
    $Size = (Get-Item $ZipName).Length
    if ($Size -lt 1000000) { # Less than 1MB
        Write-Host "Existing zip is too small ($Size bytes), deleting..."
        Remove-Item $ZipName
    }
}

if (-not (Test-Path $ZipName)) {
    Write-Host "Downloading Git..."
    # Use curl.exe for better redirect handling
    curl.exe -L -o $ZipName $Url
}

if (Test-Path $ZipName) {
    $Size = (Get-Item $ZipName).Length
    Write-Host "Zip size: $Size bytes"
    
    if ($Size -gt 1000000) {
        Write-Host "Extracting..."
        if (-not (Test-Path $DestDir)) {
             New-Item -ItemType Directory -Path $DestDir -Force | Out-Null
        }
        # Use tar if available (Windows 10+ has tar)
        # tar -xf $ZipName -C $DestDir
        # Or Expand-Archive
        Expand-Archive -Path $ZipName -DestinationPath $DestDir -Force
        Write-Host "Extracted."
    } else {
        Write-Error "Download failed, file too small."
    }
} else {
    Write-Error "Download failed, file not found."
}

# Verify git.exe
$GitExe = Join-Path $DestDir "cmd\git.exe"
if (Test-Path $GitExe) {
    Write-Host "Git found at $GitExe"
    & $GitExe --version
} else {
    Write-Error "Git executable still not found."
}
