$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "正在尝试推送到 GitHub..."
try {
    git push -u origin main
} catch {
    Write-Error "推送失败。如果你开启了VPN，请尝试配置Git代理，例如: git config --global http.proxy http://127.0.0.1:7890"
}
