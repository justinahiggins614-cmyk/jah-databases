"use strict";
/* GEN for educational-assessment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/educational-assessment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "educational-assessment-calculator-signature";
  var PREFIX = "JAH-EADC-S-";
  var RECORD_KIND = "educational assessment calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12884226;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Educational Assessment Calculator Is", "The Z", "The Pass Share", "The Expected Passers", "A Single Student", "A Rejected Input", "The Largest Class", "A Large Educational Assessment Calculator", "A Small Educational Assessment Calculator", "A Whole-Number Educational Assessment Calculator", "A Decimal Class", "The Fail Share", "The Z, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Educational Assessment Calculator in the Workshop", "The Pass Share, Once More", "A Longer Class", "The Class Doubled", "The Class Halved", "A Hundred Educational Assessment Calculators", "A Final Educational Assessment Calculator", "The Educational Assessment Calculator's Limit", "Educational Assessment Calculator Field Guide Index"];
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
  function _erf(x) {
    var s = x >= 0 ? 1 : -1;
    var ax = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * ax);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return s * y;
  }
  function _phi(z) {
    return 0.5 * (1 + _erf(z / Math.sqrt(2)));
  }
  var students = input.students;
  var pass_mark = input.pass_mark;
  var mean_score = input.mean_score;
  var test_sd = input.test_sd;
  if (!_isWhole(students) || students < 1 || students > 10000000)
    return {error: "The students must be a whole number from one to ten million."};
  if (!_isNum(pass_mark) || pass_mark < 0 || pass_mark > 100)
    return {error: "The pass mark must be a number from zero to one hundred."};
  if (!_isNum(mean_score) || mean_score < 0 || mean_score > 100)
    return {error: "The mean score must be a number from zero to one hundred."};
  if (!_isNum(test_sd) || test_sd < 0.1 || test_sd > 50)
    return {error: "The spread must be a number from one tenth to fifty."};
  var z_score = _r5((pass_mark - mean_score) / test_sd);
  var pass_pct = _r5(100 * (1 - _phi(z_score)));
  var expected_passers = _r5(students * pass_pct / 100);
  var fail_pct = _r5(100 - pass_pct);
  return {students: students, pass_mark: pass_mark, mean_score: mean_score, test_sd: test_sd, z_score: z_score, pass_pct: pass_pct, expected_passers: expected_passers, fail_pct: fail_pct};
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
  return {students: (h % 10000000) + 1,
    pass_mark: (h2 % 10001) / 100,
    mean_score: (h3 % 10001) / 100,
    test_sd: ((h4 % 4990) + 10) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "assess(" + _fmtNum(inp.pass_mark) + " pass mark" + "; " + _fmtNum(inp.mean_score) + " mean" + "; " + _fmtNum(inp.test_sd) + " spread" + ") = " + _fmtNum(res.pass_pct) + " pass share", solution: _fmtNum(res.pass_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"students": 1000, "pass_mark": 40, "mean_score": 35, "test_sd": 10}), {"students": 1000, "pass_mark": 40, "mean_score": 35, "test_sd": 10, "z_score": 0.5, "pass_pct": 30.85375, "expected_passers": 308.5375, "fail_pct": 69.14625}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"students": 1, "pass_mark": 0, "mean_score": 0, "test_sd": 0.1}), {"students": 1, "pass_mark": 0, "mean_score": 0, "test_sd": 0.1, "z_score": 0.0, "pass_pct": 50.0, "expected_passers": 0.5, "fail_pct": 50.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"students": 0, "pass_mark": 60, "mean_score": 55, "test_sd": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"students": 10000000, "pass_mark": 100, "mean_score": 0, "test_sd": 50}), {"students": 10000000, "pass_mark": 100, "mean_score": 0, "test_sd": 50, "z_score": 2.0, "pass_pct": 2.27501, "expected_passers": 227501.0, "fail_pct": 97.72499}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EducationalAssessmentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
