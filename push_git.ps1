$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')

# Remove origin if exists to avoid error
git remote remove origin 2>$null

# Add new origin
git remote add origin https://github.com/eqweewqqwertyu-creator/-.git
git branch -M main

Write-Host "Pushing to GitHub..."
git push -u origin main
