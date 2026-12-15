# Resize ảnh cho demo (không cần Python).
#   Ảnh sản phẩm : powershell -NoProfile -ExecutionPolicy Bypass -File resize-image.ps1 -In "goc.png" -Out "assets\sp-serum.jpg"
#   Banner        : powershell -NoProfile -ExecutionPolicy Bypass -File resize-image.ps1 -In "banner.png" -Out "assets\banner-home.jpg" -W 1200 -H 675 -Mode cover
# -Mode contain : giữ trọn ảnh, đặt giữa nền -Bg (mặc định cho ảnh sản phẩm)
# -Mode cover   : phủ kín khung, cắt phần thừa (dùng cho banner)
# -Mode scale   : giữ tỉ lệ gốc, chỉ cần -W (chiều cao tự tính) — dùng cho ảnh bài viết / banner đã đúng tỉ lệ, ví dụ:
#                 powershell -NoProfile -ExecutionPolicy Bypass -File resize-image.ps1 -In "a.png" -Out "assets\news-a.jpg" -W 1200 -Mode scale
param(
  [Parameter(Mandatory=$true)][string]$In,
  [Parameter(Mandatory=$true)][string]$Out,
  [int]$W = 800,
  [int]$H = 800,
  [ValidateSet('contain','cover','scale')][string]$Mode = 'contain',
  [int]$Quality = 84,
  [string]$Bg = '#F8F8F7'
)
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Resolve-Path $In).Path)
try {
  if ($Mode -eq 'scale') { $H = [int]($src.Height * $W / $src.Width) }
  $bmp = New-Object System.Drawing.Bitmap $W, $H
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.ColorTranslator]::FromHtml($Bg))
  if ($Mode -eq 'cover') { $r = [Math]::Max($W / $src.Width, $H / $src.Height) }
  else { $r = [Math]::Min($W / $src.Width, $H / $src.Height) }   # contain và scale
  $dw = [int]($src.Width * $r); $dh = [int]($src.Height * $r)
  $g.DrawImage($src, [int](($W - $dw) / 2), [int](($H - $dh) / 2), $dw, $dh)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$Quality)
  $outFull = [System.IO.Path]::GetFullPath($Out)
  $bmp.Save($outFull, $codec, $ep)
  $g.Dispose(); $bmp.Dispose()
  "{0}  {1}x{2}  {3:N0} KB" -f $outFull, $W, $H, ((Get-Item $outFull).Length / 1KB)
} finally { $src.Dispose() }
