$ErrorActionPreference = "Stop"
$ZipName = "MinGit-2.43.0-64-bit.zip"
$DestDir = Join-Path $PWD ".git_runtime"

Write-Host "Extracting Git..."
if (Test-Path $ZipName) {
    if (-not (Test-Path $DestDir)) {
        New-Item -ItemType Directory -Path $DestDir -Force | Out-Null
    }
    Expand-Archive -Path $ZipName -DestinationPath $DestDir -Force
    Remove-Item $ZipName
    Write-Host "Git extracted."
} else {
    Write-Host "Zip file not found."
}

$GitExe = Join-Path $DestDir "cmd\git.exe"
if (Test-Path $GitExe) {
    Write-Host "Initializing Git..."
    $env:Path = "$(Join-Path $DestDir 'cmd');$env:Path"
    
    if (-not (Test-Path ".git")) {
        git init
        git config user.email "you@example.com"
        git config user.name "Your Name"
        
        # Add ignores
        if (-not (Test-Path ".gitignore")) {
            Set-Content .gitignore "node_modules/`n.next/`n.env.local`n.DS_Store`n.git_runtime/`n.node_runtime/"
        } else {
             Add-Content .gitignore "`n.git_runtime/`n.node_runtime/"
        }
        
        git add .
        git commit -m "Initial commit"
        Write-Host "Git repo initialized."
    } else {
        Write-Host "Git repo already exists."
        git add .
        git commit -m "Update"
    }
} else {
    Write-Error "Git executable not found after extraction."
}
