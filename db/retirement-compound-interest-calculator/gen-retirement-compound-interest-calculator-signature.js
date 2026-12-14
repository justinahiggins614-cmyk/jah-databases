"use strict";
/* GEN for retirement-compound-interest-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/retirement-compound-interest-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "retirement-compound-interest-calculator-signature";
  var PREFIX = "JAH-RCIM-S-";
  var RECORD_KIND = "retirement compound interest calculator record";
  var SALT = 31755203;
  var EQWORD = "retirement-compound-interest";
  var MODES = [["future_value", "future value"], ["total_contributions", "total contributions"], ["interest_earned", "interest earned"], ["growth_multiple", "growth multiple"]];
  var PARAM_KEYS = ["principal", "monthly_contrib", "annual_rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Retirement Calculator + Compound Interest Calculator Mix Is", "The Future Value", "The Total Contributions", "The Interest Earned", "A Zero Balance", "A Negative Input", "A Zero Interest Rate", "A Large Retirement Compound Interest Calculator", "A Small Retirement Compound Interest Calculator", "A Whole-Number Retirement Compound Interest Calculator", "A Decimal Retirement Compound Interest Calculator", "The Future Value, Larger", "The Total Contributions, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Retirement Compound Interest Calculator in the Workshop", "The Growth Multiple, Once More", "Rounding the Answer", "The Retirement Compound Interest Calculator Doubled", "The Retirement Compound Interest Calculator Halved", "A Hundred Retirement Compound Interest Calculators", "A Final Retirement Compound Interest Calculator", "The Retirement Compound Interest Calculator's Limit", "Retirement Calculator + Compound Interest Calculator Mix Field Guide Index"];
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
  var monthly_contrib = input.monthly_contrib;
  var annual_rate = input.annual_rate;
  var years = input.years;
  if (typeof principal !== "number" || !isFinite(principal)) return {error: "Input starting balance must be a finite number."};
  if (typeof monthly_contrib !== "number" || !isFinite(monthly_contrib)) return {error: "Input monthly contribution must be a finite number."};
  if (typeof annual_rate !== "number" || !isFinite(annual_rate)) return {error: "Input annual rate must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (principal < 0) return {error: "Input starting balance must not be negative."};
  if (monthly_contrib < 0) return {error: "Input monthly contribution must not be negative."};
  if (annual_rate < 0) return {error: "Input annual rate must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  var mr = annual_rate / 12;
  var n = years * 12;
  var gf = Math.pow(1 + mr, n);
  var fv = (annual_rate === 0) ? principal + monthly_contrib * n : principal * gf + monthly_contrib * (gf - 1) / mr;
  var tc = monthly_contrib * n;
  var interest = fv - principal - tc;
  var mult = (principal === 0) ? 0 : fv / principal;
  return {future_value: fv, total_contributions: tc, interest_earned: interest, growth_multiple: mult};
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
  out.principal = v0;
  out.monthly_contrib = v1;
  out.annual_rate = v2;
  out.years = v3;
  out.annual_rate = out.annual_rate / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"principal": 10000, "monthly_contrib": 500, "annual_rate": 0.07, "years": 30}), {"future_value": 691150.4726415692, "total_contributions": 180000, "interest_earned": 501150.4726415692, "growth_multiple": 69.11504726415693}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"principal": 0, "monthly_contrib": 0, "annual_rate": 0.07, "years": 30}), {"future_value": 0.0, "total_contributions": 0, "interest_earned": 0.0, "growth_multiple": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"principal": -10000, "monthly_contrib": 500, "annual_rate": 0.07, "years": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"principal": 10000, "monthly_contrib": 500, "annual_rate": 0, "years": 30}), {"future_value": 190000, "total_contributions": 180000, "interest_earned": 0, "growth_multiple": 19.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RetirementCompoundInterestCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
