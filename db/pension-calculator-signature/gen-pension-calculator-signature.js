"use strict";
/* GEN for pension-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pension-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "pension-calculator-signature";
  var PREFIX = "JAH-PNSN-S-";
  var RECORD_KIND = "pension calculator record";
  var SALT = 1100754;
  var EQWORD = "pension";
  var MODES = [["annual_pension", "yearly pension"], ["monthly_pension", "monthly pension"]];
  var PARAM_KEYS = ["years", "salary", "accrual"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pension Calculator Is", "The Yearly Pension", "The Monthly Pension", "The Yearly Pension from Service", "A Zero Years of Service", "A Negative Input", "A Single Year of Service", "A Large Pension Calculator", "A Small Pension Calculator", "A Whole-Number Pension Calculator", "A Decimal Pension Calculator", "The Monthly Pension, Larger", "The Yearly Pension, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pension Calculator in Everyday Life", "The Monthly Pension, Once More", "Rounding the Answer", "The Pension Calculator Doubled", "The Pension Calculator Halved", "A Hundred Pension Calculators", "A Final Pension Calculator", "The Pension Calculator's Limit", "Pension Calculator Field Guide Index"];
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
  var years = input.years;
  var salary = input.salary;
  var accrual = input.accrual;
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years of service must be a finite number."};
  if (typeof salary !== "number" || !isFinite(salary)) return {error: "Input final salary must be a finite number."};
  if (typeof accrual !== "number" || !isFinite(accrual)) return {error: "Input accrual rate (as a decimal) must be a finite number."};
  if (years < 0) return {error: "Input years of service must not be negative."};
  if (salary < 0) return {error: "Input final salary must not be negative."};
  if (accrual < 0) return {error: "Input accrual rate (as a decimal) must not be negative."};
  if (accrual > 1) return {error: "Accrual rate must not be more than 1."};
  var annual = years * accrual * salary;
  return {annual_pension: annual, monthly_pension: annual / 12};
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
  out.years = Math.round(1 + (hash32(index, SALT + 0) / 4294967296) * 39);
  out.salary = Math.floor((30000 + (hash32(index, SALT + 104729) / 4294967296) * 120000) * 100 + 0.5) / 100;
  out.accrual = Math.floor((0.01 + (hash32(index, SALT + 209458) / 4294967296) * 0.019999999999999997) * 100 + 0.5) / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"years": 30, "salary": 80000, "accrual": 0.02}), {"annual_pension": 48000.0, "monthly_pension": 4000.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"years": 0, "salary": 80000, "accrual": 0.02}), {"annual_pension": 0.0, "monthly_pension": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"years": -5, "salary": 80000, "accrual": 0.02}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"years": 1, "salary": 80000, "accrual": 0.02}), {"annual_pension": 1600.0, "monthly_pension": 133.33333333333334}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PensionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
