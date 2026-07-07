$resp = Invoke-WebRequest -Uri "https://summit.stage-x.space/events/bengaluru" -UseBasicParsing
$html = $resp.Content
if ($html -match "Cerebras") {
    Write-Host "Found Cerebras!"
} else {
    Write-Host "Cerebras NOT found!"
}
if ($html -match "Anthropic") {
    Write-Host "Found Anthropic!"
} else {
    Write-Host "Anthropic NOT found!"
}
