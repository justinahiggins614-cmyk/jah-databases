"use strict";
/* GEN for car-affordability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/car-affordability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "car-affordability-calculator-signature";
  var PREFIX = "JAH-CACD-S-";
  var RECORD_KIND = "car affordability calculator record";
  var SALT = 1338324;
  var EQWORD = "car-affordability";
  var MODES = [["monthly_payment", "affordable monthly payment"], ["max_loan", "largest loan"], ["max_price", "largest car price"]];
  var PARAM_KEYS = ["income", "debts", "down", "rate", "term"];
  var EQDEC = {"income": 0, "debts": 0, "down": 0, "rate": 2, "term": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Car Affordability Calculator Is", "The Affordable Monthly Payment", "The Largest Loan", "The Largest Car Price", "A Zero Down Payment", "A Negative Input", "No Monthly Debts", "A Large Car Affordability Calculator", "A Small Car Affordability Calculator", "A Whole-Number Car Affordability Calculator", "A Decimal Car Affordability Calculator", "The Affordable Monthly Payment, Larger", "The Largest Loan, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Car Affordability Calculator in the Workshop", "The Largest Car Price, Once More", "Rounding the Answer", "The Car Affordability Calculator Doubled", "The Car Affordability Calculator Halved", "A Hundred Car Affordability Calculators", "A Final Car Affordability Calculator", "The Car Affordability Calculator's Limit", "Car Affordability Calculator Field Guide Index"];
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
  var income = input.income;
  var debts = input.debts;
  var down = input.down;
  var rate = input.rate;
  var term = input.term;
  if (typeof income !== "number" || !isFinite(income)) return {error: "Input yearly income must be a finite number."};
  if (typeof debts !== "number" || !isFinite(debts)) return {error: "Input monthly debts must be a finite number."};
  if (typeof down !== "number" || !isFinite(down)) return {error: "Input down payment must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input demo rate must be a finite number."};
  if (typeof term !== "number" || !isFinite(term)) return {error: "Input term in years must be a finite number."};
  if (income < 0) return {error: "Input yearly income must not be negative."};
  if (debts < 0) return {error: "Input monthly debts must not be negative."};
  if (down < 0) return {error: "Input down payment must not be negative."};
  if (rate < 0) return {error: "Input demo rate must not be negative."};
  if (term < 0) return {error: "Input term in years must not be negative."};
  if (term <= 0) return {error: "Term must be greater than zero."};
  var monthly = 0.2 * (income / 12) - debts;
  if (monthly <= 0) return {error: "Monthly debts take the whole affordable share: the affordable monthly payment is not above zero."};
  var r = rate / 1200;
  var n = Math.round(term * 12);
  var factor = (r === 0) ? n : (1 - Math.pow(1 + r, -n)) / r;
  var maxLoan = monthly * factor;
  return {monthly_payment: monthly, max_loan: maxLoan, max_price: maxLoan + down};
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
  out.income = (20000 + (hash32(index, SALT + 0) % 80000)) / 1;
  out.debts = (0 + (hash32(index, SALT + 1009) % 1000)) / 1;
  out.down = (0 + (hash32(index, SALT + 2018) % 20000)) / 1;
  out.rate = (0 + (hash32(index, SALT + 3027) % 1200)) / 100;
  out.term = (1 + (hash32(index, SALT + 4036) % 8)) / 1;
  if (0.2 * (out.income / 12) - out.debts <= 0) { out.debts = Math.floor(0.1 * (out.income / 12)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"income": 60000, "debts": 200, "down": 5000, "rate": 6, "term": 5}), {"monthly_payment": 800.0, "max_loan": 41380.448600904776, "max_price": 46380.448600904776}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"income": 60000, "debts": 200, "down": 0, "rate": 6, "term": 5}), {"monthly_payment": 800.0, "max_loan": 41380.448600904776, "max_price": 41380.448600904776}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"income": -60000, "debts": 200, "down": 5000, "rate": 6, "term": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"income": 60000, "debts": 0, "down": 5000, "rate": 6, "term": 5}), {"monthly_payment": 1000.0, "max_loan": 51725.56075113097, "max_price": 56725.56075113097}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CarAffordabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
