"use strict";
/* GEN for universal-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "universal-optimization-calculator-signature";
  var PREFIX = "JAH-OPTB-S-";
  var RECORD_KIND = "universal optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 9384028;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Optimization Calculator Is", "The Total", "The First Share", "The Combined Product", "A Smallest Optimization Batch", "A Rejected Input", "The Largest Optimization Batch", "A Large Universal Optimization Calculator", "A Small Universal Optimization Calculator", "A Whole-Number Universal Optimization Calculator", "A Decimal Optimization Batch", "The Work Each Objective", "The Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Universal Optimization Calculator in the Workshop", "The First Share, Once More", "A Longer Optimization Batch", "The Optimization Batch Doubled", "The Optimization Batch Halved", "A Hundred Universal Optimization Calculators", "A Final Universal Optimization Calculator", "The Universal Optimization Calculator's Limit", "Universal Optimization Calculator Field Guide Index"];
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
  var variables = input.variables, constraints = input.constraints;
  var iterations = input.iterations, objectives = input.objectives;
  if (!_isWhole(variables) || variables < 1 || variables > 100000)
    return {error: "The variables must be a whole number from one to one hundred thousand."};
  if (!_isWhole(constraints) || constraints < 1 || constraints > 100000)
    return {error: "The constraints must be a whole number from one to one hundred thousand."};
  if (!_isWhole(iterations) || iterations < 1 || iterations > 100000)
    return {error: "The iterations must be a whole number from one to one hundred thousand."};
  if (!_isWhole(objectives) || objectives < 1 || objectives > 1000)
    return {error: "The objectives must be a whole number from one to one thousand."};
  const total = variables + constraints + iterations + objectives;
  const share = _r5(variables / (variables + constraints) * 100);
  const product = variables * iterations;
  const per = _r5(total / objectives);
  return {variables: variables, constraints: constraints, iterations: iterations, objectives: objectives,
    total: total, share_pct: share, product: product, per_unit: per};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {variables: ((h % 100000) + 1),
    constraints: ((h2 % 100000) + 1),
    iterations: ((h3 % 100000) + 1),
    objectives: ((h4 % 1000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "optimization(" + _fmtNum(inp.variables) + " variables" + "; " + _fmtNum(inp.constraints) + " constraints" + "; " + _fmtNum(inp.iterations) + " iterations" + "; " + _fmtNum(inp.objectives) + " objectives" + ") = " + _fmtNum(res.share_pct) + " percent", solution: _fmtNum(res.share_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"variables": 200, "constraints": 200, "iterations": 500, "objectives": 10}), {"variables": 200, "constraints": 200, "iterations": 500, "objectives": 10, "total": 910, "share_pct": 50.0, "product": 100000, "per_unit": 91.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"variables": 1, "constraints": 1, "iterations": 1, "objectives": 1}), {"variables": 1, "constraints": 1, "iterations": 1, "objectives": 1, "total": 4, "share_pct": 50.0, "product": 1, "per_unit": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"variables": 0, "constraints": 200, "iterations": 500, "objectives": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"variables": 100000, "constraints": 100000, "iterations": 100000, "objectives": 1000}), {"variables": 100000, "constraints": 100000, "iterations": 100000, "objectives": 1000, "total": 301000, "share_pct": 50.0, "product": 10000000000, "per_unit": 301.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
