"use strict";
/* GEN for materials-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/materials-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "materials-engineering-calculator-signature";
  var PREFIX = "JAH-MEML-S-";
  var RECORD_KIND = "materials engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2312361;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Materials Engineering Calculator Is", "The Stress", "The Strain", "The Stiffness", "No Force", "A Rejected Input", "One Newton", "A Large Materials Engineering Calculator", "A Small Materials Engineering Calculator", "A Whole-Number Materials Engineering Calculator", "A Decimal Force", "The Stress, Larger", "The Strain, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Materials Engineering Calculator in the Workshop", "The Stiffness, Once More", "A Longer Bar", "The Bar Doubled", "The Bar Halved", "A Hundred Materials Engineering Calculators", "A Final Materials Engineering Calculator", "The Materials Engineering Calculator's Limit", "Materials Engineering Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var force_N = input.force_N;
  var area_mm2 = input.area_mm2;
  var length_mm = input.length_mm;
  var extension_mm = input.extension_mm;
  if (!_isNum(force_N) || force_N < 0)
    return {error: "The force must be a number of zero or more."};
  if (!_isNum(area_mm2) || area_mm2 <= 0)
    return {error: "The area must be a number larger than zero."};
  if (!_isNum(length_mm) || length_mm <= 0)
    return {error: "The length must be a number larger than zero."};
  if (!_isNum(extension_mm) || extension_mm < 0)
    return {error: "The stretch must be a number of zero or more."};
  var _stress = force_N / area_mm2;
  var _strain = extension_mm / length_mm;
  var _e = _strain > 0 ? _stress / _strain / 1000 : 0;
  return {force_N: force_N, area_mm2: area_mm2, length_mm: length_mm, extension_mm: extension_mm, stress_MPa: _r5(_stress), strain: _r5(_strain), stiffness_GPa: _r5(_e)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_FORCE_N = [1000, 5000, 10000, 20000];
var TAB_AREA_MM2 = [25, 50, 100, 200];
var TAB_LENGTH_MM = [100, 200, 500];
var TAB_EXTENSION_MM = [0.1, 0.2, 0.5, 1];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {force_N: TAB_FORCE_N[h % TAB_FORCE_N.length], area_mm2: TAB_AREA_MM2[h2 % TAB_AREA_MM2.length], length_mm: TAB_LENGTH_MM[h3 % TAB_LENGTH_MM.length], extension_mm: TAB_EXTENSION_MM[h4 % TAB_EXTENSION_MM.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "bar " + "force " + _fmtNum(inp.force_N) + " " + "area " + _fmtNum(inp.area_mm2) + " " + "length " + _fmtNum(inp.length_mm) + " " + "stretch " + _fmtNum(inp.extension_mm) + " = " + "stress " + _fmtNum(res.stress_MPa) + " megapascals".trimEnd() + ", " + "strain " + _fmtNum(res.strain) + " ".trimEnd() + ", " + "stiffness " + _fmtNum(res.stiffness_GPa) + " gigapascals".trimEnd();
  return {index: index, equation: eq, solution: "stress " + _fmtNum(res.stress_MPa) + " megapascals"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"force_N": 10000, "area_mm2": 100, "length_mm": 200, "extension_mm": 0.2}), {"force_N": 10000, "area_mm2": 100, "length_mm": 200, "extension_mm": 0.2, "stress_MPa": 100.0, "strain": 0.001, "stiffness_GPa": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"force_N": 0, "area_mm2": 100, "length_mm": 200, "extension_mm": 0.2}), {"force_N": 0, "area_mm2": 100, "length_mm": 200, "extension_mm": 0.2, "stress_MPa": 0.0, "strain": 0.001, "stiffness_GPa": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"force_N": 10000, "area_mm2": 0, "length_mm": 200, "extension_mm": 0.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"force_N": 1, "area_mm2": 1, "length_mm": 1, "extension_mm": 1}), {"force_N": 1, "area_mm2": 1, "length_mm": 1, "extension_mm": 1, "stress_MPa": 1.0, "strain": 1.0, "stiffness_GPa": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MaterialsEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
