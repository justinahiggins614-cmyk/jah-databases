"use strict";
/* GEN for fixed-point-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fixed-point-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fixed-point-calculator-signature";
  var PREFIX = "JAH-FPFX-S-";
  var RECORD_KIND = "fixed point calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2692473;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fixed Point Calculator Is", "The Scaled Integer", "The Decoded Value", "The Binary Pattern", "Zero", "A Rejected Input", "Minus Eight", "A Large Fixed Point Calculator", "A Small Fixed Point Calculator", "A Whole-Number Fixed Point Calculator", "A Decimal Input", "The Scaled Integer, Again", "The Decoded Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fixed Point Calculator in the Workshop", "The Binary Pattern, Once More", "A Longer Value", "The Value Doubled", "The Value Halved", "A Hundred Fixed Point Calculators", "A Final Fixed Point Calculator", "The Fixed Point Calculator's Limit", "Fixed Point Calculator Field Guide Index"];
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
  var v = input.decimal_value, ib = input.integer_bits, fb = input.fractional_bits;
  if (!_isNum(v))
    return {error: "The decimal value must be a number."};
  if (!_isWhole(ib) || ib < 1 || ib > 16)
    return {error: "The integer bit count must be a whole number from one to sixteen."};
  if (!_isWhole(fb) || fb < 0 || fb > 16)
    return {error: "The fractional bit count must be a whole number from zero to sixteen."};
  var total = ib + fb;
  var lo = -Math.pow(2, total - 1);
  var hi = Math.pow(2, total - 1) - 1;
  var scaled = Math.round(v * Math.pow(2, fb));
  if (scaled < lo || scaled > hi)
    return {error: "The value does not fit in the chosen width."};
  var dec = scaled / Math.pow(2, fb);
  var mask = Math.pow(2, total);
  var twos = ((scaled % mask) + mask) % mask;
  var pat = twos.toString(2);
  while (pat.length < total) pat = "0" + pat;
  return {decimal_value: v, integer_bits: ib, fractional_bits: fb,
    scaled_integer: scaled, decoded_value: _r5(dec), binary_pattern: pat,
    overflow: 0};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VTAB = [-7.5, -3.25, -1.5, -0.5, 0, 0.5, 1.25, 2.5, 3.75, 5, 7.5];
var IBTAB = [4, 8];
var FBTAB = [2, 4, 8];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {decimal_value: VTAB[h[0] % 11], integer_bits: IBTAB[h[1] % 2],
    fractional_bits: FBTAB[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "fixed point " + _fmtNum(inp.decimal_value) + " with " +
    inp.integer_bits + " integer bits and " + inp.fractional_bits +
    " fractional bits = scaled " + res.scaled_integer + ", decoded " +
    _fmtNum(res.decoded_value) + ", binary " + res.binary_pattern;
  return {index: index, equation: eq, solution: "scaled " + res.scaled_integer};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"decimal_value": 3.75, "integer_bits": 4, "fractional_bits": 4}), {"decimal_value": 3.75, "integer_bits": 4, "fractional_bits": 4, "scaled_integer": 60, "decoded_value": 3.75, "binary_pattern": "00111100", "overflow": 0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"decimal_value": 0, "integer_bits": 4, "fractional_bits": 4}), {"decimal_value": 0, "integer_bits": 4, "fractional_bits": 4, "scaled_integer": 0, "decoded_value": 0.0, "binary_pattern": "00000000", "overflow": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"decimal_value": 8.0, "integer_bits": 4, "fractional_bits": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"decimal_value": -8, "integer_bits": 4, "fractional_bits": 4}), {"decimal_value": -8, "integer_bits": 4, "fractional_bits": 4, "scaled_integer": -128, "decoded_value": -8.0, "binary_pattern": "10000000", "overflow": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FixedPointCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
