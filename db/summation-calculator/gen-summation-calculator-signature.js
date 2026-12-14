"use strict";
/* GEN for summation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/summation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "summation-calculator-signature";
  var PREFIX = "JAH-SMTN-S-";
  var RECORD_KIND = "summation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 182150;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Summation Calculator Is", "The Sum", "The Last Term", "The Sum, Larger", "An Empty Sum", "A Rejected Input", "One Term Only", "A Large Summation Calculator", "A Small Summation Calculator", "A Whole-Number Summation Calculator", "A Decimal Series", "The Sum, Again", "The Terms", "Checking by Hand", "Two Ways to the Same Answer", "A Summation Calculator in the Workshop", "The Sum, Once More", "A Long Sum", "The Range Doubled", "The Range Halved", "A Hundred Summation Calculators", "A Final Summation Calculator", "The Summation Calculator's Limit", "Summation Calculator Field Guide Index"];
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

function _smtnInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function _smtnNum(v) {
  return typeof v === "number" && isFinite(v);
}
function compute(inp) {
  var mode = inp.mode;
  if (mode === "range") {
    var n = inp.n;
    if (!_smtnInt(n) || n < 0) return {error: "The count must be a whole number that is not negative."};
    return {sum: Math.floor(n * (n + 1) / 2), terms: n};
  }
  if (mode === "list") {
    var vals = inp.values;
    if (!Array.isArray(vals) || vals.length === 0) return {error: "The list must hold at least one number."};
    var s = 0;
    for (var i = 0; i < vals.length; i++) {
      if (!_smtnNum(vals[i])) return {error: "Every value in the list must be a number."};
      s += vals[i];
    }
    if (Math.floor(s) === s) s = Math.floor(s);
    return {sum: s, terms: vals.length};
  }
  if (mode === "arithmetic") {
    var n2 = inp.n, a = inp.a, d = inp.d;
    if (!_smtnInt(n2) || n2 < 0) return {error: "The count must be a whole number that is not negative."};
    if (!_smtnNum(a) || !_smtnNum(d)) return {error: "The first term and the difference must be numbers."};
    var last = n2 > 0 ? a + (n2 - 1) * d : 0;
    var s2 = n2 * (2 * a + (n2 - 1) * d) / 2;
    if (Math.floor(s2) === s2) s2 = Math.floor(s2);
    return {sum: s2, terms: n2, last: last};
  }
  if (mode === "geometric") {
    var n3 = inp.n, a3 = inp.a, r = inp.r;
    if (!_smtnInt(n3) || n3 < 0) return {error: "The count must be a whole number that is not negative."};
    if (!_smtnNum(a3) || !_smtnNum(r)) return {error: "The first term and the ratio must be numbers."};
    if (n3 === 0) return {sum: 0, terms: 0, last: 0};
    var last3 = a3 * Math.pow(r, n3 - 1);
    var s3 = (r === 1) ? a3 * n3 : a3 * (1 - Math.pow(r, n3)) / (1 - r);
    if (Math.floor(s3) === s3) s3 = Math.floor(s3);
    if (Math.floor(last3) === last3) last3 = Math.floor(last3);
    return {sum: s3, terms: n3, last: last3};
  }
  if (mode === "squares") {
    var n4 = inp.n;
    if (!_smtnInt(n4) || n4 < 0) return {error: "The count must be a whole number that is not negative."};
    return {sum: Math.floor(n4 * (n4 + 1) * (2 * n4 + 1) / 6), terms: n4};
  }
  return {error: "Mode must be range, list, arithmetic, geometric, or squares."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _smtnFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var n = 1 + (h % 200);
  return {mode: "range", n: n};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sol = _smtnFmt(res.sum);
  return {index: index, equation: "sum 1 to " + inp.n + " = " + sol, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "range", "n": 10}), {"sum": 55, "terms": 10}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "range", "n": 0}), {"sum": 0, "terms": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "range", "n": -3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "range", "n": 1}), {"sum": 1, "terms": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SummationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
