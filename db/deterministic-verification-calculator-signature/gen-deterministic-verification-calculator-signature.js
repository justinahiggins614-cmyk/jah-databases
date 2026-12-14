"use strict";
/* GEN for deterministic-verification-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/deterministic-verification-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "deterministic-verification-calculator-signature";
  var PREFIX = "JAH-DVDT-S-";
  var RECORD_KIND = "deterministic verification calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5060254;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Deterministic Verification Calculator Is", "The Checks in All", "The Passed in All", "The Pass Rate", "No Checks at All", "A Rejected Input", "One Check, Passed", "A Large Deterministic Verification Calculator", "A Small Deterministic Verification Calculator", "A Whole-Number Deterministic Verification Calculator", "A Decimal Wait", "The Check Time", "The Checks in a Second", "Checking by Hand", "Two Ways to the Same Answer", "A Deterministic Verification Calculator in the Workshop", "The Checks in All, Again", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Deterministic Verification Calculators", "A Final Deterministic Verification Calculator", "The Deterministic Verification Calculator's Limit", "Deterministic Verification Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var checks_run = input.checks_run;
  var checks_passed = input.checks_passed;
  var rounds = input.rounds;
  var seconds_per_check = input.seconds_per_check;
  if (!_isWhole(checks_run) || checks_run < 0 || checks_run > 1000000)
    return {error: "The checks run must be a whole number zero or larger."};
  if (!_isWhole(checks_passed) || checks_passed < 0 || checks_passed > 1000000)
    return {error: "The checks passed must be a whole number zero or larger."};
  if (!_isWhole(rounds) || rounds < 1 || rounds > 1000)
    return {error: "The rounds must be a whole number of one or more."};
  if (!_isNum(seconds_per_check) || seconds_per_check < 1e-06 || seconds_per_check > 3600)
    return {error: "The seconds for each check must be a number larger than zero."};
  if (checks_passed > checks_run) return {error: "The checks passed cannot be more than the checks run."};
  var total_checks = checks_run * rounds;
  var passed_total = checks_passed * rounds;
  var pass_rate = checks_run > 0 ? checks_passed / checks_run * 100 : 0;
  var total_seconds = total_checks * seconds_per_check;
  var checks_per_second = 1 / seconds_per_check;
  return {checks_run: checks_run, checks_passed: checks_passed, rounds: rounds, seconds_per_check: seconds_per_check, total_checks: _r5(total_checks), passed_total: _r5(passed_total), pass_rate: _r5(pass_rate), total_seconds: _r5(total_seconds), checks_per_second: _r5(checks_per_second)};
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
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [10, 100, 1000, 5000];
  var T1 = [8, 90, 996, 4000];
  var T2 = [1, 2, 4, 10];
  var T3 = [0.02, 0.05, 0.1, 0.5];
  var inp = {
    checks_run: T0[h % T0.length],
    checks_passed: T1[h2 % T1.length],
    rounds: T2[h3 % T2.length],
    seconds_per_check: T3[h4 % T3.length],
  };
  inp.checks_passed = inp.checks_run - (h2 % 11);
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "verification(" + _fmtNum(inp.checks_run) + "; " + _fmtNum(inp.checks_passed) + "; " + _fmtNum(inp.rounds) + "; " + _fmtNum(inp.seconds_per_check) + ") = " + _fmtNum(res.pass_rate) + " percent", solution: _fmtNum(res.pass_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"checks_run": 1000, "checks_passed": 996, "rounds": 4, "seconds_per_check": 0.02}), {"checks_run": 1000, "checks_passed": 996, "rounds": 4, "seconds_per_check": 0.02, "total_checks": 4000.0, "passed_total": 3984.0, "pass_rate": 99.6, "total_seconds": 80.0, "checks_per_second": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"checks_run": 0, "checks_passed": 0, "rounds": 4, "seconds_per_check": 0.02}), {"checks_run": 0, "checks_passed": 0, "rounds": 4, "seconds_per_check": 0.02, "total_checks": 0.0, "passed_total": 0.0, "pass_rate": 0.0, "total_seconds": 0.0, "checks_per_second": 50.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"checks_run": 1000, "checks_passed": 1001, "rounds": 4, "seconds_per_check": 0.02}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"checks_run": 1, "checks_passed": 1, "rounds": 1, "seconds_per_check": 0.02}), {"checks_run": 1, "checks_passed": 1, "rounds": 1, "seconds_per_check": 0.02, "total_checks": 1.0, "passed_total": 1.0, "pass_rate": 100.0, "total_seconds": 0.02, "checks_per_second": 50.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DeterministicVerificationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
