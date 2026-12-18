Add-Type -AssemblyName System.Drawing
$files = @('design/main-cats.jpg','design/main-cats-mobile.jpg')
foreach ($f in $files) {
  $img = [System.Drawing.Image]::FromFile((Resolve-Path $f))
  Write-Output ("$f " + $img.Width + "x" + $img.Height)
  $img.Dispose()
}
