# Restore only the three presentation files changed by the visual experiment.
# Does not touch content data, WebGL, other pages, Git, or deployment.
$siteRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
foreach ($name in @('constellation-space.js', 'constellation-space.css', 'thought-graph.js')) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Destination (Join-Path $siteRoot "studio-site/assets/$name") -Force
}
Push-Location -LiteralPath $siteRoot
try { node scripts/publish-studio.mjs } finally { Pop-Location }
