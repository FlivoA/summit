for ($i = 0; $i -lt 6; $i++) {
    Write-Host "Polling DNS directly... (Attempt $i)"
    nslookup stage-x.space 8.8.8.8
    Start-Sleep -Seconds 15
}
