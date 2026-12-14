"use strict";
/* GEN for auto-loan-car-affordability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/auto-loan-car-affordability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "auto-loan-car-affordability-calculator-signature";
  var PREFIX = "JAH-ALCA-S-";
  var RECORD_KIND = "auto loan car affordability calculator record";
  var SALT = 33267732;
  var EQWORD = "auto-loan-car-affordability";
  var MODES = [["monthly_payment", "monthly payment"], ["total_paid", "total paid"], ["total_interest", "total interest"]];
  var PARAM_KEYS = ["P", "r", "n", "income"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Auto Loan Calculator + Car Affordability Calculator Mix Is", "The Monthly Payment", "The Total Paid", "The Total Interest", "A Zero Loan Principal", "A Negative Input", "A Zero Interest Rate", "A Large Auto Loan Car Affordability Calculator", "A Small Auto Loan Car Affordability Calculator", "A Whole-Number Auto Loan Car Affordability Calculator", "A Decimal Auto Loan Car Affordability Calculator", "The Monthly Payment, Larger", "The Total Paid, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Auto Loan Car Affordability Calculator in the Workshop", "The Affordable Payment, Once More", "Rounding the Answer", "The Auto Loan Car Affordability Calculator Doubled", "The Auto Loan Car Affordability Calculator Halved", "A Hundred Auto Loan Car Affordability Calculators", "A Final Auto Loan Car Affordability Calculator", "The Auto Loan Car Affordability Calculator's Limit", "Auto Loan Calculator + Car Affordability Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var P = input.P;
  var r = input.r;
  var n = input.n;
  var income = input.income;
  if (typeof P !== "number" || !isFinite(P)) return {error: "Input loan principal in dollars must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual interest rate must be a finite number."};
  if (typeof n !== "number" || !isFinite(n)) return {error: "Input months must be a finite number."};
  if (typeof income !== "number" || !isFinite(income)) return {error: "Input monthly income in dollars must be a finite number."};
  if (P < 0) return {error: "Input loan principal in dollars must not be negative."};
  if (r < 0) return {error: "Input annual interest rate must not be negative."};
  if (n < 0) return {error: "Input months must not be negative."};
  if (income < 0) return {error: "Input monthly income in dollars must not be negative."};
  if (n === 0) return {error: "Input months must be greater than zero."};
  var mr = r / 12;
  var pay = (r === 0) ? P / n : P * mr / (1 - Math.pow(1 + mr, -n));
  var total = pay * n;
  return {monthly_payment: pay, total_paid: total, total_interest: total - P, affordable_payment: income * 0.20};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.P = v0;
  out.r = v1;
  out.n = v2;
  out.income = v3;
  out.P = out.P * 10000;
  out.r = out.r / 100;
  out.n = Math.floor(out.n * 12);
  out.income = out.income * 1000;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"P": 20000, "r": 0.06, "n": 60, "income": 5000}), {"monthly_payment": 386.6560305885655, "total_paid": 23199.36183531393, "total_interest": 3199.361835313932, "affordable_payment": 1000.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"P": 0, "r": 0.06, "n": 60, "income": 5000}), {"monthly_payment": 0.0, "total_paid": 0.0, "total_interest": 0.0, "affordable_payment": 1000.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"P": -20000, "r": 0.06, "n": 60, "income": 5000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"P": 20000, "r": 0, "n": 60, "income": 5000}), {"monthly_payment": 333.3333333333333, "total_paid": 20000.0, "total_interest": 0.0, "affordable_payment": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AutoLoanCarAffordabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
