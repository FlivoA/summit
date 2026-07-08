$path = "C:\Users\Abcom\.gemini\antigravity\brain\2208ab09-a69b-4977-a5da-be6967c9ec58\.system_generated\logs\transcript.jsonl"
if (Test-Path $path) {
    Select-String -Path $path -Pattern 'git remote|github\.com' | ForEach-Object {
        if ($_.Line -match 'git remote add|git push') {
            Write-Host $_.Line
        }
    }
} else {
    Write-Host "Transcript not found"
}
