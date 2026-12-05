Rich countries collect about twice as much tax as African ones: the OECD average was 34% of GDP in 2024, Africa's 16%. This dataset has total tax revenue and its main parts, as a percentage of GDP, for 143 countries from 1990 to 2025.

## What stands out

- **Tax take runs from about 3% to 45% of GDP.** In their latest year the middle country collects about 22%. Denmark is highest at 45%, then France, Austria and Italy at 43%; Somalia is lowest at 3%. Nine countries collect 40% or more and 35 collect under 15%.
- **The OECD average has crept up, not surged.** It went from 31% of GDP in 1990 to 34% in 2024. Latin America and the Caribbean went from 15% to 22% over the same years.
- **The gap is social security.** In 2023 the OECD average took 8.8% of GDP in social security contributions; Africa's average took 1.4%. Income taxes were 12.2% against 6.3%, and taxes on goods and services 10.4% against 7.8%.
- **The same total can be built differently.** Denmark takes 31% of GDP in income taxes and almost nothing (0.1%) in social security contributions; France takes 12% and 15%.
- **Poorer countries lean on sales and import taxes.** In Africa taxes on goods and services (VAT, excises, customs) make up about half of tax revenue, against about a third in the OECD.

## Data

OECD Global Revenue Statistics, general government (central, state and local government and social security funds), as a percentage of GDP.

- `data/tax-revenue-by-country.csv`: one row per country and year, 1990 to 2025 (3,961 rows, 143 countries). Columns: `country_code`, `country`, `year`, `total_tax`, then the six main headings: `income_profits`, `social_security`, `payroll`, `property`, `goods_services`, `other`. Values are OECD's, rounded to three decimals.
- `data/latest.csv`: each country's latest year with a total (143 rows): 106 countries in 2024, 33 in 2025, three in 2023 and Venezuela in 2013. Same columns.
- `data/regional-averages.csv`: the four averages OECD publishes: OECD, Africa, Asia and the Pacific, and Latin America and the Caribbean. Africa's starts in 2013 and Asia and the Pacific's in 2019.

The OECD tax headings:

| Column | OECD heading |
|---|---|
| `income_profits` | 1000 Taxes on income, profits and capital gains of individuals and corporations |
| `social_security` | 2000 Social security contributions |
| `payroll` | 3000 Taxes on payroll and workforce |
| `property` | 4000 Taxes on property |
| `goods_services` | 5000 Taxes on goods and services |
| `other` | 6000 Other taxes |

The six headings add up to `total_tax`. The countries' personal income tax rates and tax wedges are in the companion dataset [oecd-personal-income-tax](https://datahub.io/core/oecd-personal-income-tax).

## Caveats

- **Blank is not zero.** A blank means OECD lists the category but gives no value; 0 means OECD reports none. Where a heading is blank the headings no longer add up to the total for that row.
- **Not every country.** 143 countries are covered, not all of them; India, for example, is not in the data. Coverage grows over time: 56 countries have a 1990 total and 139 have a 2024 one.
- **Latest years differ.** Compare countries within one year (use `tax-revenue-by-country.csv`) when it matters. `latest.csv` mixes 2023 to 2025 (Venezuela 2013), and the 2025 figures are the newest and the most likely to be revised.
- **General government only.** The figures include social security contributions and taxes collected by every level of government, but not non-tax revenue such as royalties or grants. Resource-rich countries can look low.
- **OECD's headings do not always add up.** Nicaragua (13 years, up to 0.7 points) and Ireland (1996, 0.4) differ from their total by more than 0.15 points, as do the Africa, Asia and Pacific, and Latin America averages. Values are kept as OECD gives them.
- **OECD's own flags.** OECD marks the dataflow as non-production in its structure file. Burkina Faso 2025 is dropped: OECD lists every heading as 0, a placeholder (its 2024 total was 19%). "Other taxes" can be slightly negative (Armenia 2018, Kenya 2025) where refunds exceed receipts.
- **The OECD average for 2024** has a total (34.1%) but OECD gives no breakdown yet, so it is blank for the six headings.

## Source and licence

Source: OECD, Global Revenue Statistics Database, Comparative tax revenues (dataflow `OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL`, version 2.1), retrieved on 2026-12-05 from the OECD Data Explorer API (`https://sdmx.oecd.org/public/rest/`). The request is filtered to percent of GDP, general government and the total plus six main headings; unfiltered the dataflow is about 1 GB. See `archive/PROVENANCE.md`.

Please cite: OECD (2026), Global Revenue Statistics Database, https://www.oecd.org/en/topics/policy-issues/tax-revenue-statistics.html, retrieved via the OECD Data Explorer API (accessed on 5 December 2026). This is DataHub's tidy extract; it is not an official OECD product.

Licence: OECD [Terms & Conditions](https://www.oecd.org/en/about/terms-conditions.html), section 3 (Data), read on 2026-12-05 and archived in `archive/oecd-terms-conditions.html`. It says: "Except where additional restrictions apply as stated above, you can extract from, download, copy, adapt, print, distribute, share and embed Data for any purpose, even for commercial use. You must give appropriate credit to the OECD by using the citation associated with the relevant Data, or, if no specific citation is available, you must cite the source information using the following format: OECD (year), (dataset name),(data source) DOI or URL (accessed on (date)). When sharing or licensing work created using the Data, you agree to include the same acknowledgment requirement in any sub-licenses that you grant, along with the requirement that any further sub-licensees do the same." The OECD does not label this dataflow CC BY 4.0, so it is not offered here under that licence: reuse needs the credit above, passed on to anyone you share it with. The OECD may also restrict a dataset on third-party grounds (the section says so); the dataflow's metadata names none.

## Upkeep

OECD updates these statistics about once a year. A GitHub Actions job fetches the data on the 11th of each month (OECD answers 429 to bursts of requests, so the script waits and retries). If the data changed, the rebuilt files go to a review branch with an issue, not straight to the main branch, so the dated figures above and the view descriptions can be updated and checked first. The job fails and publishes nothing if the download or the build checks fail.
