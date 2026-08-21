param(
  [string]$InputPath = "figma-file.json",
  [string]$OutputPath = "docs/figma-extraction-summary.json"
)

$ErrorActionPreference = "Stop"

function ConvertTo-HexColor {
  param([object]$Color)

  if ($null -eq $Color) { return $null }
  if (-not ($Color.PSObject.Properties.Name -contains "r")) { return $null }

  $r = [int][math]::Round([double]$Color.r * 255)
  $g = [int][math]::Round([double]$Color.g * 255)
  $b = [int][math]::Round([double]$Color.b * 255)

  $hex = "#" + ([string]::Format("{0:X2}{1:X2}{2:X2}", $r, $g, $b))

  if ($Color.a -and [double]$Color.a -lt 1) {
    $alpha = [int][math]::Round([double]$Color.a * 255)
    return ($hex + [string]::Format("{0:X2}", $alpha)).ToUpperInvariant()
  }

  return $hex.ToUpperInvariant()
}

function Get-AllNodes {
  param([object]$Node, [System.Collections.Generic.List[object]]$Result)

  if ($null -eq $Node) { return }
  $Result.Add($Node)

  if ($Node.children) {
    foreach ($child in @($Node.children)) {
      Get-AllNodes -Node $child -Result $Result
    }
  }
}

if (-not (Test-Path $InputPath)) {
  throw "Figma export not found at $InputPath. Run the export step first."
}

$json = Get-Content -Raw -Path $InputPath | ConvertFrom-Json
$nodes = [System.Collections.Generic.List[object]]::new()
Get-AllNodes -Node $json.document -Result $nodes

$canvases = @($nodes | Where-Object { $_.type -eq "CANVAS" } | ForEach-Object {
  [pscustomobject]@{
    id = $_.id
    name = $_.name
    background = ConvertTo-HexColor $_.backgroundColor
    childrenCount = @( $_.children ).Count
  }
})

$textNodes = @($nodes | Where-Object { $_.type -eq "TEXT" } | ForEach-Object {
  $style = $_.style
  $fill = @($_.fills)[0]

  [pscustomobject]@{
    id = $_.id
    name = $_.name
    characters = $_.characters
    fontFamily = $style.fontFamily
    fontSize = $style.fontSize
    fontWeight = $style.fontWeight
    textAlign = $style.textAlignHorizontal
    color = ConvertTo-HexColor $fill.color
    x = $_.absoluteBoundingBox.x
    y = $_.absoluteBoundingBox.y
    width = $_.absoluteBoundingBox.width
    height = $_.absoluteBoundingBox.height
  }
})

$colorCounts = @{}
foreach ($node in $nodes) {
  foreach ($fill in @($node.fills)) {
    $hex = ConvertTo-HexColor $fill.color
    if ($hex) {
      if (-not $colorCounts.ContainsKey($hex)) { $colorCounts[$hex] = 0 }
      $colorCounts[$hex] += 1
    }
  }

  foreach ($stroke in @($node.strokes)) {
    $hex = ConvertTo-HexColor $stroke.color
    if ($hex) {
      if (-not $colorCounts.ContainsKey($hex)) { $colorCounts[$hex] = 0 }
      $colorCounts[$hex] += 1
    }
  }
}

$palette = @($colorCounts.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 12 | ForEach-Object {
  [pscustomobject]@{
    hex = $_.Key
    count = $_.Value
  }
})

$typeStyles = @{}
foreach ($entry in $textNodes) {
  if (-not $entry.fontFamily -or -not $entry.fontSize) { continue }
  $key = "$($entry.fontFamily)|$($entry.fontSize)|$($entry.fontWeight)"
  if (-not $typeStyles.ContainsKey($key)) {
    $typeStyles[$key] = [pscustomobject]@{
      fontFamily = $entry.fontFamily
      fontSize = $entry.fontSize
      fontWeight = $entry.fontWeight
      examples = 0
    }
  }
  $typeStyles[$key].examples += 1
}

$processedTypeStyles = @($typeStyles.Values | Sort-Object examples -Descending | Select-Object -First 12)

$summary = [pscustomobject]@{
  sourceFile = $InputPath
  generatedAt = (Get-Date).ToString("o")
  canvasCount = $canvases.Count
  canvasNames = @($canvases | Select-Object -ExpandProperty name)
  textNodeCount = $textNodes.Count
  colors = $palette
  typeStyles = $processedTypeStyles
  sampleTextNodes = @($textNodes | Select-Object -First 12)
}

$resolvedOutputPath = [System.IO.Path]::GetFullPath($OutputPath)
$outputDirectory = Split-Path -Parent $resolvedOutputPath
if (-not (Test-Path $outputDirectory)) {
  New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
}

$summary | ConvertTo-Json -Depth 100 | Set-Content -Path $resolvedOutputPath -Encoding utf8

Write-Host "Extracted $($canvases.Count) canvases and $($textNodes.Count) text nodes from $InputPath"
Write-Host "Design summary written to $OutputPath"
Write-Host ($summary.canvasNames -join ", ")
