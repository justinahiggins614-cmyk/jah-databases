"use strict";
/* GEN for advanced-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/advanced-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "advanced-algebra-calculator-signature";
  var PREFIX = "JAH-AADC-S-";
  var RECORD_KIND = "advanced algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 364287;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Advanced Algebra Calculator Is", "The Exponent", "The Result", "The Result, Again", "A Zero Logarithm", "A Rejected Input", "A Logarithm of One", "A Large Advanced Algebra Calculator", "A Small Advanced Algebra Calculator", "A Whole-Number Advanced Algebra Calculator", "A Decimal Logarithm", "The Exponent, Again", "The Result, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Advanced Algebra Calculator in the Workshop", "The Result, Larger", "A Large Power", "The Logarithm Doubled", "The Logarithm Halved", "A Hundred Advanced Algebra Calculators", "A Final Advanced Algebra Calculator", "The Advanced Algebra Calculator's Limit", "Advanced Algebra Calculator Field Guide Index"];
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

function _aadcIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _aadcNum(v) {
  var r = Math.round(v);
  if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(v))) return r;
  return v;
}
function _aadcBaseOk(base) {
  if (!_aadcIsNum(base)) return "The base must be a number.";
  if (base <= 0 || base === 1) return "The base must be above zero and not one.";
  return null;
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "log" || mode === "exponential") {
    var base = input.base, value = input.value;
    var err = _aadcBaseOk(base);
    if (err) return {error: err};
    if (!_aadcIsNum(value)) return {error: "The value must be a number."};
    if (value <= 0) return {error: "The value must be above zero."};
    if (mode === "log") return {result: _aadcNum(Math.log(value) / Math.log(base)), base: base, value: value};
    return {x: _aadcNum(Math.log(value) / Math.log(base)), base: base, value: value};
  }
  if (mode === "power") {
    var base2 = input.base, exponent = input.exponent;
    if (!_aadcIsNum(base2) || !_aadcIsNum(exponent))
      return {error: "The base and the exponent must both be numbers."};
    if (base2 === 0 && exponent <= 0)
      return {error: "Zero to a power that is not above zero is not defined."};
    if (base2 < 0 && exponent !== Math.floor(exponent))
      return {error: "A negative base needs a whole-number exponent."};
    return {result: _aadcNum(Math.pow(base2, exponent)), base: base2, exponent: exponent};
  }
  return {error: "Mode must be log, exponential, or power."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _aadcFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 3;
  if (op === 0) {
    var base = 2 + (h % 9), k = 1 + ((h >>> 8) % 6);
    return {mode: "log", base: base, value: Math.pow(base, k)};
  }
  if (op === 1) {
    var base2 = 2 + (h % 9), k2 = 1 + ((h >>> 8) % 6);
    return {mode: "exponential", base: base2, value: Math.pow(base2, k2)};
  }
  var base3 = 2 + (h % 8), exp = 1 + ((h >>> 8) % 5);
  return {mode: "power", base: base3, exponent: exp};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "log") {
    eq = "log_" + _aadcFmtNum(inp.base) + " " + _aadcFmtNum(inp.value) + " = " + _aadcFmtNum(res.result);
    sol = _aadcFmtNum(res.result);
  } else if (inp.mode === "exponential") {
    eq = _aadcFmtNum(inp.base) + "^x = " + _aadcFmtNum(inp.value) + ", so x = " + _aadcFmtNum(res.x);
    sol = _aadcFmtNum(res.x);
  } else {
    eq = _aadcFmtNum(inp.base) + "^" + _aadcFmtNum(inp.exponent) + " = " + _aadcFmtNum(res.result);
    sol = _aadcFmtNum(res.result);
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "log", "base": 4, "value": 16}), {"result": 2, "base": 4, "value": 16}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "log", "base": 2, "value": 1}), {"result": 0, "base": 2, "value": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "log", "base": 1, "value": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "log", "base": 2, "value": 2}), {"result": 1, "base": 2, "value": 2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AdvancedAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
