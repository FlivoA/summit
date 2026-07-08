$projects = @("stage-x-space", "stage-x-auth", "mpaivission")
foreach ($proj in $projects) {
    Write-Host "=== PROJECT: $proj ==="
    Write-Host "--- Cloud Run Services ---"
    & "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" run services list --project=$proj --region=us-central1
    Write-Host "--- Cloud Run Domain Mappings ---"
    & "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" beta run domain-mappings list --project=$proj --region=us-central1
    Write-Host "--- Forwarding Rules ---"
    & "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" compute forwarding-rules list --project=$proj
}
