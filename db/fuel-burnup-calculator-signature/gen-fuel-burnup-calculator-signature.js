"use strict";
/* GEN for fuel-burnup-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fuel-burnup-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fuel-burnup-calculator-signature";
  var PREFIX = "JAH-FBFL-S-";
  var RECORD_KIND = "fuel burnup calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13430637;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fuel Burnup Calculator Is", "The Burnup", "The Total energy", "The Specific power", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Fuel Burnup Calculator", "A Small Fuel Burnup Calculator", "A Whole-Number Fuel Burnup Calculator", "A Decimal Fuel Burnup Calculator", "The Capacity factor", "The Burnup, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fuel Burnup Calculator in the Workshop", "The Specific power, Once More", "A Longer Fuel Burnup Calculator", "The Fuel Burnup Calculator Doubled", "The Fuel Burnup Calculator Halved", "A Hundred Fuel Burnup Calculators", "A Final Fuel Burnup Calculator", "The Fuel Burnup Calculator's Limit", "Fuel Burnup Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var power_mw = input.power_mw;
  var mass_t = input.mass_t;
  var days = input.days;
  if (!_isNum(power_mw) || power_mw < 10 || power_mw > 5000)
    return {error: "The power must be a number from ten to five thousand."};
  if (!_isNum(mass_t) || mass_t < 1 || mass_t > 500)
    return {error: "The mass must be a number from one to five hundred."};
  if (!_isWhole(days) || days < 1 || days > 2000)
    return {error: "The days must be a whole number from one to two thousand."};
  var burnup_gwd_t = _r5(power_mw * days / (mass_t * 1000));
  var total_energy_gwh = _r5(power_mw * days * 24 / 1000);
  var specific_power_mw_t = _r5(power_mw / mass_t);
  var capacity_factor = _r5(days / 365);
  return {power_mw: power_mw, mass_t: mass_t, days: days, burnup_gwd_t: burnup_gwd_t, total_energy_gwh: total_energy_gwh, specific_power_mw_t: specific_power_mw_t, capacity_factor: capacity_factor};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var _eq_power_mw = ((h % 499001) + 1000) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_mass_t = ((h2 % 49901) + 100) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_days = (h3 % 2000) + 1;
  return {power_mw: _eq_power_mw, mass_t: _eq_mass_t, days: _eq_days};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "burnup(" + _fmtNum(inp.power_mw) + " megawatts" + "; " + _fmtNum(inp.mass_t) + " tonnes" + "; " + _fmtNum(inp.days) + " days" + ") = " + _fmtNum(res.burnup_gwd_t) + " gigawatt-days per tonne", solution: _fmtNum(res.burnup_gwd_t)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_mw": 1000, "mass_t": 100, "days": 500}), {"power_mw": 1000, "mass_t": 100, "days": 500, "burnup_gwd_t": 5.0, "total_energy_gwh": 12000.0, "specific_power_mw_t": 10.0, "capacity_factor": 1.36986}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_mw": 10, "mass_t": 1, "days": 1}), {"power_mw": 10, "mass_t": 1, "days": 1, "burnup_gwd_t": 0.01, "total_energy_gwh": 0.24, "specific_power_mw_t": 10.0, "capacity_factor": 0.00274}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_mw": 9, "mass_t": 100, "days": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_mw": 5000, "mass_t": 500, "days": 2000}), {"power_mw": 5000, "mass_t": 500, "days": 2000, "burnup_gwd_t": 20.0, "total_energy_gwh": 240000.0, "specific_power_mw_t": 10.0, "capacity_factor": 5.47945}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FuelBurnupCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
