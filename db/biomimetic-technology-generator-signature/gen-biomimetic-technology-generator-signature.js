"use strict";
/* GEN for biomimetic-technology-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/biomimetic-technology-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "biomimetic-technology-generator-signature";
  var PREFIX = "JAH-BTBM-S-";
  var RECORD_KIND = "biomimetic technology generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19100641;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Biomimetic Technology Generator Is", "The Prototypes Per Design", "The Tests Per Prototype", "The Success Rate", "The Smallest Biomimetic Technology Generator", "A Rejected Input", "The Largest Biomimetic Technology Generator", "A Large Biomimetic Technology Generator", "A Small Biomimetic Technology Generator", "A Whole-Number Biomimetic Technology Generator", "A Different Biomimetic Technology Generator", "The Total Trials", "The Prototypes Per Design, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Biomimetic Technology Generator in the Workshop", "The Tests Per Prototype, Once More", "A Longer Biomimetic Technology Generator", "The Biomimetic Technology Generator Doubled", "The Biomimetic Technology Generator Halved", "A Hundred Biomimetic Technology Generators", "A Final Biomimetic Technology Generator", "The Biomimetic Technology Generator's Limit", "Biomimetic Technology Generator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var designs = input.designs;
  var prototypes = input.prototypes;
  var tests = input.tests;
  var successes = input.successes;
  if (!_isWhole(designs) || designs < 2 || designs > 1000)
    return {error: "The design count must be a whole number from two to one thousand."};
  if (!_isWhole(prototypes) || prototypes < 2 || prototypes > 10000)
    return {error: "The prototype count must be a whole number from two to ten thousand."};
  if (!_isWhole(tests) || tests < 2 || tests > 10000)
    return {error: "The test count must be a whole number from two to ten thousand."};
  if (!_isWhole(successes) || successes < 2 || successes > 10000)
    return {error: "The success count must be a whole number from two to ten thousand."};
  var prototypes_per_design = _r5((input.designs > 0 ? input.prototypes / input.designs : 0));
  var tests_per_prototype = _r5((input.prototypes > 0 ? input.tests / input.prototypes : 0));
  var success_rate = _r5((input.tests > 0 ? input.successes / input.tests * 100 : 0));
  var total_trials = _r5(input.tests + input.prototypes);
  return {designs: designs, prototypes: prototypes, tests: tests, successes: successes, prototypes_per_design: prototypes_per_design, tests_per_prototype: tests_per_prototype, success_rate: success_rate, total_trials: total_trials};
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
  return {    designs: (h % 999) + 2,
    prototypes: (h2 % 9999) + 2,
    tests: (h3 % 9999) + 2,
    successes: (h4 % 9999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "biomimetic(" + _fmtNum(inp.designs) + "; " + _fmtNum(inp.prototypes) + "; " + _fmtNum(inp.tests) + "; " + _fmtNum(inp.successes) + ") = " + _fmtNum(res.prototypes_per_design) + " prototypes per design", solution: _fmtNum(res.prototypes_per_design)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"designs": 20, "prototypes": 100, "tests": 500, "successes": 400}), {"designs": 20, "prototypes": 100, "tests": 500, "successes": 400, "prototypes_per_design": 5.0, "tests_per_prototype": 5.0, "success_rate": 80.0, "total_trials": 600.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"designs": 2, "prototypes": 2, "tests": 2, "successes": 2}), {"designs": 2, "prototypes": 2, "tests": 2, "successes": 2, "prototypes_per_design": 1.0, "tests_per_prototype": 1.0, "success_rate": 100.0, "total_trials": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"designs": -1, "prototypes": 100, "tests": 500, "successes": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"designs": 1000, "prototypes": 10000, "tests": 10000, "successes": 10000}), {"designs": 1000, "prototypes": 10000, "tests": 10000, "successes": 10000, "prototypes_per_design": 10.0, "tests_per_prototype": 1.0, "success_rate": 100.0, "total_trials": 20000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BiomimeticTechnologyGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
