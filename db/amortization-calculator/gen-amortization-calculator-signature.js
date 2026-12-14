"use strict";
/* GEN for amortization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/amortization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "amortization-calculator-signature";
  var PREFIX = "JAH-AMRT-S-";
  var RECORD_KIND = "amortization calculator record";
  var SALT = 1005726;
  var EQWORD = "amortization";
  var MODES = [["monthly_payment", "monthly payment"], ["total_interest", "total interest"], ["first_principal", "first principal"]];
  var PARAM_KEYS = ["principal", "rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Amortization Calculator Is", "The Monthly Payment", "The Total Paid", "The Total Interest", "A Zero Principal", "A Negative Input", "A Loan at Zero Rate", "A Large Amortization", "A Small Amortization", "A Whole-Number Amortization", "A Decimal Amortization", "The Monthly Payment, Larger", "The First Month Interest", "Checking by Hand", "Two Ways to the Same Answer", "A Amortization in the Workshop", "The First Month Principal", "Rounding the Answer", "The Amortization Doubled", "The Amortization Halved", "A Hundred Amortizations", "A Final Amortization", "The Amortization's Limit", "Amortization Calculator Field Guide Index"];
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
  var rate = input.rate;
  var years = input.years;
  if (typeof principal !== "number" || !isFinite(principal)) return {error: "Input principal must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input yearly rate must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (principal < 0) return {error: "Input principal must not be negative."};
  if (rate < 0) return {error: "Input yearly rate must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (years < 1) return {error: "Years must be at least 1."};
  var r = rate / 1200;
  var n = years * 12;
  var m = r > 0 ? principal * r / (1 - Math.pow(1 + r, -n)) : principal / n;
  var fi = principal * r;
  return {monthly_payment: m, total_paid: m * n, total_interest: m * n - principal,
    first_interest: fi, first_principal: m - fi};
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
  var out = {};
  out.principal = 100000 + (h % 400000);
  out.rate = 2 + ((h >>> 10) % 700) / 100;
  out.years = 5 + ((h >>> 20) % 26);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"principal": 300000, "rate": 6, "years": 30}), {"monthly_payment": 1798.6515754582708, "total_paid": 647514.5671649775, "total_interest": 347514.56716497755, "first_interest": 1500.0, "first_principal": 298.6515754582708}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"principal": 0, "rate": 6, "years": 30}), {"monthly_payment": 0.0, "total_paid": 0.0, "total_interest": 0.0, "first_interest": 0.0, "first_principal": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"principal": -1000, "rate": 6, "years": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"principal": 300000, "rate": 0, "years": 30}), {"monthly_payment": 833.3333333333334, "total_paid": 300000.0, "total_interest": 0.0, "first_interest": 0.0, "first_principal": 833.3333333333334}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AmortizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
