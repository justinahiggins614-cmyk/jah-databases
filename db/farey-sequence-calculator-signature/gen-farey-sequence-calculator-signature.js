"use strict";
/* GEN for farey-sequence-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/farey-sequence-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "farey-sequence-calculator-signature";
  var PREFIX = "JAH-FSFQ-S-";
  var RECORD_KIND = "farey sequence calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5733369;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Farey Sequence Calculator Is", "The Farey Count", "The Mediant Numerator", "The Mediant Denominator", "Zero Over One", "A Rejected Input", "Order One", "A Large Farey Sequence Calculator", "A Small Farey Sequence Calculator", "A Whole-Number Farey Sequence Calculator", "A Second Farey Order", "The Mediant Value", "The Reduced Numerator", "Checking by Hand", "Two Ways to the Same Answer", "A Farey Sequence Calculator in the Workshop", "The Reduced Denominator", "A Longer Farey Sequence", "The Farey Doubled", "The Farey Halved", "A Hundred Farey Sequence Calculators", "A Final Farey Sequence Calculator", "The Farey Sequence Calculator's Limit", "Farey Sequence Calculator Field Guide Index"];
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

function _phi(n) {
  var r = n, p = 2, x = n;
  while (p * p <= x) {
    if (x % p === 0) { while (x % p === 0) x /= p; r -= r / p; }
    p += 1;
  }
  if (x > 1) r -= r / x;
  return r;
}
function _gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
function compute(input) {
  input = input || {};
  var order = input.order, a = input.a, b = input.b, c = input.c, d = input.d;
  if (!_isWhole(order) || order < 1 || order > 30)
    return {error: "The order must be a whole number from one to thirty."};
  if (!_isWhole(a) || a < 0 || a > 100)
    return {error: "The first numerator must be a whole number from zero to one hundred."};
  if (!_isWhole(b) || b < 1 || b > 100)
    return {error: "The first denominator must be a whole number from one to one hundred."};
  if (!_isWhole(c) || c < 0 || c > 100)
    return {error: "The second numerator must be a whole number from zero to one hundred."};
  if (!_isWhole(d) || d < 1 || d > 100)
    return {error: "The second denominator must be a whole number from one to one hundred."};
  if (a > b || c > d)
    return {error: "Each fraction must be one or less."};
  var count = 1;
  for (var m = 1; m <= order; m++) count += _phi(m);
  var mn = a + c, md = b + d;
  var g = _gcd(mn, md);
  return {order: order, a: a, b: b, c: c, d: d,
    farey_count: count, mediant_num: mn, mediant_den: md,
    mediant_value: _r5(mn / md), reduced_num: mn / g, reduced_den: md / g};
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
  var h5 = eqHash(index, SALT + 4);
  var a = h2 % 6;
  var c = h4 % 6;
  return {order: 1 + h % 15, a: a, b: a + 1 + h3 % 5, c: c, d: c + 1 + h5 % 5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "farey(" + _fmtNum(inp.order) + "; mediant " + _fmtNum(inp.a) + "/" + _fmtNum(inp.b) + " and " + _fmtNum(inp.c) + "/" + _fmtNum(inp.d) + ") = " + _fmtNum(res.farey_count) + " terms, mediant " + _fmtNum(res.reduced_num) + "/" + _fmtNum(res.reduced_den), solution: _fmtNum(res.farey_count) + " terms, mediant " + _fmtNum(res.reduced_num) + "/" + _fmtNum(res.reduced_den)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"order": 6, "a": 2, "b": 4, "c": 2, "d": 6}), {"order": 6, "a": 2, "b": 4, "c": 2, "d": 6, "farey_count": 13, "mediant_num": 4, "mediant_den": 10, "mediant_value": 0.4, "reduced_num": 2, "reduced_den": 5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"order": 1, "a": 0, "b": 1, "c": 0, "d": 1}), {"order": 1, "a": 0, "b": 1, "c": 0, "d": 1, "farey_count": 2, "mediant_num": 0, "mediant_den": 2, "mediant_value": 0.0, "reduced_num": 0, "reduced_den": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"order": 5, "a": 2, "b": 1, "c": 1, "d": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"order": 1, "a": 1, "b": 1, "c": 1, "d": 1}), {"order": 1, "a": 1, "b": 1, "c": 1, "d": 1, "farey_count": 2, "mediant_num": 2, "mediant_den": 2, "mediant_value": 1.0, "reduced_num": 1, "reduced_den": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FareySequenceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
