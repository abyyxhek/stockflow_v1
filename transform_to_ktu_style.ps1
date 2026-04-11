
# ============================================================
# StockFlow Report — KTU Reference Style Transformation
# ============================================================
$inputFile  = "C:\Users\ASUS\OneDrive\Desktop\abishek\stock_management_system\StockFlow_Project_Report_IEEE.md"
$outputFile = "C:\Users\ASUS\OneDrive\Desktop\abishek\stock_management_system\StockFlow_Project_Report_FINAL.md"

# ---- Declaration page content (matches KTU reference style) ----
$declarationPage = @'

<div style="page-break-after: always;"></div>

---

<h1 align="center">DECLARATION</h1>

---

<br>

We hereby declare that the project report entitled **"StockFlow — A Comprehensive Stock Management System"**, submitted for the partial fulfilment of the requirements for the award of the degree of Bachelor of Technology of **[University Name]**, is a bona fide work carried out by us under the supervision of **[Guide Name]**.

This submission represents our ideas in our own words, and where the ideas or words of others have been included, we have adequately and accurately cited and referenced the original sources.

We also declare that we have adhered to the ethics of academic honesty and integrity and have not misrepresented or fabricated any data, idea, fact, or source in our submission. We understand that any violation of the above will be a cause for disciplinary action by the Institute and/or the University and may also invite penal action from the concerned sources from whom proper permission has not been obtained or who have not been properly cited.

This report has not been previously submitted, in whole or in part, for the award of any degree, diploma, or similar title of any other University.

<br>

**[Student Name 1]** &nbsp; ([Roll No. 1])

**[Student Name 2]** &nbsp; ([Roll No. 2])

**[Student Name 3]** &nbsp; ([Roll No. 3])

**[Student Name 4]** &nbsp; ([Roll No. 4])

<br>

**Place:** [City Name] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Date:** [Date]

<br>

---

'@

$lines          = Get-Content $inputFile -Encoding UTF8
$result         = [System.Collections.Generic.List[string]]::new()
$declInserted   = $false

foreach ($line in $lines) {

    # ── Insert Declaration page just before ACKNOWLEDGEMENT ──────────────
    if (-not $declInserted -and $line -match '<h1 align="center">ACKNOWLEDGEMENT</h1>') {
        foreach ($dl in ($declarationPage -split "`r?`n")) { $result.Add($dl) }
        $declInserted = $true
    }

    # ── H1 Chapter headings: "Chapter X: Title" → "CHAPTER X TITLE" ─────
    if ($line -match '^<h1 align="center">Chapter (\d+): (.+)</h1>$') {
        $num   = $Matches[1]
        $title = $Matches[2].ToUpper()
        $line  = "<h1 align=""center"">CHAPTER $num $title</h1>"
    }
    # ── H1 front-matter titles (ABSTRACT, ACKNOWLEDGEMENT, TOC, etc.) ────
    elseif ($line -match '^<h1 align="center">(.+)</h1>$') {
        $content = $Matches[1].ToUpper()
        $line    = "<h1 align=""center"">$content</h1>"
    }
    # ── H2 section headings: remove center, make ALL CAPS ─────────────────
    elseif ($line -match '^<h2 align="center">(.+)</h2>$') {
        $content = $Matches[1].ToUpper()
        $line    = "<h2>$content</h2>"
    }
    # ── H3 sub-section headings: remove center, keep Title Case ───────────
    elseif ($line -match '^<h3 align="center">(.+)</h3>$') {
        $line = "<h3>$($Matches[1])</h3>"
    }

    $result.Add($line)
}

$result | Set-Content $outputFile -Encoding UTF8

Write-Host "Done!"
Write-Host "Lines : $($result.Count)"
Write-Host "Size  : $((Get-Item $outputFile).Length) bytes"
Write-Host "Declaration inserted: $declInserted"
