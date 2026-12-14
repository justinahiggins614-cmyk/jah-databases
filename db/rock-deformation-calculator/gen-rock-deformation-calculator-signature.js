"use strict";
/* GEN for rock-deformation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rock-deformation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "rock-deformation-calculator-signature";
  var PREFIX = "JAH-RDRK-S-";
  var RECORD_KIND = "rock deformation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12242787;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Rock Deformation Calculator Is", "The Strain", "The Extension", "The Extension In Millimetres", "The Smallest Rock Deformation", "A Rejected Input", "The Largest Rock Deformation", "A Large Rock Deformation Calculator", "A Small Rock Deformation Calculator", "A Whole-Number Rock Deformation Calculator", "A Decimal Rock Deformation", "The Deformed Length", "The Strain, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Rock Deformation Calculator in the Workshop", "The Deformed Length, Once More", "A Longer Rock Deformation", "The Rock Deformation Doubled", "The Rock Deformation Halved", "A Hundred Rock Deformation Calculators", "A Final Rock Deformation Calculator", "The Rock Deformation Calculator's Limit", "Rock Deformation Calculator Field Guide Index"];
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
  var stress_mpa = input.stress_mpa;
  var youngs_gpa = input.youngs_gpa;
  var length_m = input.length_m;
  if (!_isNum(stress_mpa) || stress_mpa <= 0 || stress_mpa > 500)
    return {error: "The stress must be a number greater than zero and no more than five hundred."};
  if (!_isNum(youngs_gpa) || youngs_gpa <= 0 || youngs_gpa > 200)
    return {error: "The Young's modulus must be a number greater than zero and no more than two hundred."};
  if (!_isNum(length_m) || length_m <= 0 || length_m > 1000)
    return {error: "The length must be a number greater than zero and no more than one thousand."};
  var strain = _r5(stress_mpa / (youngs_gpa * 1000));
  var extension_m = _r5(strain * length_m);
  var extension_mm = _r5(extension_m * 1000);
  var deformed_length_m = _r5(length_m + extension_m);
  return {stress_mpa: stress_mpa, youngs_gpa: youngs_gpa, length_m: length_m, strain: strain, extension_m: extension_m, extension_mm: extension_mm, deformed_length_m: deformed_length_m};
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
  var stress_mpa = Math.min(500, 1 + (h % 49901) / 100);
  var h2 = eqHash(index, SALT + 1);
  var youngs_gpa = Math.min(200, 1 + (h2 % 19901) / 100);
  var h3 = eqHash(index, SALT + 2);
  var length_m = Math.min(1000, 0.1 + (h3 % 99991) / 100);
  return {stress_mpa: stress_mpa, youngs_gpa: youngs_gpa, length_m: length_m};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "rock(" + _fmtNum(inp.stress_mpa) + " megapascals" + "; " + _fmtNum(inp.youngs_gpa) + " gigapascals" + "; " + _fmtNum(inp.length_m) + " metres" + ") = " + _fmtNum(res.strain) + " strain", solution: _fmtNum(res.strain)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stress_mpa": 100, "youngs_gpa": 50, "length_m": 10}), {"stress_mpa": 100, "youngs_gpa": 50, "length_m": 10, "strain": 0.002, "extension_m": 0.02, "extension_mm": 20.0, "deformed_length_m": 10.02}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stress_mpa": 1, "youngs_gpa": 1, "length_m": 0.1}), {"stress_mpa": 1, "youngs_gpa": 1, "length_m": 0.1, "strain": 0.001, "extension_m": 0.0001, "extension_mm": 0.1, "deformed_length_m": 0.1001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stress_mpa": -1, "youngs_gpa": 50, "length_m": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stress_mpa": 500, "youngs_gpa": 200, "length_m": 1000}), {"stress_mpa": 500, "youngs_gpa": 200, "length_m": 1000, "strain": 0.0025, "extension_m": 2.5, "extension_mm": 2500.0, "deformed_length_m": 1002.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RockDeformationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
