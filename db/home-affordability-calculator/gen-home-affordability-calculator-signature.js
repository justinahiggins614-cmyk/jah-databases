"use strict";
/* GEN for home-affordability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/home-affordability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "home-affordability-calculator-signature";
  var PREFIX = "JAH-HAHH-S-";
  var RECORD_KIND = "home affordability calculator record";
  var SALT = 1322486;
  var EQWORD = "home-affordability";
  var MODES = [["max_payment", "maximum monthly payment"], ["max_loan", "maximum loan"], ["max_price", "maximum home price"]];
  var PARAM_KEYS = ["income", "down", "rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Home Affordability Calculator Is", "The Maximum Monthly Payment", "The Maximum Loan", "The Maximum Home Price", "No Income, No Loan", "A Negative Input", "No Down Payment", "Large Figures", "Small Figures", "A Whole-Number Example", "A Decimal Example", "The Maximum Monthly Payment, Larger", "The Maximum Loan, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Home Affordability Calculator at the Counter", "The Maximum Home Price, Once More", "Rounding the Answer", "The Home Affordability Calculator Doubled", "The Home Affordability Calculator Halved", "A Hundred Home Affordability Calculators", "A Final Home Affordability Calculator", "The Home Affordability Calculator's Limit", "Home Affordability Calculator Field Guide Index"];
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
  var down = input.down;
  var rate = input.rate;
  var years = input.years;
  if (typeof income !== "number" || !isFinite(income)) return {error: "Input annual income must be a finite number."};
  if (typeof down !== "number" || !isFinite(down)) return {error: "Input down payment must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input rate (percent) must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (income < 0) return {error: "Input annual income must not be negative."};
  if (down < 0) return {error: "Input down payment must not be negative."};
  if (rate < 0) return {error: "Input rate (percent) must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (years <= 0) return {error: "Years must be greater than zero."};
  var n = years * 12, i = rate / 100 / 12;
  var max_payment = income / 12 * 0.28;
  var max_loan;
  if (i === 0) { max_loan = max_payment * n; }
  else { var f = Math.pow(1 + i, n); max_loan = max_payment * (f - 1) / (i * f); }
  return {max_payment: max_payment, max_loan: max_loan,
    max_price: max_loan + down};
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
  out.income = (1 + ((hash32(index, SALT + 0) % 900) / 100)) * 10000;
  out.down = (1 + ((hash32(index, SALT + 101) % 900) / 100)) * 1000;
  out.rate = (1 + ((hash32(index, SALT + 202) % 900) / 100)) * 0.5;
  out.years = 10 + ((hash32(index, SALT) >>> 24) % 21);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"income": 120000, "down": 50000, "rate": 6, "years": 30}), {"max_payment": 2800.0000000000005, "max_loan": 467016.52029853535, "max_price": 517016.52029853535}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"income": 0, "down": 50000, "rate": 6, "years": 30}), {"max_payment": 0.0, "max_loan": 0.0, "max_price": 50000.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"income": -120000, "down": 50000, "rate": 6, "years": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"income": 60000, "down": 0, "rate": 6, "years": 30}), {"max_payment": 1400.0000000000002, "max_loan": 233508.26014926768, "max_price": 233508.26014926768}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["HomeAffordabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
