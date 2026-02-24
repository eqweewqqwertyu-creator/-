$ErrorActionPreference = "Stop"

# Setup Node.js path
$NodeDir = Join-Path $PWD ".node_runtime\node-v20.11.0-win-x64"
$env:Path = "$NodeDir;$env:Path"

Write-Host "Node version: $(node -v)"

# Clean stale lock file
$LockFile = ".next\dev\lock"
if (Test-Path $LockFile) {
    Write-Host "Found stale lock file, removing..."
    Remove-Item -Force $LockFile
}

Write-Host "Starting Next.js directly..."
# Binding to 0.0.0.0 to ensure visibility
node node_modules/next/dist/bin/next dev -H 0.0.0.0
