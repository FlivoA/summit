$domains = @("www.stage-x.space", "stage-x.space", "summit.stage-x.space")
$gcloud = "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"

foreach ($dom in $domains) {
    Write-Host "Deleting domain mapping for $dom..."
    & $gcloud beta run domain-mappings delete --domain=$dom --region=us-central1 --quiet
}

Write-Host "Re-creating domain mappings..."
& $gcloud beta run domain-mappings create --service=stage-x-landing --domain=www.stage-x.space --region=us-central1
& $gcloud beta run domain-mappings create --service=stage-x-landing --domain=stage-x.space --region=us-central1
& $gcloud beta run domain-mappings create --service=stage-x-frontend --domain=summit.stage-x.space --region=us-central1
