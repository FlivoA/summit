$path = "C:\Users\Abcom\.gemini\antigravity\brain\2208ab09-a69b-4977-a5da-be6967c9ec58\.system_generated\logs\transcript.jsonl"
if (Test-Path $path) {
    Select-String -Path $path -Pattern "gcloud run" | Select-Object -First 30 | ForEach-Object {
        Write-Host $_.Line
    }
} else {
    Write-Host "Transcript not found"
}
