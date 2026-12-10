# Provision the JOGJA IP MySQL database and application user, then migrate.
# Run it from any PowerShell — the prompt for admin rights (UAC) is raised
# automatically below:
#   powershell -ExecutionPolicy Bypass -File .\backend\database\mysql\provision.ps1
# The MySQL root password is requested interactively and never stored.

param(
    [string]$RootUser = 'root',
    [string]$MysqlExe = 'C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe',
    [switch]$Elevated
)

$ErrorActionPreference = 'Stop'

# Not elevated? Ask Windows (UAC) to run the elevated wrapper, then exit.
if (-not $Elevated) {
    $self = $MyInvocation.MyCommand.Path
    $wrapper = Join-Path $PSScriptRoot 'elevated-provision.ps1'
    Write-Host 'Elevation required for MySQL provisioning. Accept the Windows prompt...' -ForegroundColor Yellow
    Start-Process -FilePath 'powershell.exe' `
        -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$wrapper`"" `
        -Verb RunAs
    exit 0
}

if (-not (Test-Path $MysqlExe)) {
    throw "mysql.exe not found at $MysqlExe"
}

$backend = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))
$sqlFile = Join-Path $PSScriptRoot 'create_database_user.sql'

Write-Host "==> Creating database 'jogja_ip' and user 'jogja_ip'..." -ForegroundColor Cyan
$sql = Get-Content $sqlFile -Raw

# Passing the script via stdin avoids cmd.exe quirks with "<" redirection and
# makes the password prompt a single, explicit step.
& $MysqlExe -u $RootUser -p --default-character-set=utf8mb4 -e $sql
if ($LASTEXITCODE -ne 0) {
    throw "Provisioning failed (exit $LASTEXITCODE). Wrong root password, or the account lacks privileges."
}

Write-Host "==> Running Laravel migrations against MySQL..." -ForegroundColor Cyan
Push-Location $backend
try {
    php artisan config:clear
    php artisan migrate:fresh --force
} finally {
    Pop-Location
}

Write-Host "==> Done. Verify with: php artisan db:show" -ForegroundColor Green
