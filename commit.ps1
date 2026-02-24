$env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')
git config user.email "deploy@example.com"
git config user.name "Deploy User"
git commit -m "Initial commit"