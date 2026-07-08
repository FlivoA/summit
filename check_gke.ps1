$kubectl = "$env:USERPROFILE\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\kubectl.exe"
Write-Host "--- PODS ---"
& $kubectl get pods
Write-Host "--- SERVICES ---"
& $kubectl get services
Write-Host "--- INGRESS ---"
& $kubectl get ingress
Write-Host "--- EVENTS ---"
& $kubectl get events --sort-by='.metadata.creationTimestamp' | select -Last 20
