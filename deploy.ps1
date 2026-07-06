$kubectl = "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\kubectl.exe"
Write-Host "Applying managed-cert.yaml..."
& $kubectl apply -f managed-cert.yaml
Write-Host "Patching deployment..."
& $kubectl patch deployment frontend --patch-file deployment-patch-v50.json
Write-Host "Patching ingress..."
& $kubectl patch ingress stage-x-ingress --patch-file ingress-update.json
