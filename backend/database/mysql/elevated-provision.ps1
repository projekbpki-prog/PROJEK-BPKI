# Elevated one-shot provisioning for JOGJA IP.
# Launched via UAC from provision.ps1. Prompts for the MySQL root password,
# creates the database + application user, then runs the Laravel migrations.
# Every step is echoed to console AND to database/mysql/provision.log.

param(
    [string]$RootUser = 'root',
    [string]$MysqlExe = 'C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe'
)

$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot
$log = Join-Path $here 'provision.log'

function Write-Step {
    param([string]$Message, [string]$Color = 'Cyan')
    Write-Host $Message -ForegroundColor $Color
    Add-Content -Path $log -Value ("[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Message)
}

Set-Content -Path $log -Value ("=== JOGJA IP provisioning started {0} ===" -f (Get-Date))

if (-not (Test-Path $MysqlExe)) {
    Write-Step "ERROR: mysql.exe not found at $MysqlExe" 'Red'
    Read-Host 'Press Enter to close'
    exit 1
}

Write-Step "Enter the MySQL root password (input is hidden):" 'Yellow'
$secure = Read-Host -AsSecureString 'Root password'
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
    $rootPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
}
finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}

# MYSQL_PWD keeps the password off the command line / process list.
$env:MYSQL_PWD = $rootPassword

try {
    Write-Step "==> Creating database 'jogja_ip' and user 'jogja_ip'..."
    $sql = Get-Content (Join-Path $here 'create_database_user.sql') -Raw
    $sql | & $MysqlExe -u $RootUser --default-character-set=utf8mb4 2>&1 | Tee-Object -FilePath $log -Append
    if ($LASTEXITCODE -ne 0) {
        throw "mysql exited with $LASTEXITCODE (wrong root password or insufficient privileges)"
    }
    Write-Step "==> Database and user created." 'Green'

    # $here is .../backend/database/mysql -> two levels up is .../backend
    $backend = Split-Path -Parent (Split-Path -Parent $here)
    Push-Location $backend
    try {
        Write-Step "==> Running migrations against MySQL..."
        php artisan migrate:fresh --force 2>&1 | Tee-Object -FilePath $log -Append
        if ($LASTEXITCODE -ne 0) { throw "migrate:fresh exited with $LASTEXITCODE" }
        Write-Step "==> Migrations complete." 'Green'
        Write-Step "==> Verification (php artisan db:show):"
        php artisan db:show 2>&1 | Tee-Object -FilePath $log -Append
    }
    finally {
        Pop-Location
    }

    Write-Step "==> DONE. Backend is now on MySQL." 'Green'
}
catch {
    Write-Step ("ERROR: " + $_.Exception.Message) 'Red'
}
finally {
    Remove-Item Env:\MYSQL_PWD -ErrorAction SilentlyContinue
}

Write-Host ''
Read-Host 'Finished. Press Enter to close this window'
