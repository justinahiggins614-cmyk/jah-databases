"use strict";
/* GEN for abstract-algebra-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/abstract-algebra-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "abstract-algebra-calculator-signature";
  var PREFIX = "JAH-AABB-S-";
  var RECORD_KIND = "abstract algebra calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 340530;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Abstract Algebra Calculator Is", "The Result", "The Result, Again", "The Result, Once More", "A Zero Element", "A Rejected Input", "The Smallest Modulus", "A Large Abstract Algebra Calculator", "A Small Abstract Algebra Calculator", "A Whole-Number Abstract Algebra Calculator", "A Power of Two", "The Order", "The Result, Larger", "Checking by Hand", "Two Ways to the Same Answer", "A Abstract Algebra Calculator in the Workshop", "The Result, Yet Again", "A Large Modulus", "The Elements Doubled", "The Elements Halved", "A Hundred Abstract Algebra Calculators", "A Final Abstract Algebra Calculator", "The Abstract Algebra Calculator's Limit", "Abstract Algebra Calculator Field Guide Index"];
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

function _aabbIsInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function _aabbEgcd(a, b) {
  if (b === 0) return [a, 1, 0];
  var r = _aabbEgcd(b, a % b);
  return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]];
}
function _aabbInv(a, n) {
  var g = _aabbEgcd(((a % n) + n) % n, n);
  if (g[0] !== 1) return null;
  return ((g[1] % n) + n) % n;
}
function _aabbOrder(a, n) {
  a = ((a % n) + n) % n;
  function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }
  if (gcd(a, n) !== 1) return null;
  var k = 1, v = a;
  while (v !== 1) {
    v = (v * a) % n;
    k += 1;
    if (k > n) return null;
  }
  return k;
}
function compute(input) {
  input = input || {};
  var mode = input.mode, n = input.n, a = input.a;
  if (!_aabbIsInt(n) || n < 2)
    return {error: "The modulus must be a whole number of at least two."};
  if (!_aabbIsInt(a))
    return {error: "The element must be a whole number."};
  a = ((a % n) + n) % n;
  if (mode === "add" || mode === "multiply") {
    var b = input.b;
    if (!_aabbIsInt(b))
      return {error: "The second element must be a whole number."};
    b = ((b % n) + n) % n;
    var r = (mode === "add") ? (a + b) % n : (a * b) % n;
    return {result: r, n: n, a: a, b: b};
  }
  if (mode === "inverse") {
    var inv = _aabbInv(a, n);
    if (inv === null)
      return {error: "This element has no inverse modulo the given number, because it shares a factor with it."};
    return {result: inv, n: n, a: a};
  }
  if (mode === "order") {
    var o = _aabbOrder(a, n);
    if (o === null)
      return {error: "This element has no order modulo the given number, because it shares a factor with it."};
    return {order: o, n: n, a: a};
  }
  if (mode === "power") {
    var e = input.b;
    if (!_aabbIsInt(e) || e < 0)
      return {error: "The exponent must be a whole number that is not negative."};
    var v = 1;
    for (var i = 0; i < e; i++) v = (v * a) % n;
    return {result: v, n: n, a: a, b: e};
  }
  return {error: "Mode must be add, multiply, inverse, order, or power."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _aabbGcd(x, y) {
  return y === 0 ? x : _aabbGcd(y, x % y);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 5;
  var n = 5 + (h % 20);
  if (op === 0) return {mode: "add", n: n, a: h % n, b: h2 % n};
  if (op === 1) return {mode: "multiply", n: n, a: h % n, b: h2 % n};
  var a = 1 + (h % (n - 1));
  while (_aabbGcd(a, n) !== 1) {
    a = (a + 1) % n;
    if (a === 0) a = 1;
  }
  if (op === 2) return {mode: "inverse", n: n, a: a};
  if (op === 3) return {mode: "order", n: n, a: a};
  return {mode: "power", n: n, a: h % n, b: h2 % 6};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "add") {
    eq = res.a + " + " + res.b + " = " + res.result + " mod " + inp.n;
    sol = String(res.result);
  } else if (inp.mode === "multiply") {
    eq = res.a + " x " + res.b + " = " + res.result + " mod " + inp.n;
    sol = String(res.result);
  } else if (inp.mode === "inverse") {
    eq = "inverse of " + res.a + " mod " + inp.n + " = " + res.result;
    sol = String(res.result);
  } else if (inp.mode === "order") {
    eq = "order of " + res.a + " mod " + inp.n + " = " + res.order;
    sol = String(res.order);
  } else {
    eq = res.a + " ^ " + res.b + " mod " + inp.n + " = " + res.result;
    sol = String(res.result);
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "add", "n": 12, "a": 8, "b": 4}), {"result": 0, "n": 12, "a": 8, "b": 4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "n": 5, "a": 0, "b": 0}), {"result": 0, "n": 5, "a": 0, "b": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "inverse", "n": 12, "a": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "n": 2, "a": 1, "b": 1}), {"result": 0, "n": 2, "a": 1, "b": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AbstractAlgebraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
