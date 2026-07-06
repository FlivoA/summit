$kubectl = "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\kubectl.exe"
Write-Host "Patching deployment stage-x-frontend with image v50..."
& $kubectl patch deployment stage-x-frontend --patch-file deployment-patch-v50.json
Write-Host "Checking rollout status..."
& $kubectl rollout status deployment/stage-x-frontend
