$files = Get-ChildItem -Path src -Recurse -Include *.tsx,*.css
foreach ($file in $files) {
    $content = Get-Content $file.FullName
    $content = $content -replace '#EF7E56', '#FFFFFF'
    $content = $content -replace '#51A8B1', '#CCCCCC'
    $content = $content -replace '#E07A5F', '#FFFFFF'
    $content = $content -replace '#C48C6B', '#FFFFFF'
    $content = $content -replace 'rgba\(239, 126, 86,', 'rgba(255, 255, 255,'
    $content = $content -replace 'rgba\(81, 168, 177,', 'rgba(200, 200, 200,'
    $content = $content -replace 'rgba\(239,126,86,', 'rgba(255,255,255,'
    $content = $content -replace 'rgba\(81,168,177,', 'rgba(200,200,200,'
    $content = $content -replace 'bg-orange-50/10', 'bg-[#111]'
    $content = $content -replace 'bg-teal-50/10', 'bg-[#111]'
    Set-Content -Path $file.FullName -Value $content
}
