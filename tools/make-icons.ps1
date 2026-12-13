Add-Type -AssemblyName System.Drawing

function New-Icon([int]$size, [string]$out) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
  $c1 = [System.Drawing.ColorTranslator]::FromHtml("#053B52")
  $c2 = [System.Drawing.ColorTranslator]::FromHtml("#0AA3A3")
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $c1, $c2, 45.0)
  $g.FillRectangle($brush, $rect)

  # sun
  $sunRect = New-Object System.Drawing.RectangleF([float]($size * 0.60), [float]($size * 0.10), [float]($size * 0.26), [float]($size * 0.26))
  $sun = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Rectangle([int]($size * 0.60), [int]($size * 0.10), [int]($size * 0.26), [int]($size * 0.26))),
    [System.Drawing.ColorTranslator]::FromHtml("#FFD166"),
    [System.Drawing.ColorTranslator]::FromHtml("#FF8F3F"),
    90.0)
  $g.FillEllipse($sun, $sunRect)

  # waves
  $wave1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(90, 3, 59, 82))
  $p1 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $p1.AddBezier(0, $size * 0.66, $size * 0.20, $size * 0.58, $size * 0.30, $size * 0.74, $size * 0.50, $size * 0.66)
  $p1.AddBezier($size * 0.50, $size * 0.66, $size * 0.70, $size * 0.58, $size * 0.80, $size * 0.74, $size, $size * 0.66)
  $p1.AddLine($size, $size, 0, $size)
  $p1.CloseFigure()
  $g.FillPath($wave1, $p1)

  $wave2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(150, 2, 42, 58))
  $p2 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $p2.AddBezier(0, $size * 0.78, $size * 0.20, $size * 0.70, $size * 0.30, $size * 0.86, $size * 0.50, $size * 0.78)
  $p2.AddBezier($size * 0.50, $size * 0.78, $size * 0.70, $size * 0.70, $size * 0.80, $size * 0.86, $size, $size * 0.78)
  $p2.AddLine($size, $size, 0, $size)
  $p2.CloseFigure()
  $g.FillPath($wave2, $p2)

  # letter P
  $font = New-Object System.Drawing.Font("Segoe UI", [float]($size * 0.42), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = [System.Drawing.StringAlignment]::Center
  $fmt.LineAlignment = [System.Drawing.StringAlignment]::Center
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $r = New-Object System.Drawing.RectangleF(0, [float]($size * 0.10), [float]($size * 0.60), [float]($size * 0.55))
  $g.DrawString("P", $font, $white, $r, $fmt)

  $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}

$dir = "E:\Opencode\pattaya-guide\icons"
New-Icon 512 "$dir\icon-512.png"
New-Icon 192 "$dir\icon-192.png"
New-Icon 180 "$dir\apple-touch-icon.png"
Write-Output "icons done"
