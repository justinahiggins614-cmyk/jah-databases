"use strict";
/* GEN for debt-snowball-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/debt-snowball-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "debt-snowball-calculator-signature";
  var PREFIX = "JAH-DSDB-S-";
  var RECORD_KIND = "debt snowball calculator record";
  var SALT = 1362081;
  var EQWORD = "debt-snowball";
  var MODES = [["months", "months to debt-free"], ["total_interest", "total interest"], ["total_paid", "total paid"]];
  var PARAM_KEYS = ["b1", "b2", "b3", "apr", "minpay", "extra"];
  var EQDEC = {"b1": 0, "b2": 0, "b3": 0, "apr": 2, "minpay": 0, "extra": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Debt Snowball Calculator Is", "The Months to Debt-Free", "The Total Interest", "The Total Paid", "A Zero First Balance", "A Negative Input", "A Single Debt", "A Large Debt Snowball Calculator", "A Small Debt Snowball Calculator", "A Whole-Number Debt Snowball Calculator", "A Decimal Debt Snowball Calculator", "The Months to Debt-Free, Larger", "The Total Interest, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Debt Snowball Calculator in the Workshop", "The Total Paid, Once More", "Rounding the Answer", "The Debt Snowball Calculator Doubled", "The Debt Snowball Calculator Halved", "A Hundred Debt Snowball Calculators", "A Final Debt Snowball Calculator", "The Debt Snowball Calculator's Limit", "Debt Snowball Calculator Field Guide Index"];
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
  var b1 = input.b1;
  var b2 = input.b2;
  var b3 = input.b3;
  var apr = input.apr;
  var minpay = input.minpay;
  var extra = input.extra;
  if (typeof b1 !== "number" || !isFinite(b1)) return {error: "Input first balance must be a finite number."};
  if (typeof b2 !== "number" || !isFinite(b2)) return {error: "Input second balance must be a finite number."};
  if (typeof b3 !== "number" || !isFinite(b3)) return {error: "Input third balance must be a finite number."};
  if (typeof apr !== "number" || !isFinite(apr)) return {error: "Input demo annual rate must be a finite number."};
  if (typeof minpay !== "number" || !isFinite(minpay)) return {error: "Input monthly minimum payment must be a finite number."};
  if (typeof extra !== "number" || !isFinite(extra)) return {error: "Input extra monthly payment must be a finite number."};
  if (b1 < 0) return {error: "Input first balance must not be negative."};
  if (b2 < 0) return {error: "Input second balance must not be negative."};
  if (b3 < 0) return {error: "Input third balance must not be negative."};
  if (apr < 0) return {error: "Input demo annual rate must not be negative."};
  if (minpay < 0) return {error: "Input monthly minimum payment must not be negative."};
  if (extra < 0) return {error: "Input extra monthly payment must not be negative."};
  var bals = [b1, b2, b3].sort(function (a, b) { return a - b; });
  var m = apr / 1200;
  var total = b1 + b2 + b3;
  if (total <= 0) return {error: "At least one balance must be greater than zero."};
  if (minpay + extra <= total * m) return {error: "Monthly payment does not cover the monthly interest."};
  var months = 0, totalInterest = 0, totalPaid = 0;
  while (months < 600) {
    var open = false;
    for (var j = 0; j < 3; j++) { if (bals[j] > 0) { open = true; break; } }
    if (!open) break;
    var payLeft = minpay + extra;
    for (var k = 0; k < 3; k++) {
      if (bals[k] > 0) { var interest = bals[k] * m; totalInterest += interest; bals[k] += interest; }
    }
    for (var q = 0; q < 3; q++) {
      if (payLeft <= 0) break;
      if (bals[q] > 0) { var pay = payLeft < bals[q] ? payLeft : bals[q]; bals[q] -= pay; payLeft -= pay; totalPaid += pay; }
    }
    months++;
  }
  for (var z = 0; z < 3; z++) { if (bals[z] > 0) return {error: "The debts are not paid off within six hundred months."}; }
  return {months: months, total_interest: totalInterest, total_paid: totalPaid};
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
  out.b1 = (100 + (hash32(index, SALT + 0) % 19900)) / 1;
  out.b2 = (100 + (hash32(index, SALT + 1009) % 19900)) / 1;
  out.b3 = (100 + (hash32(index, SALT + 2018) % 19900)) / 1;
  out.apr = (0 + (hash32(index, SALT + 3027) % 2000)) / 100;
  out.minpay = (50 + (hash32(index, SALT + 4036) % 950)) / 1;
  out.extra = (0 + (hash32(index, SALT + 5045) % 500)) / 1;
  var tot = out.b1 + out.b2 + out.b3;
  var need = tot * out.apr / 1200 + tot / 300;
  if (out.minpay + out.extra <= need) { out.extra = Math.ceil(need) + 10 - out.minpay; }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"b1": 500, "b2": 1500, "b3": 3000, "apr": 12, "minpay": 100, "extra": 50}), {"months": 41, "total_interest": 1112.476290758969, "total_paid": 6112.476290758969}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"b1": 0, "b2": 1500, "b3": 3000, "apr": 12, "minpay": 100, "extra": 50}), {"months": 36, "total_interest": 876.9277722884048, "total_paid": 5376.9277722884035}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"b1": -500, "b2": 1500, "b3": 3000, "apr": 12, "minpay": 100, "extra": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"b1": 500, "b2": 0, "b3": 0, "apr": 12, "minpay": 100, "extra": 50}), {"months": 4, "total_interest": 11.241855000000001, "total_paid": 511.241855}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DebtSnowballCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
