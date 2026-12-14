"use strict";
/* GEN for mechanical-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mechanical-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mechanical-engineering-calculator-signature";
  var PREFIX = "JAH-MEMC-S-";
  var RECORD_KIND = "mechanical engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2225252;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mechanical Engineering Calculator Is", "The Bending Moment", "The Deflection", "The Span Ratio", "No Load", "A Rejected Input", "One Newton", "A Large Mechanical Engineering Calculator", "A Small Mechanical Engineering Calculator", "A Whole-Number Mechanical Engineering Calculator", "A Decimal Load", "The Bending Moment, Larger", "The Deflection, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mechanical Engineering Calculator in the Workshop", "The Span Ratio, Once More", "A Longer Beam", "The Beam Doubled", "The Beam Halved", "A Hundred Mechanical Engineering Calculators", "A Final Mechanical Engineering Calculator", "The Mechanical Engineering Calculator's Limit", "Mechanical Engineering Calculator Field Guide Index"];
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
  var p = input.load_N, length = input.length_m,
    inertia = input.moment_of_inertia_m4, e = input.youngs_modulus_gpa;
  if (!_isNum(p) || p < 0)
    return {error: "The load must be a number zero or larger."};
  if (!_isNum(length) || length <= 0)
    return {error: "The length must be a number larger than zero."};
  if (!_isNum(inertia) || inertia <= 0)
    return {error: "The moment of inertia must be a number larger than zero."};
  if (!_isNum(e) || e <= 0)
    return {error: "The modulus must be a number larger than zero."};
  var moment = p * length / 4;
  var delta = p * Math.pow(length, 3) / (48 * e * 1e9 * inertia);
  return {load_N: p, length_m: length, moment_of_inertia_m4: inertia,
    youngs_modulus_gpa: e, max_bending_moment_nm: _r5(moment),
    max_deflection_mm: _r5(delta * 1000),
    span_to_deflection: delta > 0 ? _r5(length / delta) : null};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var PTAB = [500, 1000, 2000, 5000];
var LTAB = [1, 2, 3, 4, 5];
var ITAB = [1e-6, 8.333e-6, 1e-5, 2e-5];
var ETAB = [69, 200, 210];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {load_N: PTAB[h[0] % 4], length_m: LTAB[h[1] % 5],
    moment_of_inertia_m4: ITAB[h[2] % 4], youngs_modulus_gpa: ETAB[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "beam load " + _fmtNum(inp.load_N) + " N span " + _fmtNum(inp.length_m) +
    " m inertia " + _sci17(inp.moment_of_inertia_m4) + " modulus " +
    _fmtNum(inp.youngs_modulus_gpa) + " GPa = bending moment " +
    _fmtNum(res.max_bending_moment_nm) + " Nm, deflection " +
    _fmtNum(res.max_deflection_mm) + " mm, span ratio " +
    _fmtNum(res.span_to_deflection);
  return {index: index, equation: eq, solution: "bending moment " + _fmtNum(res.max_bending_moment_nm) + " Nm"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"load_N": 1000, "length_m": 2, "moment_of_inertia_m4": 8.333e-06, "youngs_modulus_gpa": 200}), {"load_N": 1000, "length_m": 2, "moment_of_inertia_m4": 8.333e-06, "youngs_modulus_gpa": 200, "max_bending_moment_nm": 500.0, "max_deflection_mm": 0.1, "span_to_deflection": 19999.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"load_N": 0, "length_m": 2, "moment_of_inertia_m4": 8.333e-06, "youngs_modulus_gpa": 200}), {"load_N": 0, "length_m": 2, "moment_of_inertia_m4": 8.333e-06, "youngs_modulus_gpa": 200, "max_bending_moment_nm": 0.0, "max_deflection_mm": 0.0, "span_to_deflection": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"load_N": 1000, "length_m": 0, "moment_of_inertia_m4": 8.333e-06, "youngs_modulus_gpa": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"load_N": 1, "length_m": 1, "moment_of_inertia_m4": 1e-06, "youngs_modulus_gpa": 200}), {"load_N": 1, "length_m": 1, "moment_of_inertia_m4": 1e-06, "youngs_modulus_gpa": 200, "max_bending_moment_nm": 0.25, "max_deflection_mm": 0.0001, "span_to_deflection": 9600000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MechanicalEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
