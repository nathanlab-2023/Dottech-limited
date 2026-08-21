param(
  [Parameter(Mandatory = $true)]
  [string]$FileKey,
  [string]$OutputPath = "figma-file.json"
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($env:FIGMA_ACCESS_TOKEN)) {
  $secureToken = Read-Host "Paste Figma token" -AsSecureString
  $tokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
  try {
    $env:FIGMA_ACCESS_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tokenPointer)
  } finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tokenPointer)
  }
}

$headers = @{ "X-Figma-Token" = $env:FIGMA_ACCESS_TOKEN }
$uri = "https://api.figma.com/v1/files/$FileKey"
try {
  $response = Invoke-RestMethod -Uri $uri -Headers $headers -Method Get
  $response | ConvertTo-Json -Depth 100 | Set-Content -Path $OutputPath -Encoding utf8
  Write-Output "Figma file data saved to $OutputPath"
} catch {
  throw "Figma export failed: $($_.Exception.Message)"
}