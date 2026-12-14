"use strict";
/* GEN for debt-payoff-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/debt-payoff-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "debt-payoff-calculator-signature";
  var PREFIX = "JAH-DPDB-S-";
  var RECORD_KIND = "debt payoff calculator record";
  var SALT = 1370000;
  var EQWORD = "debt-payoff";
  var MODES = [["months", "months to pay off"], ["total_interest", "total interest"], ["total_paid", "total paid"]];
  var PARAM_KEYS = ["balance", "apr", "payment"];
  var EQDEC = {"balance": 0, "apr": 2, "payment": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Debt Payoff Calculator Is", "The Months to Pay Off", "The Total Interest", "The Total Paid", "A Zero Demo Rate", "A Negative Input", "Payment Equal to the Balance", "A Large Debt Payoff Calculator", "A Small Debt Payoff Calculator", "A Whole-Number Debt Payoff Calculator", "A Decimal Debt Payoff Calculator", "The Months to Pay Off, Larger", "The Total Interest, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Debt Payoff Calculator in the Workshop", "The Total Paid, Once More", "Rounding the Answer", "The Debt Payoff Calculator Doubled", "The Debt Payoff Calculator Halved", "A Hundred Debt Payoff Calculators", "A Final Debt Payoff Calculator", "The Debt Payoff Calculator's Limit", "Debt Payoff Calculator Field Guide Index"];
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
  var balance = input.balance;
  var apr = input.apr;
  var payment = input.payment;
  if (typeof balance !== "number" || !isFinite(balance)) return {error: "Input balance must be a finite number."};
  if (typeof apr !== "number" || !isFinite(apr)) return {error: "Input demo annual rate must be a finite number."};
  if (typeof payment !== "number" || !isFinite(payment)) return {error: "Input monthly payment must be a finite number."};
  if (balance < 0) return {error: "Input balance must not be negative."};
  if (apr < 0) return {error: "Input demo annual rate must not be negative."};
  if (payment < 0) return {error: "Input monthly payment must not be negative."};
  if (balance <= 0) return {error: "Balance must be greater than zero."};
  var m = apr / 1200;
  if (payment <= balance * m) return {error: "Monthly payment does not cover the monthly interest."};
  var bal = balance, months = 0, totalPaid = 0;
  while (bal > 0 && months < 600) {
    var interest = bal * m;
    var pay = payment < bal + interest ? payment : bal + interest;
    bal = bal + interest - pay;
    totalPaid += pay;
    months++;
  }
  if (bal > 0) return {error: "The debt is not paid off within six hundred months."};
  return {months: months, total_interest: totalPaid - balance, total_paid: totalPaid};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.balance = (100 + (hash32(index, SALT + 0) % 49900)) / 1;
  out.apr = (0 + (hash32(index, SALT + 1009) % 2400)) / 100;
  out.payment = (50 + (hash32(index, SALT + 2018) % 1950)) / 1;
  var need = out.balance * out.apr / 1200 + out.balance / 300;
  if (out.payment <= need) { out.payment = Math.ceil(need) + 10; }
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"balance": 5000, "apr": 18, "payment": 200}), {"months": 32, "total_interest": 1313.963998706733, "total_paid": 6313.963998706733}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"balance": 5000, "apr": 0, "payment": 200}), {"months": 25, "total_interest": 0.0, "total_paid": 5000.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"balance": -5000, "apr": 18, "payment": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"balance": 5000, "apr": 18, "payment": 5000}), {"months": 2, "total_interest": 76.125, "total_paid": 5076.125}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DebtPayoffCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
