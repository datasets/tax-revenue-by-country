// Download OECD Global Revenue Statistics (comparative tax revenues) from the OECD Data Explorer
// SDMX API (https://sdmx.oecd.org/public/rest/, no key) into archive/.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Dataflow OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL. Unfiltered it is about 1 GB, so the key asks
// only for: all areas, MEASURE=TAX_REV, SECTOR=S13 (general government), the total and the six main
// headings (STANDARD_REVENUE _T, T_1000 income/profits, T_2000 social security, T_3000 payroll,
// T_4000 property, T_5000 goods and services, T_6000 other), all country-specific categories (they are
// all "Total"), UNIT_MEASURE=PT_B1GQ (percentage of GDP), FREQ=A.
// Writes archive/gr-comparative.csv, archive/gr-structure.xml and archive/sources.json.
// Every request carries an identified User-Agent with a project contact; no personal details.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const API = "https://sdmx.oecd.org/public/rest";
const FLOW = "OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL";
const KEY = ".TAX_REV.S13._T+T_1000+T_2000+T_3000+T_4000+T_5000+T_6000..PT_B1GQ.A";
const sha = (b) => createHash("sha256").update(b).digest("hex");

// curl, not Node's fetch: OECD answers Node's HTTP/1.1 client with HTTP 500 on the larger files and to
// GitHub Actions runners (the same URL returns 200 to curl). It also rate-limits with 429 or 500, so
// space requests 15 s apart and retry with back-off. Pattern: datasets/plastic-waste-by-country.
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, accept) {
  await pause(15000);
  const args = ["-sS", "--fail", "--compressed", "-L", "-A", UA];
  if (accept) args.push("-H", `Accept: ${accept}`);
  for (let attempt = 1; ; attempt++) {
    try {
      return execFileSync("curl", [...args, url], { maxBuffer: 256 * 1024 * 1024 });
    } catch (e) {
      if (attempt >= 8) throw new Error(`${url}: ${String(e.stderr ?? e.message).trim()}`);
      await pause(30000 * attempt);
    }
  }
}
const files = [];
const save = (name, buf, url) => { writeFileSync(join(ARCHIVE, name), buf); files.push({ name, url, bytes: buf.length, sha256: sha(buf) }); };

const dataUrl = `${API}/data/${FLOW}/${KEY}?dimensionAtObservation=AllDimensions&format=csvfilewithlabels`;
const data = await get(dataUrl);
const text = data.toString("utf8");
if (!text.startsWith("STRUCTURE,")) throw new Error(`not SDMX-CSV: ${text.slice(0, 120)}`);
save("gr-comparative.csv", data, dataUrl);
const structUrl = `${API}/dataflow/OECD.CTP.TPS/DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/latest?references=all`;
await new Promise((r) => setTimeout(r, 30000));
save("gr-structure.xml", await get(structUrl), structUrl);
console.log(`gr-comparative.csv: ${text.trim().split("\n").length - 1} observations`);
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), userAgent: UA, key: KEY, files }, null, 2) + "\n");
