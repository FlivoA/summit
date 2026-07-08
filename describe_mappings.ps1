$domains = @("www.stage-x.space", "stage-x.space", "summit.stage-x.space")
foreach ($dom in $domains) {
    Write-Host "=== $dom ==="
    & "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" beta run domain-mappings describe --domain=$dom --region=us-central1
}
