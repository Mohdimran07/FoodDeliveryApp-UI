# fix_theme.ps1 - Migrate all screens to use useAppColors() for live dark mode support

$srcDir = ".\src"
$files = Get-ChildItem -Path $srcDir -Recurse -Include "*.tsx","*.ts" | Where-Object { $_.FullName -notmatch "ThemeContext|colors\.ts|darkMode|index\.ts|authStore|IMPLEMENTATION" }

$count = 0
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $changed = $false

    # Only process files that import COLORS from theme AND don't already use useAppColors
    if ($content -match 'import \{[^}]*COLORS[^}]*\} from ["\'].*theme' -and $content -notmatch 'useAppColors') {

        # 1. Add useAppColors import from ThemeContext (after existing theme import)
        $relPath = $file.FullName -replace [regex]::Escape((Resolve-Path $srcDir).Path), ""
        $depth = ($relPath -split "\\").Count - 2
        $prefix = "../" * $depth

        # Determine correct relative path to ThemeContext
        if ($file.FullName -match "\\components\\") {
            $ctxImport = "import { useAppColors } from `"../context/ThemeContext`";"
        } elseif ($file.FullName -match "\\navigations\\") {
            $ctxImport = "import { useAppColors } from `"../context/ThemeContext`";"
        } else {
            $ctxImport = "import { useAppColors } from `"../../context/ThemeContext`";"
        }

        # Insert useAppColors import after the last theme import line
        $content = $content -replace '(import \{[^}]*(?:COLORS|SPACING|TYPOGRAPHY|RADIUS|SHADOW|SHADOWS)[^}]*\} from ["\'][^"\']*theme[^"\']*["\'];)', "`$1`n$ctxImport"

        # 2. Find the first export default function / const ComponentName line and add useAppColors hook
        # Pattern: after the opening brace of the component function body
        $content = $content -replace '(export default function \w+[^{]*\{|const \w+ = \([^)]*\) => \{|const \w+ = \(\) => \{)', "`$1`n  const COLORS = useAppColors();"

        # 3. Remove the static StyleSheet.create call and make it a function
        # We'll wrap the styles in a function that takes colors - simpler: just move it inside component
        # Actually the cleanest approach: keep StyleSheet.create but feed it live COLORS from hook
        # Since COLORS is now declared inside the component, StyleSheet.create at module level won't see it
        # So we need to move StyleSheet.create inside the component OR use inline styles
        # Best approach: convert "const styles = StyleSheet.create({" to be inside component

        $changed = $true
        $count++
        Write-Host "Processed: $($file.Name)"
    }
}

Write-Host "`nTotal files identified: $count"
