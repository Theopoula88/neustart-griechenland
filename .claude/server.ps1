# Kleiner Test-Server nur für diesen Rechner (http://localhost:8080).
# Liefert die Dateien des Projektordners aus – nötig, weil der Browser
# Seiten direkt von der Festplatte (file://) nicht immer öffnet.
$root = Split-Path -Parent $PSScriptRoot
$port = 8080
$typen = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="text/javascript; charset=utf-8";
  ".svg"="image/svg+xml"; ".png"="image/png"; ".ico"="image/x-icon"; ".mp3"="audio/mpeg"; ".m4a"="audio/mp4"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".webp"="image/webp"; ".pdf"="application/pdf"; ".xml"="application/xml; charset=utf-8"; ".json"="application/json"; ".woff2"="font/woff2"; ".txt"="text/plain; charset=utf-8" }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server läuft: http://localhost:$port/"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $pfad = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
  if ($pfad -eq "") { $pfad = "index.html" }
  $datei = [IO.Path]::GetFullPath((Join-Path $root $pfad))
  if ($datei.StartsWith($root) -and (Test-Path $datei -PathType Leaf)) {
    $bytes = [IO.File]::ReadAllBytes($datei)
    $typ = $typen[[IO.Path]::GetExtension($datei).ToLower()]
    if ($typ) { $ctx.Response.ContentType = $typ }
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $ctx.Response.StatusCode = 404
  }
  $ctx.Response.Close()
  Write-Host "$($ctx.Response.StatusCode) /$pfad"
}
