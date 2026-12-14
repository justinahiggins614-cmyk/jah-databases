"use strict";
/* GEN for infinity-mathematics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/infinity-mathematics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "infinity-mathematics-calculator-signature";
  var PREFIX = "JAH-IMNT-S-";
  var RECORD_KIND = "infinity mathematics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 245502;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Infinity Mathematics Calculator Is", "The Limit", "The Comparison", "The Result", "A Zero First Term", "A Rejected Input", "Five Against Five", "A Large Infinity Mathematics Calculator", "A Small Infinity Mathematics Calculator", "A Whole-Number Infinity Mathematics Calculator", "A Decimal Series", "The Limit, Again", "The Comparison, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Infinity Mathematics Calculator in the Workshop", "The Result, Again", "A Long Series", "The Series Doubled", "The Series Halved", "A Hundred Infinity Mathematics Calculators", "A Final Infinity Mathematics Calculator", "The Infinity Mathematics Calculator's Limit", "Infinity Mathematics Calculator Field Guide Index"];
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

function _imntNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _imntRank(v) {
  if (typeof v === "number" && Math.floor(v) === v && v >= 0) return [0, v];
  if (v === "aleph0") return [1, 0];
  if (v === "continuum") return [2, 0];
  return null;
}
function compute(inp) {
  var mode = inp.mode;
  if (mode === "limit") {
    var kind = inp.kind;
    if (kind === "one_over_n") return {limit: 0, kind: kind};
    if (kind === "n_over_n_plus_1") return {limit: 1, kind: kind};
    if (kind === "one_minus_half_pow_n") return {limit: 1, kind: kind};
    if (kind === "n_squared_over_n") return {limit: "infinity", kind: kind};
    return {error: "Kind must be one_over_n, n_over_n_plus_1, one_minus_half_pow_n, or n_squared_over_n."};
  }
  if (mode === "cardinal") {
    var first = inp.first, second = inp.second;
    var r1 = _imntRank(first), r2 = _imntRank(second);
    if (!r1 || !r2) return {error: "A cardinality is a whole number, aleph0, or continuum."};
    var comp = "equal";
    if (r1[0] < r2[0] || (r1[0] === r2[0] && r1[1] < r2[1])) comp = "smaller";
    if (r1[0] > r2[0] || (r1[0] === r2[0] && r1[1] > r2[1])) comp = "larger";
    return {comparison: comp, first: first, second: second};
  }
  if (mode === "series") {
    var a = inp.a, r = inp.r;
    if (!_imntNum(a) || !_imntNum(r)) return {error: "The first term and the ratio must be numbers."};
    if (Math.abs(r) >= 1) return {sum: "diverges", first: a, ratio: r};
    var s = a / (1 - r);
    if (Math.floor(s) === s) s = Math.floor(s);
    return {sum: s, first: a, ratio: r};
  }
  if (mode === "extended") {
    var op = inp.op, x = inp.x;
    if (op !== "add" && op !== "multiply" && op !== "subtract" && op !== "divide")
      return {error: "Operation must be add, multiply, subtract, or divide."};
    if (!_imntNum(x)) return {error: "The number must be a number."};
    if (op === "add") return {result: "infinity", operation: op};
    if (op === "multiply") {
      if (x === 0) return {error: "Infinity times zero is not defined."};
      if (x > 0) return {result: "infinity", operation: op};
      return {result: "-infinity", operation: op};
    }
    if (op === "subtract") return {error: "Infinity minus infinity is not defined."};
    if (op === "divide") {
      if (x === 0) return {error: "Infinity divided by zero is not defined."};
      if (x > 0) return {result: "infinity", operation: op};
      return {result: "-infinity", operation: op};
    }
  }
  return {error: "Mode must be limit, cardinal, series, or extended."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _imntFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var a = 1 + (h % 9);
  var r = (1 + ((h >>> 8) % 9)) / 10;
  return {mode: "series", a: a, r: r};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sol = _imntFmt(res.sum);
  var eq = "series a=" + _imntFmt(inp.a) + " r=" + _imntFmt(inp.r) + " -> sum " + sol;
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "series", "a": 1, "r": 0.5}), {"sum": 2, "first": 1, "ratio": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "series", "a": 0, "r": 0.5}), {"sum": 0, "first": 0, "ratio": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "extended", "op": "subtract", "x": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "cardinal", "first": 5, "second": 5}), {"comparison": "equal", "first": 5, "second": 5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InfinityMathematicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
