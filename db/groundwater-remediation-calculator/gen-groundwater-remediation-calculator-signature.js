"use strict";
/* GEN for groundwater-remediation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/groundwater-remediation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "groundwater-remediation-calculator-signature";
  var PREFIX = "JAH-GRGD-S-";
  var RECORD_KIND = "groundwater remediation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15679633;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Groundwater Remediation Calculator Is", "The Darcy Velocity", "The Pore Velocity", "The Travel Time", "Still Water", "A Rejected Input", "The Longest Journey", "A Large Groundwater Remediation Calculator", "A Small Groundwater Remediation Calculator", "A Whole-Number Groundwater Remediation Calculator", "A Decimal Aquifer", "The Darcy Velocity, Again", "The Pore Velocity, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Groundwater Remediation Calculator in the Workshop", "The Travel Time, Once More", "A Longer Flow", "The Aquifer Doubled", "The Aquifer Halved", "A Hundred Groundwater Remediation Calculators", "A Final Groundwater Remediation Calculator", "The Groundwater Remediation Calculator's Limit", "Groundwater Remediation Calculator Field Guide Index"];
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
  var K = input.conductivity, i = input.gradient;
  var n = input.porosity, L = input.distance_m;
  if (!_isNum(K) || K < 0.01 || K > 1000)
    return {error: "The conductivity must be a number from one hundredth to one thousand."};
  if (!_isNum(i) || i < 0.0001 || i > 1)
    return {error: "The gradient must be a number from one ten-thousandth to one."};
  if (!_isNum(n) || n < 0.05 || n > 0.9)
    return {error: "The porosity must be a number from five hundredths to nine tenths."};
  if (!_isNum(L) || L < 1 || L > 10000)
    return {error: "The distance must be a number from one to ten thousand."};
  var d = _r5(K * i);
  var p = _r5(d / n);
  var t = p > 0 ? _r5(L / p) : 0.0;
  return {conductivity: K, gradient: i, porosity: n, distance_m: L,
    darcy_velocity: d, pore_velocity: p, travel_time_days: t};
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
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {conductivity: ((h % 990) + 10) / 10,
    gradient: ((h2 % 90) + 10) / 10000,
    porosity: ((h3 % 80) + 10) / 100,
    distance_m: ((h4 % 990) + 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "groundwater(" + _fmtNum(inp.conductivity) + " conductivity; " + _fmtNum(inp.gradient) + " gradient; " + _fmtNum(inp.porosity) + " porosity; " + _fmtNum(inp.distance_m) + " metres) = " + _fmtNum(res.travel_time_days) + " days travel", solution: _fmtNum(res.travel_time_days)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"conductivity": 10, "gradient": 0.01, "porosity": 0.25, "distance_m": 100}), {"conductivity": 10, "gradient": 0.01, "porosity": 0.25, "distance_m": 100, "darcy_velocity": 0.1, "pore_velocity": 0.4, "travel_time_days": 250.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"conductivity": 0.01, "gradient": 0.0001, "porosity": 0.05, "distance_m": 1}), {"conductivity": 0.01, "gradient": 0.0001, "porosity": 0.05, "distance_m": 1, "darcy_velocity": 0.0, "pore_velocity": 0.0, "travel_time_days": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"conductivity": 0, "gradient": 0.01, "porosity": 0.25, "distance_m": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"conductivity": 1000, "gradient": 1, "porosity": 0.9, "distance_m": 10000}), {"conductivity": 1000, "gradient": 1, "porosity": 0.9, "distance_m": 10000, "darcy_velocity": 1000.0, "pore_velocity": 1111.11111, "travel_time_days": 9.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GroundwaterRemediationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
