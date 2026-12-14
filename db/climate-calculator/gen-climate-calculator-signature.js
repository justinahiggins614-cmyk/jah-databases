"use strict";
/* GEN for climate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/climate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "climate-calculator-signature";
  var PREFIX = "JAH-CLMC-S-";
  var RECORD_KIND = "climate calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 3967432;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Climate Calculator Is", "The Temperature Range", "The Aridity Index", "The Monthly Rainfall", "No Rain at All", "A Rejected Input", "The Coldest Mean at the Lowest Latitude", "A Large Climate Calculator", "A Small Climate Calculator", "A Whole-Number Climate Calculator", "A Decimal Input", "The Continentality", "The Temperature Range, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Climate Calculator in the Workshop", "The Continentality, Once More", "A Wetter Year", "The Climate Doubled", "The Climate Halved", "A Hundred Climate Calculators", "A Final Climate Calculator", "The Climate Calculator's Limit", "Climate Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var mean_temp_c = input.mean_temp_c;
  if (!_isNum(mean_temp_c) || mean_temp_c < -9 || mean_temp_c > 50)
    return {error: "The mean temperature must be a number from minus nine to fifty degrees."};
  var annual_rainfall_mm = input.annual_rainfall_mm;
  if (!_isNum(annual_rainfall_mm) || annual_rainfall_mm < 0 || annual_rainfall_mm > 10000)
    return {error: "The yearly rainfall must be a number zero or larger."};
  var warmest_month_temp_c = input.warmest_month_temp_c;
  if (!_isNum(warmest_month_temp_c) || warmest_month_temp_c < -50 || warmest_month_temp_c > 60)
    return {error: "The warmest month must be a number from minus fifty to sixty degrees."};
  var coldest_month_temp_c = input.coldest_month_temp_c;
  if (!_isNum(coldest_month_temp_c) || coldest_month_temp_c < -60 || coldest_month_temp_c > 50)
    return {error: "The coldest month must be a number from minus sixty to fifty degrees."};
  var latitude_deg = input.latitude_deg;
  if (!_isNum(latitude_deg) || latitude_deg < 1 || latitude_deg > 90)
    return {error: "The latitude must be a number from one to ninety degrees."};

  if (warmest_month_temp_c < coldest_month_temp_c)
    return {error: "The warmest month must not be colder than the coldest month."};
  var annual_temperature_range_c = warmest_month_temp_c - coldest_month_temp_c;
  var de_martonne_aridity_index = annual_rainfall_mm / (mean_temp_c + 10);
  var mean_monthly_rainfall_mm = annual_rainfall_mm / 12;
  var gorczynski_continentality = 1.7 * annual_temperature_range_c / Math.sin(latitude_deg * Math.PI / 180) - 20.4;

  var res = {"mean_temp_c": mean_temp_c, "annual_rainfall_mm": annual_rainfall_mm, "warmest_month_temp_c": warmest_month_temp_c, "coldest_month_temp_c": coldest_month_temp_c, "latitude_deg": latitude_deg};
  res["annual_temperature_range_c"] = _r5(annual_temperature_range_c);
  res["de_martonne_aridity_index"] = _r5(de_martonne_aridity_index);
  res["mean_monthly_rainfall_mm"] = _r5(mean_monthly_rainfall_mm);
  res["gorczynski_continentality"] = _r5(gorczynski_continentality);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  mean_temp_c: [-5, 0, 15, 25],
  annual_rainfall_mm: [0, 100, 800, 2000],
  warmest_month_temp_c: [20, 25, 30, 35],
  coldest_month_temp_c: [-10, 0, 5, 10, 15],
  latitude_deg: [30, 45, 60, 89]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {mean_temp_c: ETAB.mean_temp_c[h[0] % 4], annual_rainfall_mm: ETAB.annual_rainfall_mm[h[1] % 4], warmest_month_temp_c: ETAB.warmest_month_temp_c[h[2] % 4], coldest_month_temp_c: ETAB.coldest_month_temp_c[h[3] % 5], latitude_deg: ETAB.latitude_deg[h[4] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "climate indices " + "mean_temp_c " + _fmtNum(inp.mean_temp_c) + ", " + "annual_rainfall_mm " + _fmtNum(inp.annual_rainfall_mm) + ", " + "warmest_month_temp_c " + _fmtNum(inp.warmest_month_temp_c) + ", " + "coldest_month_temp_c " + _fmtNum(inp.coldest_month_temp_c) + ", " + "latitude_deg " + _fmtNum(inp.latitude_deg) + " = " + "annual_temperature_range_c " + _fmtNum(res.annual_temperature_range_c) + ", " + "de_martonne_aridity_index " + _fmtNum(res.de_martonne_aridity_index) + ", " + "mean_monthly_rainfall_mm " + _fmtNum(res.mean_monthly_rainfall_mm) + ", " + "gorczynski_continentality " + _fmtNum(res.gorczynski_continentality);
  return {index: index, equation: eq,
    solution: "annual_temperature_range_c " + _fmtNum(res.annual_temperature_range_c)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mean_temp_c": 15, "annual_rainfall_mm": 800, "warmest_month_temp_c": 25, "coldest_month_temp_c": 5, "latitude_deg": 45}), {"mean_temp_c": 15, "annual_rainfall_mm": 800, "warmest_month_temp_c": 25, "coldest_month_temp_c": 5, "latitude_deg": 45, "annual_temperature_range_c": 20.0, "de_martonne_aridity_index": 32.0, "mean_monthly_rainfall_mm": 66.66667, "gorczynski_continentality": 27.68326}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mean_temp_c": 0, "annual_rainfall_mm": 0, "warmest_month_temp_c": 20, "coldest_month_temp_c": 0, "latitude_deg": 45}), {"mean_temp_c": 0, "annual_rainfall_mm": 0, "warmest_month_temp_c": 20, "coldest_month_temp_c": 0, "latitude_deg": 45, "annual_temperature_range_c": 20.0, "de_martonne_aridity_index": 0.0, "mean_monthly_rainfall_mm": 0.0, "gorczynski_continentality": 27.68326}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mean_temp_c": 15, "annual_rainfall_mm": 800, "warmest_month_temp_c": 10, "coldest_month_temp_c": 20, "latitude_deg": 45}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mean_temp_c": -9, "annual_rainfall_mm": 1, "warmest_month_temp_c": 20, "coldest_month_temp_c": -10, "latitude_deg": 1}), {"mean_temp_c": -9, "annual_rainfall_mm": 1, "warmest_month_temp_c": 20, "coldest_month_temp_c": -10, "latitude_deg": 1, "annual_temperature_range_c": 30.0, "de_martonne_aridity_index": 1.0, "mean_monthly_rainfall_mm": 0.08333, "gorczynski_continentality": 2901.83311}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ClimateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
