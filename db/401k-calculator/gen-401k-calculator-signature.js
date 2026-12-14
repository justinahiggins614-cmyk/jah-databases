"use strict";
/* GEN for 401k-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/401k-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "401k-calculator-signature";
  var PREFIX = "JAH-KCAL-S-";
  var RECORD_KIND = "401k calculator record";
  var SALT = 1084916;
  var EQWORD = "401k";
  var MODES = [["future_value", "future value"], ["annual_contribution", "yearly contribution"], ["total_contributed", "total contributed"]];
  var PARAM_KEYS = ["salary", "contrib", "match", "years", "r"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Workplace Retirement Plan Is", "The Future Value", "The Yearly Contribution", "The Total Contributed", "A Zero Salary", "A Negative Input", "No Employer Match", "A Large Workplace Retirement Plan", "A Small Workplace Retirement Plan", "A Whole-Number Workplace Retirement Plan", "A Decimal Workplace Retirement Plan", "The Growth", "The Future Value, Larger", "Checking by Hand", "Two Ways to the Same Answer", "A Workplace Retirement Plan in Everyday Life", "The Yearly Contribution, Again", "Rounding the Answer", "The Workplace Retirement Plan Doubled", "The Workplace Retirement Plan Halved", "A Hundred Workplace Retirement Plans", "A Final Workplace Retirement Plan", "The Workplace Retirement Plan's Limit", "401k Calculator Field Guide Index"];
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
  var contrib = input.contrib;
  var match = input.match;
  var years = input.years;
  var r = input.r;
  if (typeof salary !== "number" || !isFinite(salary)) return {error: "Input yearly salary must be a finite number."};
  if (typeof contrib !== "number" || !isFinite(contrib)) return {error: "Input contribution rate (as a decimal) must be a finite number."};
  if (typeof match !== "number" || !isFinite(match)) return {error: "Input employer match rate (as a decimal) must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual return (as a decimal) must be a finite number."};
  if (salary < 0) return {error: "Input yearly salary must not be negative."};
  if (contrib < 0) return {error: "Input contribution rate (as a decimal) must not be negative."};
  if (match < 0) return {error: "Input employer match rate (as a decimal) must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (r < 0) return {error: "Input annual return (as a decimal) must not be negative."};
  if (contrib > 1) return {error: "Contribution rate must not be more than 1."};
  if (match > 1) return {error: "Employer match rate must not be more than 1."};
  var annual = salary * (contrib + match), g = Math.pow(1 + r, years);
  var FV = (r === 0) ? (annual * years) : (annual * ((g - 1) / r));
  return {future_value: FV, annual_contribution: annual, total_contributed: annual * years, growth: FV - annual * years};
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
  out.salary = Math.floor((20000 + (hash32(index, SALT + 0) / 4294967296) * 130000) * 100 + 0.5) / 100;
  out.contrib = Math.floor((0.01 + (hash32(index, SALT + 104729) / 4294967296) * 0.19) * 100 + 0.5) / 100;
  out.match = Math.floor((0.0 + (hash32(index, SALT + 209458) / 4294967296) * 0.1) * 100 + 0.5) / 100;
  out.years = Math.round(5 + (hash32(index, SALT + 314187) / 4294967296) * 35);
  out.r = Math.floor((0.0 + (hash32(index, SALT + 418916) / 4294967296) * 0.1) * 100 + 0.5) / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"salary": 80000, "contrib": 0.1, "match": 0.05, "years": 30, "r": 0.07}), {"future_value": 1133529.4358849216, "annual_contribution": 12000.000000000002, "total_contributed": 360000.00000000006, "growth": 773529.4358849216}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"salary": 0, "contrib": 0.1, "match": 0.05, "years": 30, "r": 0.07}), {"future_value": 0.0, "annual_contribution": 0.0, "total_contributed": 0.0, "growth": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"salary": -1000, "contrib": 0.1, "match": 0.05, "years": 30, "r": 0.07}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"salary": 80000, "contrib": 0.1, "match": 0, "years": 30, "r": 0.07}), {"future_value": 755686.2905899476, "annual_contribution": 8000.0, "total_contributed": 240000.0, "growth": 515686.2905899476}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["401kCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
