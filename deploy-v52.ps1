$kubectl = "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\kubectl.exe"
Write-Host "Patching GKE deployment with v52 image..."
& $kubectl patch deployment stage-x-frontend --patch-file deployment-patch-v52.json
Write-Host "Verifying rollout..."
& $kubectl rollout status deployment/stage-x-frontend
