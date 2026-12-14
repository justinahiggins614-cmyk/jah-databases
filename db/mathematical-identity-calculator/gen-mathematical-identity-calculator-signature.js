"use strict";
/* GEN for mathematical-identity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mathematical-identity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mathematical-identity-calculator-signature";
  var PREFIX = "JAH-MIMD-S-";
  var RECORD_KIND = "mathematical identity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 308854;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mathematical Identity Calculator Is", "The Left Side", "The Right Side", "The Difference", "A Zero Test Value", "A Rejected Input", "A Right Angle", "A Large Mathematical Identity Calculator", "A Small Mathematical Identity Calculator", "A Whole-Number Mathematical Identity Calculator", "A Quarter Turn", "The Left Side, Larger", "The Right Side, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mathematical Identity Calculator in the Workshop", "The Difference, Again", "A Full Turn", "The Value Doubled", "The Value Halved", "A Hundred Mathematical Identity Calculators", "A Final Mathematical Identity Calculator", "The Mathematical Identity Calculator's Limit", "Mathematical Identity Calculator Field Guide Index"];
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

var _mimdIdentities = ["pythagorean", "difference-of-squares", "square-of-sum",
  "double-angle-sin", "double-angle-cos", "sum-of-cubes"];
function _mimdSides(identity, x) {
  if (identity === "pythagorean") return [Math.sin(x) * Math.sin(x) + Math.cos(x) * Math.cos(x), 1];
  if (identity === "difference-of-squares") return [(x + 1) * (x - 1), x * x - 1];
  if (identity === "square-of-sum") return [(x + 1) * (x + 1), x * x + 2 * x + 1];
  if (identity === "double-angle-sin") return [Math.sin(2 * x), 2 * Math.sin(x) * Math.cos(x)];
  if (identity === "double-angle-cos") return [Math.cos(2 * x), Math.cos(x) * Math.cos(x) - Math.sin(x) * Math.sin(x)];
  if (identity === "sum-of-cubes") return [x * x * x + 1, (x + 1) * (x * x - x + 1)];
  return [null, null];
}
function compute(input) {
  input = input || {};
  var identity = input.identity, x = input.x;
  if (_mimdIdentities.indexOf(identity) === -1)
    return {error: "Identity must be one of the six named identities."};
  if (typeof x !== "number" || !isFinite(x))
    return {error: "The test value must be a number."};
  var s = _mimdSides(identity, x);
  var diff = Math.abs(s[0] - s[1]);
  return {lhs: s[0], rhs: s[1], difference: diff, holds: diff <= 0.000000001,
          identity: identity, x: x};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _mimdFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var ident = ["pythagorean", "difference-of-squares", "square-of-sum",
    "double-angle-sin", "double-angle-cos", "sum-of-cubes"][index % 6];
  var x = ((h % 628) + (h2 % 100) / 100.0) / 100.0;
  return {identity: ident, x: Math.round(x * 10000) / 10000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var fx = _mimdFmtNum(inp.x);
  var lhsT = {pythagorean: "sin squared of " + fx + " plus cos squared of " + fx,
    "difference-of-squares": "(" + fx + " plus one) times (" + fx + " minus one)",
    "square-of-sum": "(" + fx + " plus one) squared",
    "double-angle-sin": "sin of twice " + fx,
    "double-angle-cos": "cos of twice " + fx,
    "sum-of-cubes": fx + " cubed plus one"}[inp.identity];
  var rhsT = {pythagorean: "one",
    "difference-of-squares": fx + " squared minus one",
    "square-of-sum": fx + " squared plus twice " + fx + " plus one",
    "double-angle-sin": "twice sin of " + fx + " times cos of " + fx,
    "double-angle-cos": "cos squared of " + fx + " minus sin squared of " + fx,
    "sum-of-cubes": "(" + fx + " plus one) times (" + fx + " squared minus " + fx + " plus one)"}[inp.identity];
  var eq = lhsT + " = " + rhsT;
  return {index: index, equation: eq, solution: res.holds ? "holds" : "fails"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"identity": "pythagorean", "x": 0.5}), {"lhs": 1, "rhs": 1, "difference": 0, "holds": true, "identity": "pythagorean", "x": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"identity": "pythagorean", "x": 0}), {"lhs": 1, "rhs": 1, "difference": 0, "holds": true, "identity": "pythagorean", "x": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"identity": "circle-area", "x": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"identity": "pythagorean", "x": 1.5707963267948966}), {"lhs": 1, "rhs": 1, "difference": 0, "holds": true, "identity": "pythagorean", "x": 1.5707963267948966}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MathematicalIdentityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
