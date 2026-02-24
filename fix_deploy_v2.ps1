$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
git config --global http.proxy http://127.0.0.1:7897
git add .
git commit -m "Fix window not defined error - dynamic import"
git push