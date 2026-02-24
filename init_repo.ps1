$ErrorActionPreference = "Stop"

# Setup Git path
$GitDir = Join-Path $PWD ".git_runtime\cmd"
$env:Path = "$GitDir;$env:Path"

# Check if .git exists
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..."
    git init
    
    # Configure user (local only)
    git config user.email "you@example.com"
    git config user.name "Your Name"
    
    # Create .gitignore if not exists (already exists in project usually)
    if (-not (Test-Path ".gitignore")) {
        Set-Content .gitignore "node_modules/`n.next/`n.env.local`n.DS_Store`n.git_runtime/`n.node_runtime/"
    } else {
        # Append runtime dirs to gitignore if not present
        $ignore = Get-Content .gitignore
        if ($ignore -notcontains ".git_runtime/") {
            Add-Content .gitignore "`n.git_runtime/"
        }
        if ($ignore -notcontains ".node_runtime/") {
            Add-Content .gitignore "`n.node_runtime/"
        }
    }

    Write-Host "Adding files..."
    git add .
    
    Write-Host "Committing..."
    git commit -m "Initial commit"
    
    Write-Host "Git repository initialized and committed."
} else {
    Write-Host "Git repository already initialized."
    git status
}
