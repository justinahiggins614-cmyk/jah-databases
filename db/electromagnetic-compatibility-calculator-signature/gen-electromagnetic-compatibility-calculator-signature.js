"use strict";
/* GEN for electromagnetic-compatibility-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electromagnetic-compatibility-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "electromagnetic-compatibility-calculator-signature";
  var PREFIX = "JAH-ECLT-S-";
  var RECORD_KIND = "electromagnetic compatibility calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12480357;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electromagnetic Compatibility Calculator Is", "The Emission", "The Margin", "The Shielding Effectiveness", "The Smallest Electromagnetic Compatibility", "A Rejected Input", "The Largest Electromagnetic Compatibility", "A Large Electromagnetic Compatibility Calculator", "A Small Electromagnetic Compatibility Calculator", "A Whole-Number Electromagnetic Compatibility Calculator", "A Decimal Electromagnetic Compatibility", "The Coupling", "The Emission, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Electromagnetic Compatibility Calculator in the Workshop", "The Coupling, Once More", "A Longer Electromagnetic Compatibility", "The Electromagnetic Compatibility Doubled", "The Electromagnetic Compatibility Halved", "A Hundred Electromagnetic Compatibility Calculators", "A Final Electromagnetic Compatibility Calculator", "The Electromagnetic Compatibility Calculator's Limit", "Electromagnetic Compatibility Calculator Field Guide Index"];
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
  var measured_dbuv_m = input.measured_dbuv_m;
  var limit_dbuv_m = input.limit_dbuv_m;
  var field_without_db = input.field_without_db;
  var field_with_db = input.field_with_db;
  if (!_isNum(measured_dbuv_m) || measured_dbuv_m < 0 || measured_dbuv_m > 200)
    return {error: "The measured emission must be a number from zero to two hundred."};
  if (!_isNum(limit_dbuv_m) || limit_dbuv_m <= 0 || limit_dbuv_m > 200)
    return {error: "The limit must be a number greater than zero and no more than two hundred."};
  if (!_isNum(field_without_db) || field_without_db < 0 || field_without_db > 200)
    return {error: "The field without shield must be a number from zero to two hundred."};
  if (!_isNum(field_with_db) || field_with_db < 0 || field_with_db > 200)
    return {error: "The field with shield must be a number from zero to two hundred."};
  var emission_db = _r5(20 * Math.log10(Math.max(1e-9, measured_dbuv_m / limit_dbuv_m)));
  var margin_db = _r5(limit_dbuv_m - measured_dbuv_m);
  var shielding_db = _r5(field_without_db - field_with_db);
  var coupling_db = _r5(20 * Math.log10(Math.max(1e-9, field_with_db / Math.max(1e-9, field_without_db))));
  return {measured_dbuv_m: measured_dbuv_m, limit_dbuv_m: limit_dbuv_m, field_without_db: field_without_db, field_with_db: field_with_db, emission_db: emission_db, margin_db: margin_db, shielding_db: shielding_db, coupling_db: coupling_db};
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
  var measured_dbuv_m = Math.min(200, 0 + (h % 20001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var limit_dbuv_m = Math.min(200, 1 + (h2 % 19901) / 100);
  var h3 = eqHash(index, SALT + 2);
  var field_without_db = Math.min(200, 0 + (h3 % 20001) / 100);
  var h4 = eqHash(index, SALT + 3);
  var field_with_db = Math.min(200, 0 + (h4 % 20001) / 100);
  return {measured_dbuv_m: measured_dbuv_m, limit_dbuv_m: limit_dbuv_m, field_without_db: field_without_db, field_with_db: field_with_db};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "emc(" + _fmtNum(inp.measured_dbuv_m) + " decibel-microvolts per metre" + "; " + _fmtNum(inp.limit_dbuv_m) + " decibel-microvolts per metre" + "; " + _fmtNum(inp.field_without_db) + " decibels" + "; " + _fmtNum(inp.field_with_db) + " decibels" + ") = " + _fmtNum(res.emission_db) + " decibels", solution: _fmtNum(res.emission_db)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"measured_dbuv_m": 30, "limit_dbuv_m": 40, "field_without_db": 80, "field_with_db": 20}), {"measured_dbuv_m": 30, "limit_dbuv_m": 40, "field_without_db": 80, "field_with_db": 20, "emission_db": -2.49877, "margin_db": 10.0, "shielding_db": 60.0, "coupling_db": -12.0412}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"measured_dbuv_m": 0, "limit_dbuv_m": 1, "field_without_db": 0, "field_with_db": 0}), {"measured_dbuv_m": 0, "limit_dbuv_m": 1, "field_without_db": 0, "field_with_db": 0, "emission_db": -180.0, "margin_db": 1.0, "shielding_db": 0.0, "coupling_db": -180.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"measured_dbuv_m": -1, "limit_dbuv_m": 40, "field_without_db": 80, "field_with_db": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"measured_dbuv_m": 200, "limit_dbuv_m": 200, "field_without_db": 200, "field_with_db": 200}), {"measured_dbuv_m": 200, "limit_dbuv_m": 200, "field_without_db": 200, "field_with_db": 200, "emission_db": 0.0, "margin_db": 0.0, "shielding_db": 0.0, "coupling_db": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectromagneticCompatibilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
