$files = Get-ChildItem 'c:\Users\dell\Desktop\planets\*.html'
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw
    if ($content -notmatch 'icons\.js') {
        $content = $content -replace '<script src="js/data\.js"></script>', '<script src="js/icons.js"></script>
  <script src="js/data.js"></script>'
        $content = $content -replace '<script src="js/app\.js"></script>', '<script src="js/i18n.js"></script>
  <script src="js/app.js"></script>'
        $content = $content -replace '<script src="js/header\.js"></script>', '<script src="js/header.js"></script>
  <script src="js/page-translator.js"></script>'
        Set-Content $f.FullName $content -NoNewline
        Write-Host "Updated: $($f.Name)"
    } else {
        Write-Host "Already updated: $($f.Name)"
    }
}
