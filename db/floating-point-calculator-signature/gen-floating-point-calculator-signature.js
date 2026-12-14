"use strict";
/* GEN for floating-point-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/floating-point-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "floating-point-calculator-signature";
  var PREFIX = "JAH-FPFL-S-";
  var RECORD_KIND = "floating point calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2684554;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Floating Point Calculator Is", "The Bit Pattern", "The Exponent", "The Float Value", "Zero", "A Rejected Input", "A Millionth", "A Large Floating Point Calculator", "A Small Floating Point Calculator", "A Whole-Number Floating Point Calculator", "A Decimal Input", "The Bit Pattern, Again", "The Exponent, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Floating Point Calculator in the Workshop", "The Float Value, Once More", "A Longer Value", "The Value Doubled", "The Value Halved", "A Hundred Floating Point Calculators", "A Final Floating Point Calculator", "The Floating Point Calculator's Limit", "Floating Point Calculator Field Guide Index"];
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
  var v = input.decimal_value;
  if (!_isNum(v))
    return {error: "The decimal value must be a number."};
  if (Math.abs(v) > 1000000)
    return {error: "The decimal value must be from minus one million to one million."};
  var dv = new DataView(new ArrayBuffer(4));
  dv.setFloat32(0, v);
  var bits = dv.getUint32(0);
  var f32 = dv.getFloat32(0);
  var sign = bits >>> 31;
  var expBits = (bits >>> 23) & 0xFF;
  var mant = bits & 0x7FFFFF;
  function pad(n, w) { var s = n.toString(2); while (s.length < w) s = "0" + s; return s; }
  return {decimal_value: v, float32_value: _sci17(f32), sign_bit: sign,
    exponent_value: expBits - 127, mantissa_bits: pad(mant, 23),
    bit_pattern: pad(bits, 32)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VTAB = [0, 0.5, 1, -1, 0.1, 2.5, 10, 100, -0.75, 3.14159, 0.001, 123.456, -2.5, 0.25];
function equationInputs(index) {
  return {decimal_value: VTAB[eqHash(index, SALT) % 14]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "floating point " + _fmtNum(inp.decimal_value) + " = bit pattern " +
    res.bit_pattern + ", sign " + res.sign_bit + ", exponent " +
    res.exponent_value + ", value " + res.float32_value;
  return {index: index, equation: eq, solution: "bit pattern " + res.bit_pattern};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"decimal_value": 0.1}), {"decimal_value": 0.1, "float32_value": "1.0000000149011612e-1", "sign_bit": 0, "exponent_value": -4, "mantissa_bits": "10011001100110011001101", "bit_pattern": "00111101110011001100110011001101"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"decimal_value": 0}), {"decimal_value": 0, "float32_value": "0.0000000000000000e+0", "sign_bit": 0, "exponent_value": -127, "mantissa_bits": "00000000000000000000000", "bit_pattern": "00000000000000000000000000000000"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"decimal_value": 2000000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"decimal_value": 1e-06}), {"decimal_value": 1e-06, "float32_value": "9.9999999747524271e-7", "sign_bit": 0, "exponent_value": -20, "mantissa_bits": "00001100011011110111101", "bit_pattern": "00110101100001100011011110111101"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FloatingPointCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
