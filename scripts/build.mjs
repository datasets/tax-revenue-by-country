// Build data/*.csv from archive/gr-comparative.csv (OECD SDMX-CSV with labels).
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
// One row per country and year with total tax revenue and the six main headings, as a percentage of GDP,
// general government (SECTOR S13), values from OECD rounded to 3 decimals (OECD itself shows 1).
// The four OECD-published averages (OECD, Africa, Asia and the Pacific, Latin America and the Caribbean)
// go to data/regional-averages.csv so that every row in the country file is a country.
// The build stops if the structure changes, a key is duplicated, a value is out of range (OECD has small negative "other taxes" values, e.g. Kenya and Armenia), or
// the headings do not add up to the total (differences over 0.15 points are allowed only for the
// hand-checked list below).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = (m) => { console.error(`build: ${m}`); process.exit(1); };

function parseCSV(text) {
  const rows = []; let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') q = false; else field += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field.replace(/\r$/, "")); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const [header, ...body] = parseCSV(readFileSync(join(ROOT, "archive", "gr-comparative.csv"), "utf8"));
const col = (n) => { const i = header.indexOf(n); if (i < 0) fail(`missing column ${n}`); return i; };
const C = Object.fromEntries(["STRUCTURE_ID", "REF_AREA", "MEASURE", "SECTOR", "STANDARD_REVENUE", "CTRY_SPECIFIC_REVENUE", "UNIT_MEASURE", "FREQ", "TIME_PERIOD", "OBS_VALUE", "OBS_STATUS", "UNIT_MULT"].map((n) => [n, col(n)]));
if (header[C.REF_AREA + 1] !== "Reference area") fail("unexpected label column for REF_AREA");
const expect = { STRUCTURE_ID: "OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL(2.1)", MEASURE: "TAX_REV", SECTOR: "S13", CTRY_SPECIFIC_REVENUE: "_T", UNIT_MEASURE: "PT_B1GQ", FREQ: "A", OBS_STATUS: "A", UNIT_MULT: "0" };
const HEAD = { _T: "total_tax", T_1000: "income_profits", T_2000: "social_security", T_3000: "payroll", T_4000: "property", T_5000: "goods_services", T_6000: "other" };
const FIELDS = Object.values(HEAD);
const AGG = { OECD_REP: "OECD average", F: "Africa average", SO: "Asia and the Pacific average", A9: "Latin America and the Caribbean average" };

// OECD's averages of its federal and its unitary members: added by OECD in December 2026, not used here.
const SKIP = new Set(["FEDOECD", "UNIOECD"]);

const names = new Map(), cells = new Map();
for (const r of body) {
  if (r.length < header.length) continue;
  for (const [k, v] of Object.entries(expect)) if (r[C[k]] !== v) fail(`${k}=${r[C[k]]}, expected ${v}`);
  const area = r[C.REF_AREA], year = r[C.TIME_PERIOD], f = HEAD[r[C.STANDARD_REVENUE]];
  if (SKIP.has(area)) continue;
  if (!f) fail(`unexpected heading ${r[C.STANDARD_REVENUE]}`);
  if (area in AGG ? false : !/^[A-Z]{3}$/.test(area)) fail(`unexpected area ${area}`);
  if (!/^(19|20)\d\d$/.test(year)) fail(`bad year ${year}`);
  names.set(area, r[C.REF_AREA + 1]);
  if (r[C.OBS_VALUE] === "") continue; // OECD lists the cell but gives no value
  const v = Number(r[C.OBS_VALUE]);
  if (!(v >= -1 && v < 100)) fail(`value out of range ${area} ${year} ${f}: ${r[C.OBS_VALUE]}`);
  const key = `${area}|${year}`;
  if (!cells.has(key)) cells.set(key, {});
  if (f in cells.get(key)) fail(`duplicate ${f} ${key}`);
  cells.get(key)[f] = v;
}
// OECD lists Burkina Faso 2025 with every heading 0 (a placeholder: its total was 19.05% in 2024). Dropped; any
// other all-zero row stops the build.
for (const [key, c] of [...cells]) {
  if (FIELDS.every((f) => c[f] === 0)) { if (key !== "BFA|2025") fail(`all-zero row ${key}`); cells.delete(key); }
}
// Headings add up to the total. Hand-checked exceptions (differences up to 1.6 points, in OECD's data).
const SUM_EXCEPT = new Set(["NIC", "IRL", "F", "SO", "A9"]);
const mismatches = new Map();
for (const [key, c] of cells) {
  const [a, y] = key.split("|");
  const parts = FIELDS.slice(1);
  if (c.total_tax === undefined || parts.some((p) => c[p] === undefined)) continue;
  const d = c.total_tax - parts.reduce((s, p) => s + c[p], 0);
  if (Math.abs(d) > 0.15) { if (!SUM_EXCEPT.has(a)) fail(`${a} ${y}: headings differ from total by ${d.toFixed(2)}`); mismatches.set(a, (mismatches.get(a) || 0) + 1); }
}
const esc = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const fmt = (v) => (v === undefined ? "" : String(Math.round(v * 1000) / 1000));
const rows = [...cells.entries()].map(([key, c]) => { const [a, y] = key.split("|"); return { a, y: +y, c }; });
const write = (file, lead, list) => {
  const out = [[...lead.map((l) => l[0]), "year", ...FIELDS].join(",")]
    .concat(list.map((r) => [...lead.map((l) => esc(l[1](r))), r.y, ...FIELDS.map((f) => fmt(r.c[f]))].join(","))).join("\n") + "\n";
  writeFileSync(join(ROOT, "data", file), out);
};
const byName = (p, q) => p.name.localeCompare(q.name, "en") || p.y - q.y;
const countries = rows.filter((r) => !(r.a in AGG)).map((r) => ({ ...r, name: names.get(r.a) })).sort(byName);
const aggs = rows.filter((r) => r.a in AGG).map((r) => ({ ...r, name: AGG[r.a] })).sort(byName);
write("tax-revenue-by-country.csv", [["country_code", (r) => r.a], ["country", (r) => r.name]], countries);
write("regional-averages.csv", [["group", (r) => r.name]], aggs);
// Latest year with a total, per country (countries are sorted by year within name, so the last row per code wins).
const lastBy = new Map(); for (const r of countries) if (r.c.total_tax !== undefined) lastBy.set(r.a, r);
write("latest.csv", [["country_code", (r) => r.a], ["country", (r) => r.name]], [...lastBy.values()]);
const nc = new Set(countries.map((r) => r.a)).size;
console.log(`tax-revenue-by-country.csv: ${countries.length} rows, ${nc} countries, years ${Math.min(...countries.map((r) => r.y))}-${Math.max(...countries.map((r) => r.y))}; regional-averages.csv: ${aggs.length} rows; latest.csv: ${lastBy.size} rows`);
console.log(`heading sums differing from total by more than 0.15: ${JSON.stringify(Object.fromEntries(mismatches))}`);
