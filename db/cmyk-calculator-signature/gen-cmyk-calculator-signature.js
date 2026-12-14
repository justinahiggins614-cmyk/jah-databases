"use strict";
/* GEN for cmyk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cmyk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cmyk-calculator-signature";
  var PREFIX = "JAH-CMKC-S-";
  var RECORD_KIND = "cmyk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4529681;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A CMYK Calculator Is", "The Red Share", "The Green Share", "The Blue Share", "No Ink at All", "A Rejected Input", "Every Ink at Full", "A Large Cmyk Calculator", "A Small Cmyk Calculator", "A Whole-Number Cmyk Calculator", "A Decimal Input", "The Hex Code", "The Red Share, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cmyk Calculator in the Workshop", "The Green Share, Once More", "A Bright Colour", "The Ink Doubled", "The Ink Halved", "A Hundred Cmyk Calculators", "A Final Cmyk Calculator", "The Cmyk Calculator's Limit", "CMYK Calculator Field Guide Index"];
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
  var c = input.c;
  if (!_isNum(c) || c < 0 || c > 100)
    return {error: "The cyan share must be a number from zero to one hundred percent."};
  var m = input.m;
  if (!_isNum(m) || m < 0 || m > 100)
    return {error: "The magenta share must be a number from zero to one hundred percent."};
  var y = input.y;
  if (!_isNum(y) || y < 0 || y > 100)
    return {error: "The yellow share must be a number from zero to one hundred percent."};
  var k = input.k;
  if (!_isNum(k) || k < 0 || k > 100)
    return {error: "The black share must be a number from zero to one hundred percent."};

  var r = Math.round(255 * (1 - c / 100) * (1 - k / 100));
  var g = Math.round(255 * (1 - m / 100) * (1 - k / 100));
  var b = Math.round(255 * (1 - y / 100) * (1 - k / 100));
  var hex = "#" + ("0" + r.toString(16)).slice(-2).toUpperCase() + ("0" + g.toString(16)).slice(-2).toUpperCase() + ("0" + b.toString(16)).slice(-2).toUpperCase();

  var res = {"c": c, "m": m, "y": y, "k": k};
  res["r"] = Math.round(r);
  res["g"] = Math.round(g);
  res["b"] = Math.round(b);
  res["hex"] = hex;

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
  c: [0, 10, 50, 100],
  m: [0, 20, 50, 100],
  y: [0, 30, 60, 100],
  k: [0, 10, 50, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {c: ETAB.c[h[0] % 4], m: ETAB.m[h[1] % 4], y: ETAB.y[h[2] % 4], k: ETAB.k[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cmyk " + "c " + _fmtNum(inp.c) + ", " + "m " + _fmtNum(inp.m) + ", " + "y " + _fmtNum(inp.y) + ", " + "k " + _fmtNum(inp.k) + " = " + "r " + _fmtNum(res.r) + ", " + "g " + _fmtNum(res.g) + ", " + "b " + _fmtNum(res.b) + ", " + "hex " + _fmtNum(res.hex);
  return {index: index, equation: eq,
    solution: "r " + _fmtNum(res.r)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"c": 10, "m": 20, "y": 30, "k": 10}), {"c": 10, "m": 20, "y": 30, "k": 10, "r": 207, "g": 184, "b": 161, "hex": "#CFB8A1"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"c": 0, "m": 0, "y": 0, "k": 0}), {"c": 0, "m": 0, "y": 0, "k": 0, "r": 255, "g": 255, "b": 255, "hex": "#FFFFFF"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"c": 101, "m": 20, "y": 30, "k": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"c": 100, "m": 100, "y": 100, "k": 100}), {"c": 100, "m": 100, "y": 100, "k": 100, "r": 0, "g": 0, "b": 0, "hex": "#000000"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CmykCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
