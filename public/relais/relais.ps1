# Relais radar KounKour (Windows) : lit emploi-public.ma depuis ce PC au Maroc et envoie les pages au radar.
# Installé par install.ps1 ; lancé chaque matin par le Planificateur de tâches.
$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Dir = Join-Path $env:APPDATA 'KounKourRelais'
$Log = Join-Path $Dir 'journal.txt'
function Say($m) { $l = "$(Get-Date -Format 'yyyy-MM-dd HH:mm') $m"; Write-Host $l; Add-Content -Path $Log -Value $l -Encoding UTF8 }
$sec = Get-Content (Join-Path $Dir 'cle.txt') | ConvertTo-SecureString
$Key = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
$Api = 'https://kounkour-studo.vercel.app/api/radar/scrape-live'
$Origin = 'https://www.emploi-public.ma'
$UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'
function Get-Page($url) {
  for ($i = 0; $i -lt 2; $i++) {
    try { $r = Invoke-WebRequest -Uri $url -UseBasicParsing -UserAgent $UA -TimeoutSec 25 -Headers @{ 'Accept-Language' = 'fr-FR,fr;q=0.9' }; return $r.Content }
    catch { Start-Sleep -Seconds 2 }
  }
  return $null
}
function Slim($h) { $h = [regex]::Replace($h, '(?is)<script.*?</script>|<style.*?</style>|<svg.*?</svg>', ''); return [regex]::Replace($h, '\s{2,}', ' ') }
$robots = Get-Page "$Origin/robots.txt"
if ($null -eq $robots) { Say 'emploi-public.ma injoignable depuis ce PC.'; exit 2 }
if ($robots -match '(?ims)User-agent:\s*\*.*?^Disallow:\s*/\s*$') { Say 'robots.txt interdit l''exploration : arrêt.'; exit 3 }
$total = 0
foreach ($stat in @('service_etat', 'collec', 'etab_publics')) {
  $pages = New-Object System.Collections.ArrayList
  [void]$pages.Add(@{ url = "$Origin/robots.txt"; html = $robots })
  $ids = New-Object System.Collections.Generic.HashSet[string]
  for ($n = 1; $n -le 4; $n++) {
    $url = "$Origin/fr/concours-liste?key_word=&stat=$stat&corps=0&region=0&datePicker=&date_from=&date_to=&procedure=0"
    if ($n -gt 1) { $url += "&page=$n" }
    $h = Get-Page $url; Start-Sleep -Milliseconds 600
    if (-not $h) { break }
    [void]$pages.Add(@{ url = $url; html = (Slim $h) })
    $m = [regex]::Matches($h, '/fr/concours/details/([0-9a-zA-Z-]{8,})')
    if ($m.Count -eq 0) { break }
    foreach ($x in $m) { [void]$ids.Add($x.Groups[1].Value) }
  }
  foreach ($id in $ids) {
    $u = "$Origin/fr/concours/details/$id"; $h = Get-Page $u; Start-Sleep -Milliseconds 500
    if ($h) { [void]$pages.Add(@{ url = $u; html = (Slim $h) }) }
  }
  $body = [Text.Encoding]::UTF8.GetBytes((@{ pages = $pages } | ConvertTo-Json -Depth 4 -Compress))
  try {
    $r = Invoke-RestMethod -Uri "$($Api)?source=emploi-public&stat=$stat&key=$Key" -Method Post -ContentType 'application/json; charset=utf-8' -Body $body -TimeoutSec 90
    $total += [int]$r.inserted
    Say "$stat : $($pages.Count - 1) page(s) envoyée(s), $($r.count) nouvelle(s) annonce(s) ouverte(s), $($r.inserted) ajoutée(s) à la file."
  } catch { Say "$stat : envoi au radar impossible ($($_.Exception.Message))." }
}
Say "Terminé : $total nouveau(x) concours dans la file de validation."
