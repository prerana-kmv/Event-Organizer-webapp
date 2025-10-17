# TypeScript to JavaScript Converter Script
# This script converts .ts and .tsx files to .js and .jsx by removing type annotations

$componentsToConvert = @(
    "src\components\Navbar.tsx",
    "src\components\EventCard.tsx",
    "src\components\PassKeyModal.tsx",
    "src\components\RegisterModal.tsx",
    "src\components\EnhancedRegisterModal.tsx",
    "src\components\OrganizerPanel.tsx",
    "src\components\CreateEventForm.tsx",
    "src\components\EditEventDrawer.tsx"
)

foreach ($file in $componentsToConvert) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Remove TypeScript type annotations patterns
        $content = $content -replace ': React\.FC<[^>]+>', ''
        $content = $content -replace ': JSX\.Element', ''
        $content = $content -replace ':\s*(string|number|boolean|any|void|never|unknown)\b', ''
        $content = $content -replace ':\s*\(', '('
        $content = $content -replace '<[^>]+>\s*=\s*\(', '= ('
        $content = $content -replace '\)\s*:\s*[A-Za-z<>[\]|&\s]+\s*=>', ') =>'
        $content = $content -replace 'function\s+(\w+)\s*<[^>]+>\s*\(', 'function $1('
        $content = $content -replace 'interface\s+\w+\s*\{[^}]+\}', ''
        $content = $content -replace 'type\s+\w+\s*=\s*[^;]+;', ''
        $content = $content -replace "import\s+\{[^}]*\}\s+from\s+'\.\./types'", ''
        $content = $content -replace 'import\s+type\s+\{[^}]+\}[^;]+;', ''
        $content = $content -replace '\?\s*:', '?'
        $content = $content -replace '!\s*\.', '.'
        $content = $content -replace 'as\s+(const|any|unknown|never|string|number|boolean)', ''
        
        # Determine new filename
        $newFile = $file -replace '\.tsx$', '.jsx' -replace '\.ts$', '.js'
        
        # Write to new file
        Set-Content -Path $newFile -Value $content -NoNewline
        
        # Delete old file
        Remove-Item $file
        
        Write-Host "Converted: $file -> $newFile" -ForegroundColor Green
    } else {
        Write-Host "File not found: $file" -ForegroundColor Yellow
    }
}

Write-Host "`nConversion complete!" -ForegroundColor Cyan
