param(
  [string]$OutDir = "e:\WEB\public\assets\clover-cozy"
)

Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $OutDir)) {
  New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}

# Refined 32x32 pixel-perfect 4-leaf clover sprite (clean 1px #1B4332 outline, organic center, plump 3D petals)
$grid = @(
  "................................",
  ".....OOOOO............OOOOO.....",
  "...OOLLLLLOO........OOLLLLLOO...",
  "..OLSHHLLLLLO......OLSHHLLLLLO..",
  ".OLSHLLLLLLLLOO..OOLLSHLLLLLLLO.",
  ".OLHLLLLLLLLLLOOOOLLLLLLLLLLMLO.",
  ".OLLLLLLLLLLLLLOOLLLLLLLLLLLMMO.",
  ".OLLLLLLLLLLLLLOOLLLLLLLLLLMMMO.",
  "..OLLLLLLLLLLLOOOLLLLLLLLLMMMO..",
  "..OMLLLLLLLLLLLMMLMLLLLLLMMMMO..",
  "...OMMLLLLLLLLDMMDMMLLLLMMMMO...",
  "....OOMMMLLLLLDMMMDMLLLMMMOO....",
  ".....OOOMMMMMLMOOOMLMMMMOOO.....",
  "....OOMMLLLLLLMOOOMLLLMMLOO.....",
  "...OMMHLLLLLLLDMMMDLLLLLLMMO....",
  "..OMSHLLLLLLLLDMMDMMLLLLMMMMO...",
  "..OMHLLLLLLLLLLMMLMLLLLLMMMMO...",
  ".OMMLLLLLLLLLLLOOLLLLLLLLMMMMMO.",
  ".OMMMLLLLLLLLLOOOLLLLLLLMMMMMMO.",
  ".OMMMLLLLLLLLLOLLOOLLLLLMMMMMMO.",
  ".ODMMMLLLLLLLOOLMOOLLLLMMMMMMDO.",
  "..ODMMMMLLLLOOOLMOOLLLMMMMMMDO..",
  "..OODMMMMMMOO..OLMO.OOMMMMMDOO..",
  "...OOODMMOO....OLMO...OOMMDOO...",
  ".....OOOO......OLMO.....OOOO....",
  "................OLMO............",
  "................OLMO............",
  ".................OLMO...........",
  "..................OLMOO.........",
  "...................OOLMO........",
  ".....................OOO........",
  "................................"
)

if ($grid.Count -ne 32) { throw "Expected 32 rows, got $($grid.Count)" }
for ($r = 0; $r -lt 32; $r++) {
  if ($grid[$r].Length -ne 32) { throw "Row $r has length $($grid[$r].Length), expected 32" }
}

$palette = @{
  'O' = [System.Drawing.Color]::FromArgb(255, 0x1B, 0x43, 0x32)
  'D' = [System.Drawing.Color]::FromArgb(255, 0x40, 0x91, 0x6C)
  'M' = [System.Drawing.Color]::FromArgb(255, 0x52, 0xB7, 0x88)
  'L' = [System.Drawing.Color]::FromArgb(255, 0x7E, 0xD9, 0x57)
  'H' = [System.Drawing.Color]::FromArgb(255, 0xB7, 0xE4, 0xC7)
  'S' = [System.Drawing.Color]::FromArgb(255, 0xE9, 0xF5, 0xDB)
}

$base = New-Object System.Drawing.Bitmap(32, 32, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 0; $y -lt 32; $y++) {
  $row = $grid[$y]
  for ($x = 0; $x -lt 32; $x++) {
    $ch = $row[$x]
    if ($ch -ne '.') {
      $base.SetPixel($x, $y, $palette[[string]$ch])
    } else {
      $base.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
    }
  }
}

function Scale-Nearest([System.Drawing.Bitmap]$src, [int]$scale, [double]$opacity = 1.0) {
  $w = $src.Width * $scale
  $h = $src.Height * $scale
  $dst = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  for ($y = 0; $y -lt $src.Height; $y++) {
    for ($x = 0; $x -lt $src.Width; $x++) {
      $c = $src.GetPixel($x, $y)
      if ($c.A -eq 0) { continue }
      $a = [int][Math]::Round($c.A * $opacity)
      $oc = [System.Drawing.Color]::FromArgb($a, $c.R, $c.G, $c.B)
      for ($dy = 0; $dy -lt $scale; $dy++) {
        for ($dx = 0; $dx -lt $scale; $dx++) {
          $dst.SetPixel($x * $scale + $dx, $y * $scale + $dy, $oc)
        }
      }
    }
  }
  return $dst
}

# 1. Crisp 128x128 (4x integer nearest-neighbor) clover sprite
$sprite128 = Scale-Nearest $base 4 1.0
$spritePath = Join-Path $OutDir "clover-sprite.png"
$sprite128.Save($spritePath, [System.Drawing.Imaging.ImageFormat]::Png)
$sprite128.Dispose()

# 2. Seamless 224x224 staggered background tile (28% opacity)
$tile = New-Object System.Drawing.Bitmap(224, 224, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($tile)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half

$clover64 = Scale-Nearest $base 2 0.28
$clover32 = Scale-Nearest $base 1 0.26

$g.DrawImage($clover64, 18, 18)
$g.DrawImage($clover32, 146, 34)
$g.DrawImage($clover64, 130, 128)
$g.DrawImage($clover32, 36, 144)

$tilePath = Join-Path $OutDir "clover-bg-tile.png"
$tile.Save($tilePath, [System.Drawing.Imaging.ImageFormat]::Png)

$clover64.Dispose()
$clover32.Dispose()
$g.Dispose()
$tile.Dispose()
$base.Dispose()

Write-Output "Refined: $spritePath and $tilePath"
