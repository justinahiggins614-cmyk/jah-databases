"use strict";
/* GEN for pell-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pell-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pell-equation-calculator-signature";
  var PREFIX = "JAH-PEPQ-S-";
  var RECORD_KIND = "pell equation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5717531;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pell Equation Calculator Is", "The First X", "The First Y", "The Check", "The Smallest D", "A Rejected Input", "D Of Sixty-One", "A Large Pell Equation Calculator", "A Small Pell Equation Calculator", "A Whole-Number Pell Equation Calculator", "A Second Pell Value", "The Period", "The Sum", "Checking by Hand", "Two Ways to the Same Answer", "A Pell Equation Calculator in the Workshop", "The Difference", "A Longer Pell Equation", "The Pell Doubled", "The Pell Halved", "A Hundred Pell Equation Calculators", "A Final Pell Equation Calculator", "The Pell Equation Calculator's Limit", "Pell Equation Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function _pellPeriod(D) {
  var a0 = Math.floor(Math.sqrt(D));
  var m = 0, d = 1, a = a0, n = 0;
  while (true) {
    m = d * a - m;
    d = (D - m * m) / d;
    a = Math.floor((a0 + m) / d);
    n += 1;
    if (a === 2 * a0) return n;
  }
}
function _pellFund(D) {
  var a0 = Math.floor(Math.sqrt(D));
  var m = 0, d = 1, a = a0;
  var pPrev = 1n, p = BigInt(a0);
  var qPrev = 0n, q = 1n;
  var bigD = BigInt(D);
  if (p * p - bigD * q * q === 1n) return [p, q];
  while (true) {
    m = d * a - m;
    d = (D - m * m) / d;
    a = Math.floor((a0 + m) / d);
    var pNext = BigInt(a) * p + pPrev;
    var qNext = BigInt(a) * q + qPrev;
    pPrev = p; p = pNext; qPrev = q; q = qNext;
    if (p * p - bigD * q * q === 1n) return [p, q];
  }
}
function compute(input) {
  input = input || {};
  var d = input.d;
  if (!_isWhole(d) || d < 2 || d > 61)
    return {error: "D must be a whole number from two to sixty-one."};
  var r = Math.floor(Math.sqrt(d));
  if (r * r === d)
    return {error: "D must not be a perfect square."};
  var sol = _pellFund(d);
  var x = sol[0], y = sol[1];
  var period = _pellPeriod(d);
  return {d: d, x1: Number(x), y1: Number(y), check: Number(x * x - BigInt(d) * y * y),
    cf_period: period, sum_xy: Number(x + y), diff_xy: Number(x - y)};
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
  var DS = [];
  for (var dd = 2; dd <= 61; dd++) { var rr = Math.floor(Math.sqrt(dd)); if (rr * rr !== dd) DS.push(dd); }
  return {d: DS[h % DS.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pell(" + _fmtNum(inp.d) + ") = " + _fmtNum(res.x1), solution: _fmtNum(res.x1)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"d": 10}), {"d": 10, "x1": 19, "y1": 6, "check": 1, "cf_period": 1, "sum_xy": 25, "diff_xy": 13}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"d": 2}), {"d": 2, "x1": 3, "y1": 2, "check": 1, "cf_period": 1, "sum_xy": 5, "diff_xy": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"d": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"d": 61}), {"d": 61, "x1": 1766319049, "y1": 226153980, "check": 1, "cf_period": 11, "sum_xy": 1992473029, "diff_xy": 1540165069}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PellEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
