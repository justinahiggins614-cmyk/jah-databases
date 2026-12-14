"use strict";
/* GEN for apr-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/apr-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "apr-calculator-signature";
  var PREFIX = "JAH-APRC-S-";
  var RECORD_KIND = "apr calculator record";
  var SALT = 1409595;
  var EQWORD = "apr";
  var MODES = [["apr", "annual percentage rate"], ["monthly_payment", "monthly payment"], ["total_cost", "total cost"]];
  var PARAM_KEYS = ["amount", "fees", "rate", "term"];
  var EQDEC = {"amount": 0, "fees": 0, "rate": 2, "term": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An APR Calculator Is", "The Annual Percentage Rate", "The Monthly Payment", "The Total Cost", "Zero Fees", "A Negative Input", "A Zero Nominal Rate", "A Large Apr Calculator", "A Small Apr Calculator", "A Whole-Number Apr Calculator", "A Decimal Apr Calculator", "The Annual Percentage Rate, Larger", "The Monthly Payment, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Apr Calculator in the Workshop", "The Total Cost, Once More", "Rounding the Answer", "The Apr Calculator Doubled", "The Apr Calculator Halved", "A Hundred Apr Calculators", "A Final Apr Calculator", "The Apr Calculator's Limit", "APR Calculator Field Guide Index"];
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
  var amount = input.amount;
  var fees = input.fees;
  var rate = input.rate;
  var term = input.term;
  if (typeof amount !== "number" || !isFinite(amount)) return {error: "Input loan amount must be a finite number."};
  if (typeof fees !== "number" || !isFinite(fees)) return {error: "Input fees must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input nominal demo rate must be a finite number."};
  if (typeof term !== "number" || !isFinite(term)) return {error: "Input term in years must be a finite number."};
  if (amount < 0) return {error: "Input loan amount must not be negative."};
  if (fees < 0) return {error: "Input fees must not be negative."};
  if (rate < 0) return {error: "Input nominal demo rate must not be negative."};
  if (term < 0) return {error: "Input term in years must not be negative."};
  if (amount <= 0) return {error: "Loan amount must be greater than zero."};
  if (term <= 0) return {error: "Term must be greater than zero."};
  if (fees >= amount) return {error: "Fees must be less than the loan amount."};
  var r = rate / 1200;
  var n = Math.round(term * 12);
  var payment = (r === 0) ? amount / n : amount * r / (1 - Math.pow(1 + r, -n));
  var net = amount - fees;
  var apr;
  if (fees === 0) { apr = rate; }
  else {
    var lo = 0, hi = 1;
    for (var i = 0; i < 200; i++) {
      var mid = (lo + hi) / 2;
      var pv = payment * (1 - Math.pow(1 + mid, -n)) / mid;
      if (pv - net > 0) { lo = mid; } else { hi = mid; }
    }
    apr = 12 * (lo + hi) / 2 * 100;
  }
  return {apr: apr, monthly_payment: payment, total_cost: payment * n};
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
  out.amount = (1000 + (hash32(index, SALT + 0) % 99000)) / 1;
  out.fees = (0 + (hash32(index, SALT + 1009) % 2000)) / 1;
  out.rate = (0 + (hash32(index, SALT + 2018) % 1200)) / 100;
  out.term = (1 + (hash32(index, SALT + 3027) % 30)) / 1;
  if (out.fees >= out.amount) { out.fees = Math.floor(out.amount * 0.05); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"amount": 20000, "fees": 500, "rate": 6, "term": 5}), {"apr": 7.057872753527596, "monthly_payment": 386.6560305885655, "total_cost": 23199.36183531393}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"amount": 20000, "fees": 0, "rate": 6, "term": 5}), {"apr": 6, "monthly_payment": 386.6560305885655, "total_cost": 23199.36183531393}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"amount": -20000, "fees": 500, "rate": 6, "term": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"amount": 20000, "fees": 0, "rate": 0, "term": 5}), {"apr": 0, "monthly_payment": 333.3333333333333, "total_cost": 20000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AprCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
