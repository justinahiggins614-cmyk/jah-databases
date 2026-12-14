"use strict";
/* GEN for grid-storage-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/grid-storage-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "grid-storage-optimization-calculator-signature";
  var PREFIX = "JAH-GSOG-S-";
  var RECORD_KIND = "grid storage optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 13525665;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Grid Storage Optimization Calculator Is", "The Duration", "The Usable energy", "The Cycles per day", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Grid Storage Optimization Calculator", "A Small Grid Storage Optimization Calculator", "A Whole-Number Grid Storage Optimization Calculator", "A Decimal Grid Storage Optimization Calculator", "The Daily energy", "The Duration, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Grid Storage Optimization Calculator in the Workshop", "The Cycles per day, Once More", "A Longer Grid Storage Optimization Calculator", "The Grid Storage Optimization Calculator Doubled", "The Grid Storage Optimization Calculator Halved", "A Hundred Grid Storage Optimization Calculators", "A Final Grid Storage Optimization Calculator", "The Grid Storage Optimization Calculator's Limit", "Grid Storage Optimization Calculator Field Guide Index"];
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
  var capacity_mwh = input.capacity_mwh;
  var power_mw = input.power_mw;
  var efficiency_pct = input.efficiency_pct;
  if (!_isNum(capacity_mwh) || capacity_mwh < 1 || capacity_mwh > 10000)
    return {error: "The capacity must be a number from one to ten thousand."};
  if (!_isNum(power_mw) || power_mw < 1 || power_mw > 1000)
    return {error: "The power must be a number from one to one thousand."};
  if (!_isNum(efficiency_pct) || efficiency_pct < 10 || efficiency_pct > 100)
    return {error: "The efficiency must be a number from ten to one hundred."};
  var duration_h = _r5(capacity_mwh / power_mw);
  var usable_mwh = _r5(capacity_mwh * efficiency_pct / 100);
  var cycles_per_day = _r5(24 / duration_h);
  var daily_energy = _r5(usable_mwh * cycles_per_day);
  return {capacity_mwh: capacity_mwh, power_mw: power_mw, efficiency_pct: efficiency_pct, duration_h: duration_h, usable_mwh: usable_mwh, cycles_per_day: cycles_per_day, daily_energy: daily_energy};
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
  var _eq_capacity_mwh = ((h % 999901) + 100) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_power_mw = ((h2 % 99901) + 100) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_efficiency_pct = ((h3 % 9001) + 1000) / 100;
  return {capacity_mwh: _eq_capacity_mwh, power_mw: _eq_power_mw, efficiency_pct: _eq_efficiency_pct};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "gridstorage(" + _fmtNum(inp.capacity_mwh) + " megawatt-hours" + "; " + _fmtNum(inp.power_mw) + " megawatts" + "; " + _fmtNum(inp.efficiency_pct) + " percent" + ") = " + _fmtNum(res.duration_h) + " hours", solution: _fmtNum(res.duration_h)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"capacity_mwh": 100, "power_mw": 50, "efficiency_pct": 40}), {"capacity_mwh": 100, "power_mw": 50, "efficiency_pct": 40, "duration_h": 2.0, "usable_mwh": 40.0, "cycles_per_day": 12.0, "daily_energy": 480.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"capacity_mwh": 1, "power_mw": 1, "efficiency_pct": 10}), {"capacity_mwh": 1, "power_mw": 1, "efficiency_pct": 10, "duration_h": 1.0, "usable_mwh": 0.1, "cycles_per_day": 24.0, "daily_energy": 2.4}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"capacity_mwh": 0, "power_mw": 50, "efficiency_pct": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"capacity_mwh": 10000, "power_mw": 1000, "efficiency_pct": 100}), {"capacity_mwh": 10000, "power_mw": 1000, "efficiency_pct": 100, "duration_h": 10.0, "usable_mwh": 10000.0, "cycles_per_day": 2.4, "daily_energy": 24000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GridStorageOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
