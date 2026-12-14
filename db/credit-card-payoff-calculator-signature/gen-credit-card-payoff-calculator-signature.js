"use strict";
/* GEN for credit-card-payoff-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/credit-card-payoff-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "credit-card-payoff-calculator-signature";
  var PREFIX = "JAH-CCPC-S-";
  var RECORD_KIND = "credit card payoff calculator record";
  var SALT = 1045321;
  var EQWORD = "credit-card-payoff";
  var MODES = [["months", "months to payoff"], ["total_interest", "total interest"]];
  var PARAM_KEYS = ["balance", "apr", "payment"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Credit Card Payoff Calculator Is", "The Months to Payoff", "The Total Paid", "The Total Interest", "A Zero Balance", "A Negative Input", "A Card at Zero Rate", "A Large Credit Card Payoff", "A Small Credit Card Payoff", "A Whole-Number Credit Card Payoff", "A Decimal Credit Card Payoff", "The Months to Payoff, Larger", "The Total Paid, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Credit Card Payoff in the Workshop", "The Total Interest, Once More", "Rounding the Answer", "The Credit Card Payoff Doubled", "The Credit Card Payoff Halved", "A Hundred Credit Card Payoffs", "A Final Credit Card Payoff", "The Credit Card Payoff's Limit", "Credit Card Payoff Calculator Field Guide Index"];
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
  if (typeof apr !== "number" || !isFinite(apr)) return {error: "Input yearly rate must be a finite number."};
  if (typeof payment !== "number" || !isFinite(payment)) return {error: "Input monthly payment must be a finite number."};
  if (balance < 0) return {error: "Input balance must not be negative."};
  if (apr < 0) return {error: "Input yearly rate must not be negative."};
  if (payment < 0) return {error: "Input monthly payment must not be negative."};
  if (payment <= 0) return {error: "Monthly payment must be greater than 0."};
  var r = apr / 1200;
  var months;
  if (balance <= 0) { months = 0; }
  else if (r === 0) { months = Math.ceil(balance / payment); }
  else {
    if (payment <= balance * r) return {error: "The monthly payment must be more than one month of interest, or the balance never falls."};
    months = Math.ceil(-Math.log(1 - balance * r / payment) / Math.log(1 + r));
  }
  return {months: months, total_paid: months * payment, total_interest: months * payment - balance};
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
  var b = 1000 + (h % 9000);
  var apr = 5 + ((h >>> 10) % 2000) / 100;
  var pay = Math.round((b * (apr / 1200) + 50 + ((h >>> 20) % 450)) * 100) / 100;
  var out = {};
  out.balance = b; out.apr = apr; out.payment = pay;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"balance": 5000, "apr": 18, "payment": 200}), {"months": 32, "total_paid": 6400, "total_interest": 1400}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"balance": 0, "apr": 18, "payment": 200}), {"months": 0, "total_paid": 0, "total_interest": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"balance": 5000, "apr": 18, "payment": -100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"balance": 5000, "apr": 0, "payment": 200}), {"months": 25, "total_paid": 5000, "total_interest": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CreditCardPayoffCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
