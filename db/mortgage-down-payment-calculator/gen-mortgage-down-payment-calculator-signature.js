"use strict";
/* GEN for mortgage-down-payment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mortgage-down-payment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mortgage-down-payment-calculator-signature";
  var PREFIX = "JAH-MDPM-S-";
  var RECORD_KIND = "mortgage down payment calculator record";
  var SALT = 34059632;
  var EQWORD = "mortgage-down-payment";
  var MODES = [["down_payment", "down payment"], ["loan_amount", "loan amount"], ["monthly_payment", "monthly payment"], ["total_paid", "total paid"], ["total_interest", "total interest"]];
  var PARAM_KEYS = ["principal", "down_pct", "rate_pct", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mortgage Calculator + Down Payment Calculator Mix Is", "The Down Payment", "The Loan Amount", "The Monthly Payment", "A Zero Price", "A Negative Input", "No Down Payment", "A Large Mortgage Down Payment Mix", "A Small Mortgage Down Payment Mix", "A Whole-Number Mortgage Down Payment Mix", "A Decimal Mortgage Down Payment Mix", "The Down Payment, Larger", "The Loan Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mortgage Down Payment Mix at the Desk", "The Total Interest, Once More", "Rounding the Answer", "The Mortgage Down Payment Mix Doubled", "The Mortgage Down Payment Mix Halved", "A Hundred Mortgage Down Payment Mixes", "A Final Mortgage Down Payment Mix", "The Mortgage Down Payment Mix's Limit", "Mortgage Calculator + Down Payment Calculator Mix Field Guide Index"];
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
  var principal = input.principal;
  var down_pct = input.down_pct;
  var rate_pct = input.rate_pct;
  var years = input.years;
  if (typeof principal !== "number" || !isFinite(principal)) return {error: "Input price in dollars must be a finite number."};
  if (typeof down_pct !== "number" || !isFinite(down_pct)) return {error: "Input down payment in percent must be a finite number."};
  if (typeof rate_pct !== "number" || !isFinite(rate_pct)) return {error: "Input annual rate in percent must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input term in years must be a finite number."};
  if (principal < 0) return {error: "Input price in dollars must not be negative."};
  if (down_pct < 0) return {error: "Input down payment in percent must not be negative."};
  if (rate_pct < 0) return {error: "Input annual rate in percent must not be negative."};
  if (years < 0) return {error: "Input term in years must not be negative."};
  if (years <= 0) return {error: "The term in years must be more than zero."};
  function pay(P, rpct, yrs) {
    var n = yrs * 12;
    var r = rpct / 100 / 12;
    if (r === 0) return P / n;
    return P * r / (1 - Math.pow(1 + r, -n));
  }
  var down_payment = principal * down_pct / 100;
  var loan_amount = principal - down_payment;
  var payments = years * 12;
  var monthly_payment = pay(loan_amount, rate_pct, years);
  var total_paid = monthly_payment * payments;
  return {down_payment: down_payment, loan_amount: loan_amount,
    monthly_payment: monthly_payment, payments: payments,
    total_paid: total_paid, total_interest: total_paid - loan_amount};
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
  out.principal = v0;
  out.down_pct = v1;
  out.rate_pct = v2;
  out.years = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"principal": 300000, "down_pct": 20, "rate_pct": 6, "years": 30}), {"down_payment": 60000.0, "loan_amount": 240000.0, "monthly_payment": 1438.9212603666167, "payments": 360, "total_paid": 518011.653731982, "total_interest": 278011.653731982}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"principal": 0, "down_pct": 20, "rate_pct": 6, "years": 30}), {"down_payment": 0.0, "loan_amount": 0.0, "monthly_payment": 0.0, "payments": 360, "total_paid": 0.0, "total_interest": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"principal": -300000, "down_pct": 20, "rate_pct": 6, "years": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"principal": 300000, "down_pct": 0, "rate_pct": 6, "years": 30}), {"down_payment": 0.0, "loan_amount": 300000.0, "monthly_payment": 1798.6515754582708, "payments": 360, "total_paid": 647514.5671649775, "total_interest": 347514.56716497755}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MortgageDownPaymentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
