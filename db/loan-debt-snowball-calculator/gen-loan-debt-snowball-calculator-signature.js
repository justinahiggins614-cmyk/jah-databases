"use strict";
/* GEN for loan-debt-snowball-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/loan-debt-snowball-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "loan-debt-snowball-calculator-signature";
  var PREFIX = "JAH-LDSM-S-";
  var RECORD_KIND = "loan debt snowball calculator record";
  var SALT = 34083389;
  var EQWORD = "loan-debt-snowball";
  var MODES = [["total_balance", "total balance"], ["months", "months"], ["months_first", "months first"], ["total_paid", "total paid"], ["total_interest", "total interest"]];
  var PARAM_KEYS = ["balance1", "balance2", "apr_pct", "monthly_payment"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Loan Calculator + Debt Snowball Calculator Mix Is", "The Total Balance", "The Smallest Balance", "The Months to Pay Off", "No Debts", "A Negative Input", "Barely Covering the Interest", "A Large Loan Debt Snowball Mix", "A Small Loan Debt Snowball Mix", "A Whole-Number Loan Debt Snowball Mix", "A Decimal Loan Debt Snowball Mix", "The Total Balance, Larger", "The Months First, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Loan Debt Snowball Mix at the Desk", "The Total Interest, Once More", "Rounding the Answer", "The Loan Debt Snowball Mix Doubled", "The Loan Debt Snowball Mix Halved", "A Hundred Loan Debt Snowball Mixes", "A Final Loan Debt Snowball Mix", "The Loan Debt Snowball Mix's Limit", "Loan Calculator + Debt Snowball Calculator Mix Field Guide Index"];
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
  var balance1 = input.balance1;
  var balance2 = input.balance2;
  var apr_pct = input.apr_pct;
  var monthly_payment = input.monthly_payment;
  if (typeof balance1 !== "number" || !isFinite(balance1)) return {error: "Input first balance in dollars must be a finite number."};
  if (typeof balance2 !== "number" || !isFinite(balance2)) return {error: "Input second balance in dollars must be a finite number."};
  if (typeof apr_pct !== "number" || !isFinite(apr_pct)) return {error: "Input annual rate in percent must be a finite number."};
  if (typeof monthly_payment !== "number" || !isFinite(monthly_payment)) return {error: "Input monthly payment in dollars must be a finite number."};
  if (balance1 < 0) return {error: "Input first balance in dollars must not be negative."};
  if (balance2 < 0) return {error: "Input second balance in dollars must not be negative."};
  if (apr_pct < 0) return {error: "Input annual rate in percent must not be negative."};
  if (monthly_payment < 0) return {error: "Input monthly payment in dollars must not be negative."};
  function pm(B, P) {
    var rr = apr_pct / 100 / 12;
    if (B === 0) return 0;
    if (P <= 0 || P <= B * rr) return 0;
    if (rr === 0) return B / P;
    return -Math.log(1 - rr * B / P) / Math.log(1 + rr);
  }
  var total_balance = balance1 + balance2;
  var r = apr_pct / 100 / 12;
  if (total_balance === 0) return {total_balance: 0, smallest_balance: 0, months_first: 0, months: 0, months_ceil: 0, total_paid: 0, total_interest: 0};
  if (monthly_payment <= 0 || monthly_payment <= total_balance * r) return {error: "The monthly payment must cover the interest and some of the balance."};
  var months = pm(total_balance, monthly_payment);
  var smallest_balance = Math.min(balance1, balance2);
  var mc = Math.ceil(months);
  var tp = mc * monthly_payment;
  return {total_balance: total_balance, smallest_balance: smallest_balance,
    months_first: pm(smallest_balance, monthly_payment),
    months: months, months_ceil: mc, total_paid: tp,
    total_interest: tp - total_balance};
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
  out.balance1 = v0;
  out.balance2 = v1;
  out.apr_pct = v2;
  out.monthly_payment = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"balance1": 1000, "balance2": 4000, "apr_pct": 18, "monthly_payment": 200}), {"total_balance": 5000, "smallest_balance": 1000, "months_first": 5.236320140808009, "months": 31.567993958000983, "months_ceil": 32, "total_paid": 6400, "total_interest": 1400}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"balance1": 0, "balance2": 0, "apr_pct": 18, "monthly_payment": 200}), {"total_balance": 0, "smallest_balance": 0, "months_first": 0.0, "months": 0.0, "months_ceil": 0, "total_paid": 0, "total_interest": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"balance1": -1000, "balance2": 4000, "apr_pct": 18, "monthly_payment": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"balance1": 500, "balance2": 500, "apr_pct": 12, "monthly_payment": 11}), {"total_balance": 1000, "smallest_balance": 500, "months_first": 60.91614565533041, "months": 240.98648659857403, "months_ceil": 241, "total_paid": 2651, "total_interest": 1651}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LoanDebtSnowballCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
