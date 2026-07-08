$regions = @("us-central1", "us-east1", "us-west1", "europe-west1", "asia-east1")
foreach ($reg in $regions) {
    Write-Host "Checking region: $reg"
    & "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" beta run domain-mappings list --project=stage-x-space --region=$reg
}
