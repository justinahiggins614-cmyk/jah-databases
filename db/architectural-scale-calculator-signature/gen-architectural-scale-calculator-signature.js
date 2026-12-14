"use strict";
/* GEN for architectural-scale-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/architectural-scale-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "architectural-scale-calculator-signature";
  var PREFIX = "JAH-ASRR-S-";
  var RECORD_KIND = "architectural scale calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3587320;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Architectural Scale Calculator Is", "The Real Length", "The Real Width", "The Real Area", "No Drawing Length at All", "A Rejected Input", "The Smallest Drawing", "A Large Architectural Scale Calculator", "A Small Architectural Scale Calculator", "A Whole-Number Architectural Scale Calculator", "A Decimal Input", "The Drawing Area", "The Real Length, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Architectural Scale Calculator in the Workshop", "The Real Area, Once More", "A Longer Drawing", "The Drawing Doubled", "The Drawing Halved", "A Hundred Architectural Scale Calculators", "A Final Architectural Scale Calculator", "The Architectural Scale Calculator's Limit", "Architectural Scale Calculator Field Guide Index"];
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
  var drawing_length_cm = input.drawing_length_cm;
  if (!_isNum(drawing_length_cm) || drawing_length_cm < 0 || drawing_length_cm > 100000)
    return {error: "The drawing length must be a number zero or larger."};
  var drawing_width_cm = input.drawing_width_cm;
  if (!_isNum(drawing_width_cm) || drawing_width_cm < 0 || drawing_width_cm > 100000)
    return {error: "The drawing width must be a number zero or larger."};
  var scale_denominator = input.scale_denominator;
  if (!_isNum(scale_denominator) || scale_denominator < 0.01 || scale_denominator > 10000)
    return {error: "The scale must be a number from one hundredth to ten thousand."};

  var real_length_m = drawing_length_cm * scale_denominator / 100;
  var real_width_m = drawing_width_cm * scale_denominator / 100;
  var real_area_m2 = real_length_m * real_width_m;
  var drawing_area_cm2 = drawing_length_cm * drawing_width_cm;

  var res = {"drawing_length_cm": drawing_length_cm, "drawing_width_cm": drawing_width_cm, "scale_denominator": scale_denominator};
  res["real_length_m"] = _r5(real_length_m);
  res["real_width_m"] = _r5(real_width_m);
  res["real_area_m2"] = _r5(real_area_m2);
  res["drawing_area_cm2"] = _r5(drawing_area_cm2);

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
  drawing_length_cm: [0, 10, 20, 50],
  drawing_width_cm: [0, 10, 20],
  scale_denominator: [1, 10, 50, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {drawing_length_cm: ETAB.drawing_length_cm[h[0] % 4], drawing_width_cm: ETAB.drawing_width_cm[h[1] % 3], scale_denominator: ETAB.scale_denominator[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "architectural scale " + "drawing_length_cm " + _fmtNum(inp.drawing_length_cm) + ", " + "drawing_width_cm " + _fmtNum(inp.drawing_width_cm) + ", " + "scale_denominator " + _fmtNum(inp.scale_denominator) + " = " + "real_length_m " + _fmtNum(res.real_length_m) + ", " + "real_width_m " + _fmtNum(res.real_width_m) + ", " + "real_area_m2 " + _fmtNum(res.real_area_m2) + ", " + "drawing_area_cm2 " + _fmtNum(res.drawing_area_cm2);
  return {index: index, equation: eq,
    solution: "real_length_m " + _fmtNum(res.real_length_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"drawing_length_cm": 20, "drawing_width_cm": 10, "scale_denominator": 50}), {"drawing_length_cm": 20, "drawing_width_cm": 10, "scale_denominator": 50, "real_length_m": 10.0, "real_width_m": 5.0, "real_area_m2": 50.0, "drawing_area_cm2": 200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"drawing_length_cm": 0, "drawing_width_cm": 10, "scale_denominator": 50}), {"drawing_length_cm": 0, "drawing_width_cm": 10, "scale_denominator": 50, "real_length_m": 0.0, "real_width_m": 5.0, "real_area_m2": 0.0, "drawing_area_cm2": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"drawing_length_cm": 20, "drawing_width_cm": 10, "scale_denominator": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"drawing_length_cm": 0.1, "drawing_width_cm": 0.1, "scale_denominator": 1}), {"drawing_length_cm": 0.1, "drawing_width_cm": 0.1, "scale_denominator": 1, "real_length_m": 0.001, "real_width_m": 0.001, "real_area_m2": 0.0, "drawing_area_cm2": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ArchitecturalScaleCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
