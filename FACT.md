# Fact check: tax-revenue-by-country

Claims (README, datapackage description and two view descriptions), all from `archive/gr-comparative.csv` (OECD, retrieved 2026-12-05) via `data/*.csv`:

- 143 countries; 3,961 country-year rows; years 1990-2025; latest.csv 143 rows (106 in 2024, 33 in 2025, 3 in 2023, Venezuela 2013).
- Regional averages: OECD 30.801 (1990), 34.063 (2024); Africa 15.815 (2024; first year 2013); Latin America and the Caribbean 14.525 (1990), 21.725 (2024); Asia and the Pacific 19.691 (2024; first year 2019).
- 2023: OECD social security 8.829, income 12.214, goods and services 10.38; Africa 1.367, 6.329, 7.845.
- Latest year: median 21.694; Denmark 45.177, France 43.462, Austria 43.374, Italy 42.752; Somalia 3.146 (lowest); 9 countries at 40 or more, 35 under 15, 15 at 12 or less.
- Denmark 2024: income 30.886, social security 0.07; France 2024: income 11.541, social security 14.68.
- 56 countries have a 1990 total and 139 a 2024 total.
- Africa goods and services share of total: 7.845 / 15.691 = 50%; OECD 10.38 / 33.731 = 31%.

Codex gpt-6.1-sol check (2026-12-05) found: Nicaragua gap up to 1.546 in 2001, blank/zero wording, payroll minimum 0 vs negatives, Burkina placeholder as judgement, 'rich' vs OECD; all fixed.

Recompute: `node scripts/build.mjs` then the Python snippet in the bead notes, or read the CSVs directly.
