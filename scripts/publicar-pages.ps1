# Publica el sitio compilado en la rama gh-pages de GitHub Pages.
# Uso: .\scripts\publicar-pages.ps1
# Requiere que .env.local tenga VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.

$ErrorActionPreference = 'Stop'
$raiz = Split-Path $PSScriptRoot -Parent
Set-Location $raiz

$remoto = (git remote get-url origin).Trim()
if (-not $remoto) { throw 'No hay remoto "origin" configurado.' }
$usuario = (git config user.name)
$correo = (git config user.email)
if (-not $usuario) { $usuario = 'Matt31101' }
if (-not $correo) { $correo = 'matt31101@users.noreply.github.com' }

Write-Host '1/4 Compilando con la ruta de GitHub Pages...'
npm run build -- --base=/Proyecto-Inmboliairia/
if ($LASTEXITCODE -ne 0) { throw 'La compilacion fallo.' }

# GitHub Pages sirve 404.html para rutas que no existen: asi el router
# de React puede mostrar /propiedades/..., /admin/..., etc.
Copy-Item (Join-Path $raiz 'dist\index.html') (Join-Path $raiz 'dist\404.html') -Force
New-Item (Join-Path $raiz 'dist\.nojekyll') -ItemType File -Force | Out-Null

Write-Host '2/4 Armando la rama gh-pages en una carpeta temporal...'
$temporal = Join-Path ([System.IO.Path]::GetTempPath()) ("pages-" + [guid]::NewGuid().ToString('N'))
New-Item $temporal -ItemType Directory | Out-Null
Push-Location $temporal
try {
  git init -q
  git checkout -q -b gh-pages
  Copy-Item (Join-Path $raiz 'dist\*') $temporal -Recurse -Force
  git add -A
  git -c "user.name=$usuario" -c "user.email=$correo" commit -q -m 'Publicar sitio compilado'
  Write-Host '3/4 Subiendo la rama gh-pages...'
  git push --force $remoto gh-pages
  if ($LASTEXITCODE -ne 0) { throw 'El push de gh-pages fallo.' }
} finally {
  Pop-Location
  Remove-Item $temporal -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host '4/4 Listo. Sitio: https://matt31101.github.io/Proyecto-Inmboliairia/'
Write-Host 'GitHub puede tardar uno o dos minutos en actualizar la version publicada.'
