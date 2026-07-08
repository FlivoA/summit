$resp = Invoke-WebRequest -Uri "https://summit.stage-x.space/events/bengaluru" -UseBasicParsing
if ($resp.Content -match "August 1, 2026") {
    Write-Host "Found August 1, 2026!"
} else {
    Write-Host "Date NOT found!"
}
