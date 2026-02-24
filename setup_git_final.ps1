$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')

# Config git if not already
if ((git config --global user.email) -eq "") {
    git config --global user.email "you@example.com"
    git config --global user.name "Your Name"
}

# Init repo
if (-not (Test-Path ".git")) {
    git init
    # Add ignores
    if (-not (Test-Path ".gitignore")) {
        Set-Content .gitignore "node_modules/`n.next/`n.env.local`n.DS_Store`n.git_runtime/`n.node_runtime/"
    } else {
         Add-Content .gitignore "`n.git_runtime/`n.node_runtime/"
    }
    git add .
    git commit -m "Initial commit"
} else {
    git add .
    git commit -m "Update"
}

Write-Host "Git setup complete."
