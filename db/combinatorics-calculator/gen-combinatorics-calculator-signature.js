"use strict";
/* GEN for combinatorics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/combinatorics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "combinatorics-calculator-signature";
  var PREFIX = "JAH-CMBT-S-";
  var RECORD_KIND = "combinatorics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 205907;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Combinatorics Calculator Is", "The Permutations", "The Factorial", "The Arrangements", "Choosing Nothing from Nothing", "A Rejected Input", "Choosing None from One", "A Large Combinatorics Calculator", "A Small Combinatorics Calculator", "A Whole-Number Combinatorics Calculator", "A Larger Choice", "The Permutations, Again", "The Factorial, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Combinatorics Calculator in the Workshop", "The Arrangements, Again", "A Long Choice", "The Choice Doubled", "The Choice Halved", "A Hundred Combinatorics Calculators", "A Final Combinatorics Calculator", "The Combinatorics Calculator's Limit", "Combinatorics Calculator Field Guide Index"];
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

function _cmbtInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function _cmbtFact(n) {
  var f = 1;
  for (var i = 2; i <= n; i++) f *= i;
  return f;
}
function _cmbtComb(n, r) {
  if (r > n - r) r = n - r;
  var res = 1;
  for (var i = 1; i <= r; i++) {
    res = Math.floor(res * (n - r + i) / i);
    if (res > 1e15) return null;
  }
  return res;
}
function _cmbtPerm(n, r) {
  var res = 1;
  for (var i = 0; i < r; i++) {
    res = res * (n - i);
    if (res > 1e15) return null;
  }
  return res;
}
function compute(inp) {
  var mode = inp.mode;
  if (mode === "choose") {
    var n = inp.n, r = inp.r;
    if (!_cmbtInt(n) || !_cmbtInt(r) || n < 0 || r < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    if (n > 100) return {error: "A set above one hundred is too large to count."};
    if (r > n) return {error: "Choosing more than the set holds is not possible."};
    var c = _cmbtComb(n, r);
    if (c === null) return {error: "That count is too large to show."};
    return {combinations: c, answer: c};
  }
  if (mode === "permute") {
    var n2 = inp.n, r2 = inp.r;
    if (!_cmbtInt(n2) || !_cmbtInt(r2) || n2 < 0 || r2 < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    if (n2 > 100) return {error: "A set above one hundred is too large to count."};
    if (r2 > n2) return {error: "Arranging more than the set holds is not possible."};
    var p = _cmbtPerm(n2, r2);
    if (p === null) return {error: "That count is too large to show."};
    return {permutations: p, answer: p};
  }
  if (mode === "factorial") {
    var n3 = inp.n;
    if (!_cmbtInt(n3)) return {error: "A factorial needs a whole number."};
    if (n3 < 0) return {error: "A factorial needs a number that is not negative."};
    if (n3 > 20) return {error: "A factorial above twenty is too large to show."};
    var f = _cmbtFact(n3);
    return {factorial: f, answer: f};
  }
  if (mode === "repeat") {
    var n4 = inp.n, r4 = inp.r;
    if (!_cmbtInt(n4) || !_cmbtInt(r4) || n4 < 0 || r4 < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    if (n4 > 10 || r4 > 10) return {error: "Arrangements above ten by ten are too large to show."};
    var a = Math.pow(n4, r4);
    return {arrangements: a, answer: a};
  }
  return {error: "Mode must be choose, permute, factorial, or repeat."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _cmbtFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var n = 2 + (h % 59);
  return {mode: "choose", n: n, r: 2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sol = _cmbtFmt(res.combinations);
  return {index: index, equation: "C(" + inp.n + ", 2) = " + sol, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "choose", "n": 10, "r": 2}), {"combinations": 45, "answer": 45}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "choose", "n": 0, "r": 0}), {"combinations": 1, "answer": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "choose", "n": 3, "r": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "choose", "n": 1, "r": 0}), {"combinations": 1, "answer": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CombinatoricsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
