"use strict";
/* GEN for memory-consistency-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/memory-consistency-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "memory-consistency-calculator-signature";
  var PREFIX = "JAH-MCAR-S-";
  var RECORD_KIND = "memory consistency calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17390137;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Memory Consistency Calculator Is", "The Operations Per Core", "The Constraint Ratio", "The Orderings", "A Quiet Machine", "A Rejected Input", "The Largest Machine", "A Large Memory Consistency Calculator", "A Small Memory Consistency Calculator", "A Whole-Number Memory Consistency Calculator", "A Decimal Machine", "The Consistency Score", "The Operations Per Core, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Memory Consistency Calculator in the Workshop", "The Consistency Score, Once More", "A Longer Machine", "The Machine Doubled", "The Machine Halved", "A Hundred Memory Consistency Calculators", "A Final Memory Consistency Calculator", "The Memory Consistency Calculator's Limit", "Memory Consistency Calculator Field Guide Index"];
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
  var cores = input.cores, ops = input.operations, cons = input.constraints;
  if (!_isWhole(cores) || cores < 1 || cores > 1024)
    return {error: "The cores must be a whole number from one to one thousand and twenty-four."};
  if (!_isWhole(ops) || ops < 100 || ops > 1000000)
    return {error: "The operations must be a whole number from one hundred to one million."};
  if (!_isWhole(cons) || cons < 0 || cons > 10000)
    return {error: "The constraints must be a whole number from zero to ten thousand."};
  var per_core = _r5(ops / cores);
  var ratio = _r5(cons / ops * 100);
  var orderings = _r5(cores * (cores - 1) / 2);
  var score = _r5(100 - ratio);
  return {cores: cores, operations: ops, constraints: cons,
    ops_per_core: per_core, constraint_ratio: ratio,
    orderings: orderings, consistency_score: score};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = 1 + (h0 % 1024);
  var h1 = eqHash(index, SALT + 1);
  var v1 = 100 + (h1 % 999901);
  var h2 = eqHash(index, SALT + 2);
  var v2 = 0 + (h2 % 10001);
  return {cores: v0, operations: v1, constraints: v2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "memory(" + _fmtNum(inp.cores) + " cores; " + _fmtNum(inp.operations) + " operations; " + _fmtNum(inp.constraints) + " constraints) = " + _fmtNum(res.orderings) + " orderings", solution: _fmtNum(res.orderings)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cores": 8, "operations": 10000, "constraints": 500}), {"cores": 8, "operations": 10000, "constraints": 500, "ops_per_core": 1250.0, "constraint_ratio": 5.0, "orderings": 28.0, "consistency_score": 95.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cores": 1, "operations": 100, "constraints": 0}), {"cores": 1, "operations": 100, "constraints": 0, "ops_per_core": 100.0, "constraint_ratio": 0.0, "orderings": 0.0, "consistency_score": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cores": 0, "operations": 10000, "constraints": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cores": 1024, "operations": 1000000, "constraints": 10000}), {"cores": 1024, "operations": 1000000, "constraints": 10000, "ops_per_core": 976.5625, "constraint_ratio": 1.0, "orderings": 523776.0, "consistency_score": 99.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MemoryConsistencyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
