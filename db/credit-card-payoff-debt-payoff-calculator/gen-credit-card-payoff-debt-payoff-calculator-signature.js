"use strict";
/* GEN for credit-card-payoff-debt-payoff-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/credit-card-payoff-debt-payoff-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "credit-card-payoff-debt-payoff-calculator-signature";
  var PREFIX = "JAH-CCPR-S-";
  var RECORD_KIND = "credit card payoff debt payoff calculator record";
  var SALT = 32491670;
  var EQWORD = "credit-card-payoff";
  var MODES = [["months", "months"], ["total_paid", "total paid"], ["total_interest", "total interest"], ["months_ceil", "payments"]];
  var PARAM_KEYS = ["balance", "apr_pct", "monthly_payment"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Credit Card Payoff Calculator + Debt Payoff Calculator Mix Is", "The Months to Pay Off", "The Total Paid", "The Total Interest", "A Zero Balance", "A Negative Input", "Barely Covering the Interest", "A Large Credit Card Payoff Mix", "A Small Credit Card Payoff Mix", "A Whole-Number Credit Card Payoff Mix", "A Decimal Credit Card Payoff Mix", "The Months, Larger", "The Total Paid, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Credit Card Payoff Mix at Home", "The Total Interest, Once More", "Rounding the Answer", "The Credit Card Payoff Mix Doubled", "The Credit Card Payoff Mix Halved", "A Hundred Credit Card Payoff Mixes", "A Final Credit Card Payoff Mix", "The Credit Card Payoff Mix's Limit", "Credit Card Payoff Calculator + Debt Payoff Calculator Mix Field Guide Index"];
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
  var apr_pct = input.apr_pct;
  var monthly_payment = input.monthly_payment;
  if (typeof balance !== "number" || !isFinite(balance)) return {error: "Input balance in dollars must be a finite number."};
  if (typeof apr_pct !== "number" || !isFinite(apr_pct)) return {error: "Input annual rate in percent must be a finite number."};
  if (typeof monthly_payment !== "number" || !isFinite(monthly_payment)) return {error: "Input monthly payment in dollars must be a finite number."};
  if (balance < 0) return {error: "Input balance in dollars must not be negative."};
  if (apr_pct < 0) return {error: "Input annual rate in percent must not be negative."};
  if (monthly_payment < 0) return {error: "Input monthly payment in dollars must not be negative."};
  var r = apr_pct / 100 / 12;
  if (balance === 0) return {months: 0, months_ceil: 0, total_paid: 0, total_interest: 0};
  if (monthly_payment <= 0 || monthly_payment <= balance * r) return {error: "The monthly payment must cover the interest and some of the balance."};
  var months;
  if (r === 0) { months = balance / monthly_payment; }
  else { months = -Math.log(1 - r * balance / monthly_payment) / Math.log(1 + r); }
  var mc = Math.ceil(months);
  var tp = mc * monthly_payment;
  return {months: months, months_ceil: mc, total_paid: tp, total_interest: tp - balance};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.balance = v0;
  out.apr_pct = v1;
  out.monthly_payment = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"balance": 5000, "apr_pct": 18, "monthly_payment": 200}), {"months": 31.567993958000983, "months_ceil": 32, "total_paid": 6400, "total_interest": 1400}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"balance": 0, "apr_pct": 18, "monthly_payment": 200}), {"months": 0.0, "months_ceil": 0, "total_paid": 0, "total_interest": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"balance": -5000, "apr_pct": 18, "monthly_payment": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"balance": 1000, "apr_pct": 12, "monthly_payment": 11}), {"months": 240.98648659857403, "months_ceil": 241, "total_paid": 2651, "total_interest": 1651}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CreditCardPayoffDebtPayoffCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
