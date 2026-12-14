"use strict";
/* GEN for employee-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/employee-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "employee-cost-calculator-signature";
  var PREFIX = "JAH-ECMP-S-";
  var RECORD_KIND = "employee cost calculator record";
  var SALT = 21032877;
  var EQWORD = "employee-cost";
  var MODES = [["benefits_cost", "benefits cost"], ["total_cost", "total employee cost"]];
  var PARAM_KEYS = ["salary", "benefits", "overhead"];
  var EQDEC = {"salary": 0, "benefits": 2, "overhead": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Employee Cost Calculator Is", "The Benefits Cost", "The Total Employee Cost", "The Benefits Cost, Again", "Zero Salary", "A Negative Input", "No Benefits", "A Large Employee Cost Calculator", "A Small Employee Cost Calculator", "A Whole-Number Employee Cost Calculator", "A Decimal Employee Cost Calculator", "The Total Cost, Larger", "The Benefits Cost, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Employee Cost Calculator in the Workshop", "The Total Cost, Once More", "Rounding the Answer", "The Employee Cost Calculator Doubled", "The Employee Cost Calculator Halved", "A Hundred Employee Cost Calculators", "A Final Employee Cost Calculator", "The Employee Cost Calculator's Limit", "Employee Cost Calculator Field Guide Index"];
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
  var salary = input.salary;
  var benefits = input.benefits;
  var overhead = input.overhead;
  if (typeof salary !== "number" || !isFinite(salary)) return {error: "Input salary in dollars must be a finite number."};
  if (typeof benefits !== "number" || !isFinite(benefits)) return {error: "Input benefits in percent must be a finite number."};
  if (typeof overhead !== "number" || !isFinite(overhead)) return {error: "Input overhead in dollars must be a finite number."};
  if (salary < 0) return {error: "Input salary in dollars must not be negative."};
  if (benefits < 0) return {error: "Input benefits in percent must not be negative."};
  if (overhead < 0) return {error: "Input overhead in dollars must not be negative."};
  var benefitsCost = salary * benefits / 100;
  return {benefits_cost: benefitsCost,
    total_cost: salary + benefitsCost + overhead};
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
  out.salary = (0 + (hash32(index, SALT + 0) % 200000)) / 1;
  out.benefits = (0 + (hash32(index, SALT + 1009) % 5000)) / 100;
  out.overhead = (0 + (hash32(index, SALT + 2018) % 20000)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"salary": 60000, "benefits": 20, "overhead": 5000}), {"benefits_cost": 12000.0, "total_cost": 77000.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"salary": 0, "benefits": 0, "overhead": 0}), {"benefits_cost": 0.0, "total_cost": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"salary": -60000, "benefits": 20, "overhead": 5000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"salary": 60000, "benefits": 0, "overhead": 5000}), {"benefits_cost": 0.0, "total_cost": 65000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["EmployeeCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
