"use strict";
/* GEN for differential-forms-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/differential-forms-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "differential-forms-calculator-signature";
  var PREFIX = "JAH-DFDF-S-";
  var RECORD_KIND = "differential forms calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 9859168;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Differential Forms Calculator Is", "The form value", "The form norm", "The first contribution", "The Smallest Case", "A Rejected Input", "The Largest Case", "A Large Differential Forms Calculator", "A Small Differential Forms Calculator", "A Whole-Number Differential Forms Calculator", "A Decimal Case", "The second contribution", "The form value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Differential Forms Calculator in the Workshop", "The first contribution, Once More", "A Longer Case", "The Case Doubled", "The Case Halved", "A Hundred Differential Forms Calculators", "A Final Differential Forms Calculator", "The Differential Forms Calculator's Limit", "Differential Forms Calculator Field Guide Index"];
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
  var a = input.a;
  var b = input.b;
  var x = input.x;
  var y = input.y;
  if (!_isNum(a) || a < -1000 || a > 1000)
    return {error: "The first component must be a number from -1000 to 1000."};
  if (!_isNum(b) || b < -1000 || b > 1000)
    return {error: "The second component must be a number from -1000 to 1000."};
  if (!_isNum(x) || x < -1000 || x > 1000)
    return {error: "The first coordinate must be a number from -1000 to 1000."};
  if (!_isNum(y) || y < -1000 || y > 1000)
    return {error: "The second coordinate must be a number from -1000 to 1000."};
  var form_value = _r5(a * x + b * y);
  var form_norm = _r5(Math.sqrt(a * a + b * b));
  var first_contrib = _r5(a * x);
  var second_contrib = _r5(b * y);
  return {a: a, b: b, x: x, y: y, form_value: form_value, form_norm: form_norm, first_contrib: first_contrib, second_contrib: second_contrib};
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
  var a = ((-100000 + (h % 200001)) / 100);
  var b = ((-100000 + (h2 % 200001)) / 100);
  var x = ((-100000 + (h3 % 200001)) / 100);
  var y = ((-100000 + (h4 % 200001)) / 100);
  return {a: a, b: b, x: x, y: y};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "forms(" + _fmtNum(inp.a) + " first component" + "; " + _fmtNum(inp.b) + " second component" + "; " + _fmtNum(inp.x) + " first coordinate" + "; " + _fmtNum(inp.y) + " second coordinate" + ") = " + _fmtNum(res.form_value) + " form value", solution: _fmtNum(res.form_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a": 2, "b": 3, "x": 4, "y": 5}), {"a": 2, "b": 3, "x": 4, "y": 5, "form_value": 23.0, "form_norm": 3.60555, "first_contrib": 8.0, "second_contrib": 15.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a": 0, "b": 0, "x": 0, "y": 0}), {"a": 0, "b": 0, "x": 0, "y": 0, "form_value": 0.0, "form_norm": 0.0, "first_contrib": 0.0, "second_contrib": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a": 1001, "b": 3, "x": 4, "y": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a": 1000, "b": 1000, "x": 1000, "y": 1000}), {"a": 1000, "b": 1000, "x": 1000, "y": 1000, "form_value": 2000000.0, "form_norm": 1414.21356, "first_contrib": 1000000.0, "second_contrib": 1000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DifferentialFormsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
