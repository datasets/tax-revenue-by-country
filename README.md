France's government collects 44% of GDP in tax; Somalia's collects 3%. Total tax revenue and its main parts (income, social security, property and sales taxes) as a share of GDP for 143 countries, from 1965 for 24 of them and from 1990 or later for most. OECD countries collect about twice as much as African ones: 34% of GDP in 2024 against 16%.

## What stands out

- **Tax take runs from about 3% to 44% of GDP** in the 143 countries covered. In their latest year the middle country collects about 22%. France is highest at 44%, just above Denmark and Austria, with Italy at 43%; Somalia is lowest at 3%. Eight countries collect 40% or more and 35 collect under 15%.
- **The OECD average has crept up, not surged.** It went from 25% of GDP in 1965 to 31% in 1990 and 34% in 2025. Latin America and the Caribbean went from 15% in 1990 to 22% in 2024.
- **Social security is the biggest part of the gap, then income tax.** In 2024 the OECD average took 9.0% of GDP in social security contributions; Africa's average took 1.4%. Income taxes were 12.3% against 6.3%, and taxes on goods and services 10.3% against 8.0%.
- **The same total can be built differently.** Denmark takes 30% of GDP in income taxes and almost nothing (0.1%) in social security contributions; France takes 12% and 15%.
- **Africa leans on taxes on goods and services.** There, taxes on goods and services (VAT, excises, customs) make up about half of tax revenue, against about 30% in the OECD.

## Data

OECD Global Revenue Statistics, general government (central, state and local government and social security funds), as a percentage of GDP.

- `data/tax-revenue-by-country.csv`: one row per country and year, 1965 to 2025 (143 countries). Columns: `country_code`, `country`, `year`, `total_tax`, then the six main headings: `income_profits`, `social_security`, `payroll`, `property`, `goods_services`, `other`. Values are OECD's, rounded to three decimals.
- `data/latest.csv`: each country's latest year with a total (143 rows): 2025 for 76 countries, 2024 for 66 and 2013 for Venezuela. Same columns.
- `data/regional-averages.csv`: the four averages OECD publishes: OECD, Africa, Asia and the Pacific, and Latin America and the Caribbean. The OECD's starts in 1965, Latin America's in 1990, Africa's in 2013 and Asia and the Pacific's in 2019.

The OECD tax headings:

| Column | OECD heading |
|---|---|
| `income_profits` | 1000 Taxes on income, profits and capital gains of individuals and corporations |
| `social_security` | 2000 Social security contributions |
| `payroll` | 3000 Taxes on payroll and workforce |
| `property` | 4000 Taxes on property |
| `goods_services` | 5000 Taxes on goods and services |
| `other` | 6000 Other taxes |

The six headings add up to `total_tax` except where a heading is blank and in the cases listed under Caveats. The countries' personal income tax rates and tax wedges are in the companion dataset [oecd-personal-income-tax](https://datahub.io/core/oecd-personal-income-tax).

## Caveats

- **Blank is not zero.** A blank means the value is unavailable (OECD gives no observation, or lists it empty); 0 means OECD reports zero or a value that rounds to zero. Where a heading is blank the headings do not add up to the total for that row.
- **Not every country.** 143 countries are covered, not all of them; India, Saudi Arabia, Kuwait and the United Arab Emirates, for example, are not in the data. Coverage grows over time: 24 countries have a 1965 total, 56 a 1990 one and 142 a 2024 one.
- **Latest years differ.** Compare countries within one year (use `tax-revenue-by-country.csv`) when it matters. `latest.csv` mixes 2024 and 2025 (Venezuela 2013), and the 2025 figures are the newest and the most likely to be revised.
- **General government only.** The figures include social security contributions and taxes collected by every level of government, but not non-tax revenue such as royalties or grants. Resource-rich countries can look low.
- **OECD's headings do not always add up.** Nicaragua (13 years, up to 1.5 points in 2001) and Ireland (1996, 0.4) differ from their total by more than 0.15 points, as do the Africa, Asia and Pacific, and Latin America averages. Values are kept as OECD gives them.
- **OECD's own flags.** OECD marks the dataflow as non-production in its structure file. Burkina Faso 2025 is dropped: OECD lists all seven values as 0 with status "normal value", which looks like a placeholder (its 2024 total was 19%); that is our judgement, not OECD's flag. "Other taxes" can be slightly negative (Armenia 2018, Kenya 2025) where refunds exceed receipts.
- **The OECD average for 2025** has a total (34.2%) but OECD gives no breakdown yet, so it is blank for the six headings.

## Source and licence

Source: OECD, Global Revenue Statistics Database, Comparative tax revenues (dataflow `OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL`, version 2.1), retrieved on 2026-12-26 from the OECD Data Explorer API (`https://sdmx.oecd.org`). The request is filtered to percent of GDP, general government and the total plus six main headings; unfiltered the dataflow is about 1 GB. See `archive/PROVENANCE.md`.

Please cite: OECD (2026), Global Revenue Statistics Database, https://www.oecd.org/en/topics/policy-issues/tax-revenue-statistics.html, retrieved via the OECD Data Explorer API (accessed on 26 December 2026). This is DataHub's tidy extract; it is not an official OECD product.

Licence: OECD [Terms & Conditions](https://www.oecd.org/en/about/terms-conditions.html), section 3 (Data), read on 2026-12-05 and archived in `archive/oecd-terms-conditions.html`. It says: "Except where additional restrictions apply as stated above, you can extract from, download, copy, adapt, print, distribute, share and embed Data for any purpose, even for commercial use. You must give appropriate credit to the OECD by using the citation associated with the relevant Data, or, if no specific citation is available, you must cite the source information using the following format: OECD (year), (dataset name),(data source) DOI or URL (accessed on (date)). When sharing or licensing work created using the Data, you agree to include the same acknowledgment requirement in any sub-licenses that you grant, along with the requirement that any further sub-licensees do the same." The OECD does not label this dataflow CC BY 4.0, so it is not offered here under that licence: reuse needs the credit above, passed on to anyone you share it with. The OECD may also restrict a dataset on third-party grounds (the section says so); the dataflow's metadata names none.

## Upkeep

Living: a GitHub Actions workflow (`.github/workflows/update.yml`) re-fetches the source every quarter (12th of January, April, July and October) and rebuilds `data/`. Source endpoint: dataflow `OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL` (Global Revenue Statistics) on the OECD Data Explorer SDMX API (`https://sdmx.oecd.org`, no key). The fetch uses curl, waits 15 seconds between requests and retries when OECD answers 429 or 500. If the data changed and pass an automatic check, they go to the main branch and an issue asks for the dated figures in this README and the view descriptions to be updated and fact-checked. The build stops if the structure or the numbers stop making sense. To refresh by hand, run `node scripts/fetch.mjs` and `node scripts/build.mjs`.
