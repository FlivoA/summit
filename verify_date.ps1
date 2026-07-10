$resp = Invoke-WebRequest -Uri "https://summit.stage-x.space/events/dubai" -UseBasicParsing
if ($resp.Content -match "August 15, 2026") {
    Write-Host "Found August 15, 2026!"
} else {
    Write-Host "Date NOT found!"
}
