[CmdletBinding(SupportsShouldProcess = $true)]
param(
  [switch]$MarkReviewed
)

$ErrorActionPreference = "Stop"
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$contextPath = Join-Path $repositoryRoot "AGENTS.md"

if (-not (Test-Path -LiteralPath $contextPath -PathType Leaf)) {
  throw "Context file not found: $contextPath"
}

$gitAvailable = $null -ne (Get-Command git -ErrorAction SilentlyContinue)
$gitChanges = @()
if ($gitAvailable) {
  $gitChanges = @(& git -C $repositoryRoot status --short --untracked-files=all)
  if ($LASTEXITCODE -ne 0) {
    throw "Could not read Git status for $repositoryRoot"
  }
}

$reviewedAt = Get-Date -Format "yyyy-MM-dd HH:mm:ss zzz"
if ($MarkReviewed) {
  $content = [System.IO.File]::ReadAllText($contextPath)
  $reviewPattern = '(?m)^([^\r\n:]+:\s*)\d{4}-\d{2}-\d{2}[^\r\n]*$'
  $reviewRegex = [regex]::new($reviewPattern)
  if ($reviewRegex.Matches($content).Count -ne 1) {
    throw "Expected exactly one context synchronization date in AGENTS.md"
  }

  $updatedContent = $reviewRegex.Replace($content, [System.Text.RegularExpressions.MatchEvaluator]{
    param($match)
    return $match.Groups[1].Value + $reviewedAt
  }, 1)

  if ($PSCmdlet.ShouldProcess($contextPath, "Update context synchronization date")) {
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($contextPath, $updatedContent, $encoding)
  }
}

[ordered]@{
  contextFile = "AGENTS.md"
  reviewedAt = $reviewedAt
  reviewMarked = [bool]$MarkReviewed
  gitAvailable = $gitAvailable
  gitChanges = $gitChanges
} | ConvertTo-Json -Depth 3