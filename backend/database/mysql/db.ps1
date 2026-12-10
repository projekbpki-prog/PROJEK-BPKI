# JOGJA IP — inspect the MySQL database from the terminal.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File .\backend\database\mysql\db.ps1
# Optional: pass your own SQL instead of the inspection sheet, e.g.
#   ... db.ps1 -Sql "SELECT * FROM users"

param(
    [string]$Sql,
    [string]$MysqlExe = 'C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe'
)

$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot

# Read credentials from backend/.env so they are never duplicated here.
$envFile = Join-Path (Split-Path -Parent (Split-Path -Parent $here)) '.env'
if (-not (Test-Path $envFile)) { throw ".env not found at $envFile" }

$config = @{}
foreach ($line in Get-Content $envFile) {
    if ($line -match '^\s*([A-Z0-9_]+)\s*=\s*(.*)$') {
        $config[$Matches[1]] = $Matches[2].Trim().Trim('"')
    }
}

$user = $config['DB_USERNAME']
$db = $config['DB_DATABASE']
$hostName = $config['DB_HOST']
$port = $config['DB_PORT']

if (-not $user -or -not $db) { throw 'DB_USERNAME / DB_DATABASE missing from .env' }

# MYSQL_PWD keeps the password off the command line and out of the process list.
$env:MYSQL_PWD = $config['DB_PASSWORD']

try {
    if ($Sql) {
        $query = $Sql
    }
    else {
        $query = Get-Content (Join-Path $here 'inspect.sql') -Raw
    }

    $query | & $MysqlExe -h $hostName -P $port -u $user $db --table
}
finally {
    Remove-Item Env:\MYSQL_PWD -ErrorAction SilentlyContinue
}
