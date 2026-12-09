# Installation du relais radar KounKour sur ce PC (une seule fois).
# Lancer dans PowerShell :  irm https://kounkour-studo.vercel.app/relais/install.ps1 | iex
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Dir = Join-Path $env:APPDATA 'KounKourRelais'
New-Item -ItemType Directory -Force -Path $Dir | Out-Null
$sec = Read-Host 'Colle la clé robot KounKour (64 caractères), puis Entrée' -AsSecureString
$plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
if ($plain -notmatch '^[0-9a-f]{64}$') { Write-Host 'Clé invalide : installation annulée.' -ForegroundColor Red; return }
$sec | ConvertFrom-SecureString | Set-Content -Path (Join-Path $Dir 'cle.txt')   # chiffrée pour ce compte Windows (DPAPI)
Invoke-WebRequest -Uri 'https://kounkour-studo.vercel.app/relais/relais.ps1' -UseBasicParsing -OutFile (Join-Path $Dir 'relais.ps1')
$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Dir\relais.ps1`""
$trigger = New-ScheduledTaskTrigger -Daily -At 6:30am
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -RunOnlyIfNetworkAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 20)
Register-ScheduledTask -TaskName 'KounKour Relais Radar' -Action $action -Trigger $trigger -Settings $settings -Description 'Envoie les annonces emploi-public.ma au radar KounKour' -Force | Out-Null
Write-Host 'Relais installé : il tournera chaque matin à 6h30 (ou dès que le PC est allumé). Premier passage maintenant...' -ForegroundColor Green
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Dir 'relais.ps1')
