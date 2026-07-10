$resp = Invoke-WebRequest -Uri "https://summit.stage-x.space/events/dubai" -UseBasicParsing
$html = $resp.Content
if ($html -match "Meta") {
    Write-Host "Found Meta!"
} else {
    Write-Host "Meta NOT found!"
}
if ($html -match "Anthropic") {
    Write-Host "Found Anthropic!"
} else {
    Write-Host "Anthropic NOT found!"
}
