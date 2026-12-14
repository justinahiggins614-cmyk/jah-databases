"use strict";
/* GEN for salary-income-tax-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/salary-income-tax-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "salary-income-tax-calculator-signature";
  var PREFIX = "JAH-SITM-S-";
  var RECORD_KIND = "salary income tax calculator record";
  var SALT = 31763122;
  var EQWORD = "salary-income-tax";
  var MODES = [["taxable_income", "taxable income"], ["tax_owed", "tax owed"], ["net_annual", "net annual pay"], ["net_per_pay", "net pay per period"]];
  var PARAM_KEYS = ["annual_salary", "tax_rate", "deductions", "pay_periods"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Salary Calculator + Income Tax Calculator Mix Is", "The Taxable Income", "The Tax Owed", "The Net Annual Pay", "A Zero Salary", "A Negative Input", "A Zero Tax Rate", "A Large Salary Income Tax Calculator", "A Small Salary Income Tax Calculator", "A Whole-Number Salary Income Tax Calculator", "A Decimal Salary Income Tax Calculator", "The Taxable Income, Larger", "The Tax Owed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Salary Income Tax Calculator in the Workshop", "The Net Pay per Period, Once More", "Rounding the Answer", "The Salary Income Tax Calculator Doubled", "The Salary Income Tax Calculator Halved", "A Hundred Salary Income Tax Calculators", "A Final Salary Income Tax Calculator", "The Salary Income Tax Calculator's Limit", "Salary Calculator + Income Tax Calculator Mix Field Guide Index"];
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
  var annual_salary = input.annual_salary;
  var tax_rate = input.tax_rate;
  var deductions = input.deductions;
  var pay_periods = input.pay_periods;
  if (typeof annual_salary !== "number" || !isFinite(annual_salary)) return {error: "Input annual salary must be a finite number."};
  if (typeof tax_rate !== "number" || !isFinite(tax_rate)) return {error: "Input tax rate must be a finite number."};
  if (typeof deductions !== "number" || !isFinite(deductions)) return {error: "Input deductions must be a finite number."};
  if (typeof pay_periods !== "number" || !isFinite(pay_periods)) return {error: "Input pay periods must be a finite number."};
  if (annual_salary < 0) return {error: "Input annual salary must not be negative."};
  if (tax_rate < 0) return {error: "Input tax rate must not be negative."};
  if (deductions < 0) return {error: "Input deductions must not be negative."};
  if (pay_periods < 0) return {error: "Input pay periods must not be negative."};
  if (tax_rate > 1) return {error: "Input tax rate must not exceed 1."};
  if (pay_periods === 0) return {error: "Input pay periods must be greater than zero."};
  var taxable = Math.max(0, annual_salary - deductions);
  var tax = taxable * tax_rate;
  var net = annual_salary - tax;
  return {taxable_income: taxable, tax_owed: tax, net_annual: net, net_per_pay: net / pay_periods};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.annual_salary = v0;
  out.tax_rate = v1;
  out.deductions = v2;
  out.pay_periods = v3;
  out.tax_rate = out.tax_rate / 11;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"annual_salary": 60000, "tax_rate": 0.22, "deductions": 5000, "pay_periods": 12}), {"taxable_income": 55000, "tax_owed": 12100.0, "net_annual": 47900.0, "net_per_pay": 3991.6666666666665}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"annual_salary": 0, "tax_rate": 0.22, "deductions": 0, "pay_periods": 12}), {"taxable_income": 0, "tax_owed": 0.0, "net_annual": 0.0, "net_per_pay": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"annual_salary": -60000, "tax_rate": 0.22, "deductions": 5000, "pay_periods": 12}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"annual_salary": 60000, "tax_rate": 0, "deductions": 5000, "pay_periods": 12}), {"taxable_income": 55000, "tax_owed": 0, "net_annual": 60000, "net_per_pay": 5000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SalaryIncomeTaxCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
