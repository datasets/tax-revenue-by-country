# Provenance

Retrieved 2026-12-26 (first on 2026-12-05) by `scripts/fetch.mjs` from the OECD Data Explorer SDMX API (https://sdmx.oecd.org/public/rest/). No key is needed. Every request sends `User-Agent: datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`; no personal details. The producer is the OECD itself (Centre for Tax Policy and Administration; Global Revenue Statistics Database); no republisher is used.

## What was fetched

| File | What | Query |
|---|---|---|
| `gr-comparative.csv` | `OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL` v2.1, "Global Revenue Statistics - Comparative tax revenues", SDMX-CSV with labels | key `.TAX_REV.S13._T+T_1000+T_2000+T_3000+T_4000+T_5000+T_6000..PT_B1GQ.A`: all areas; measure tax revenue; sector general government (S13); total tax revenue and headings 1000, 2000, 3000, 4000, 5000, 6000; all country-specific categories (only "Total" occurs); unit percentage of GDP; annual. 32,645 observations on 2026-12-26; OECD added 1965 to 1989 and most 2025 figures, and averages of its federal and unitary members, which the build leaves out, since 2026-12-05 |
| `gr-structure.xml` | the same dataflow, structure with codelists (`references=all`) | |
| `oecd-terms-conditions.html` | OECD Terms & Conditions page, read in a browser on 2026-12-05 | https://www.oecd.org/en/about/terms-conditions.html (a scripted request gets HTTP 403 from a Cloudflare challenge, so the page was saved from a headless-browser session) |

`sources.json` records each URL, size, sha256 and retrieval date. The unfiltered dataflow is about 1 GB, so the key limits it. The dimension order (REF_AREA, MEASURE, SECTOR, STANDARD_REVENUE, CTRY_SPECIFIC_REVENUE, UNIT_MEASURE, FREQ) comes from the structure file. OECD returns HTTP 429 after a few requests in a minute; the fetch waits and retries. The terms page was checked for embedded keys or tokens: none found, nothing redacted.

## What the build does

`scripts/build.mjs` reads the code columns by name, pivots the seven headings into columns (one row per country and year; values rounded to three decimals, OECD itself shows one), moves the four OECD-published averages (codes OECD_REP, F, SO, A9) to `data/regional-averages.csv`, and writes `data/latest.csv` (each country's latest year with a total). Observations OECD lists with no value stay blank. It stops if a dimension takes an unexpected value, a key is duplicated, a value is outside -1 to 100, an all-zero row appears other than Burkina Faso 2025 (dropped), or the six headings differ from the total by more than 0.15 points anywhere except Nicaragua, Ireland and the three regional averages (a hand-checked list). On 2026-12-05 all checks passed.

## Terms

OECD Terms & Conditions, section 3 "Data": quoted in full in the README. It permits use for any purpose, including commercial, with credit to the OECD, passed on to sub-licensees. It is not CC BY 4.0, so the package licence is the OECD terms, named as such. The dataflow's metadata contains no third-party restriction.

## GitHub runner test

On 2026-12-05 the key above was requested from a GitHub Actions runner (workflow run https://github.com/datasets/tax-revenue-by-country/actions/runs/47519940355, `node scripts/fetch.mjs`, five attempts over ten minutes): OECD answered HTTP 500 every time, while the same request returned 200 from a normal network minutes earlier. The dataset is therefore frozen (no refresh workflow).
