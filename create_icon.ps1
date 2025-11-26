# PowerShell script to convert PNG to ICO
Add-Type -AssemblyName System.Drawing

$inputPath = "public\icon.png"
$outputPath = "oauth_bridge_icon.ico"

# Load image
$image = [System.Drawing.Image]::FromFile((Resolve-Path $inputPath).Path)

# Create 48x48 bitmap (standard Windows icon size)
$size = 48
$bitmap = New-Object System.Drawing.Bitmap($size, $size)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$graphics.DrawImage($image, 0, 0, $size, $size)

# Save as ICO
$ms = New-Object System.IO.MemoryStream
$bitmap.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)

# Create ICO file manually with proper header
$iconStream = New-Object System.IO.FileStream($outputPath, [System.IO.FileMode]::Create)
$writer = New-Object System.IO.BinaryWriter($iconStream)

# ICO Header
$writer.Write([UInt16]0)      # Reserved (must be 0)
$writer.Write([UInt16]1)      # Type (1 = ICO)
$writer.Write([UInt16]1)      # Number of images

# Image Directory
$pngData = $ms.ToArray()
$writer.Write([byte]$size)    # Width
$writer.Write([byte]$size)    # Height
$writer.Write([byte]0)        # Color palette
$writer.Write([byte]0)        # Reserved
$writer.Write([UInt16]1)      # Color planes
$writer.Write([UInt16]32)     # Bits per pixel
$writer.Write([UInt32]$pngData.Length)  # Size of image data
$writer.Write([UInt32]22)     # Offset (6 + 16 = 22)

# Image Data
$writer.Write($pngData)

$writer.Close()
$iconStream.Close()
$ms.Close()
$graphics.Dispose()
$bitmap.Dispose()
$image.Dispose()

Write-Host "ICO file created: $outputPath" -ForegroundColor Green
