Write-Host "Starting GeneX AI Backend (port 8000) & Frontend (port 5173)..." -ForegroundColor Cyan

$backendJob = Start-Process python -ArgumentList "backend/server.py" -PassThru -NoNewWindow
Push-Location frontend
if (-not (Test-Path "node_modules")) {
    npm install
}
try {
    npm run dev
} finally {
    Pop-Location
    if ($backendJob -and -not $backendJob.HasExited) {
        Stop-Process -Id $backendJob.Id -Force
    }
}
