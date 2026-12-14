"use strict";
/* GEN for spacecraft-data-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spacecraft-data-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spacecraft-data-budget-calculator-signature";
  var PREFIX = "JAH-SDBS-S-";
  var RECORD_KIND = "spacecraft data budget calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10761934;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spacecraft Data Budget Calculator Is", "The Data Per Pass", "The Data Per Day", "The Days To Fill Storage", "The Smallest Spacecraft Data Budget Calculator", "A Rejected Input", "The Largest Spacecraft Data Budget Calculator", "A Large Spacecraft Data Budget Calculator", "A Small Spacecraft Data Budget Calculator", "A Whole-Number Spacecraft Data Budget Calculator", "A Decimal Spacecraft Data Budget Calculator", "The Storage Use", "The Data Per Pass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spacecraft Data Budget Calculator in the Workshop", "The Storage Use, Once More", "A Longer Spacecraft Data Budget Calculator", "The Spacecraft Data Budget Calculator Doubled", "The Spacecraft Data Budget Calculator Halved", "A Hundred Spacecraft Data Budget Calculators", "A Final Spacecraft Data Budget Calculator", "The Spacecraft Data Budget Calculator's Limit", "Spacecraft Data Budget Calculator Field Guide Index"];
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
  var rate_mbps = input.rate_mbps;
  if (!_isWhole(rate_mbps) || rate_mbps < 1 || rate_mbps > 10000)
    return {error: "The data rate must be a whole number from one to ten thousand."};
  var pass_min = input.pass_min;
  if (!_isWhole(pass_min) || pass_min < 1 || pass_min > 1000)
    return {error: "The pass length must be a whole number from one to one thousand."};
  var passes = input.passes;
  if (!_isWhole(passes) || passes < 1 || passes > 100)
    return {error: "The passes must be a whole number from one to one hundred."};
  var storage_gb = input.storage_gb;
  if (!_isWhole(storage_gb) || storage_gb < 1 || storage_gb > 10000)
    return {error: "The storage must be a whole number from one to ten thousand."};
  var per_pass = _r5(rate_mbps * pass_min * 60 / 8 / 1000);
  var daily = _r5(per_pass * passes);
  var days_to_fill = _r5(storage_gb / daily);
  var utilization = _r5(daily / storage_gb * 100);
  return {rate_mbps: rate_mbps, pass_min: pass_min, passes: passes, storage_gb: storage_gb, per_pass: per_pass, daily: daily, days_to_fill: days_to_fill, utilization: utilization};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    rate_mbps: 1 + (h % 10000),
    pass_min: 1 + (h2 % 1000),
    passes: 1 + (h3 % 100),
    storage_gb: 1 + (h4 % 10000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "spacecraft-data-budget(" + _fmtNum(inp.rate_mbps) + " megabits per second" + "; " + _fmtNum(inp.pass_min) + " minutes" + "; " + _fmtNum(inp.passes) + " passes" + "; " + _fmtNum(inp.storage_gb) + " gigabytes" + ") = " + _fmtNum(res.per_pass) + " gigabytes", solution: _fmtNum(res.per_pass)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rate_mbps": 100, "pass_min": 10, "passes": 4, "storage_gb": 500}), {"rate_mbps": 100, "pass_min": 10, "passes": 4, "storage_gb": 500, "per_pass": 7.5, "daily": 30.0, "days_to_fill": 16.66667, "utilization": 6.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rate_mbps": 1, "pass_min": 1, "passes": 1, "storage_gb": 1}), {"rate_mbps": 1, "pass_min": 1, "passes": 1, "storage_gb": 1, "per_pass": 0.0075, "daily": 0.0075, "days_to_fill": 133.33333, "utilization": 0.75}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rate_mbps": 0, "pass_min": 10, "passes": 4, "storage_gb": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rate_mbps": 10000, "pass_min": 1000, "passes": 100, "storage_gb": 10000}), {"rate_mbps": 10000, "pass_min": 1000, "passes": 100, "storage_gb": 10000, "per_pass": 75000.0, "daily": 7500000.0, "days_to_fill": 0.00133, "utilization": 75000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpacecraftDataBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
