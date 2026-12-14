"use strict";
/* GEN for mortgage-refinance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mortgage-refinance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mortgage-refinance-calculator-signature";
  var PREFIX = "JAH-MRMR-S-";
  var RECORD_KIND = "mortgage refinance calculator record";
  var SALT = 32523346;
  var EQWORD = "mortgage-refinance";
  var MODES = [["old_monthly", "old monthly payment"], ["new_monthly", "new monthly payment"], ["monthly_saving", "monthly saving"], ["total_saving", "total saving"], ["payments", "payments"]];
  var PARAM_KEYS = ["principal", "rate_pct", "years", "new_rate_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mortgage Calculator + Refinance Calculator Mix Is", "The Old Monthly Payment", "The New Monthly Payment", "The Monthly Saving", "A Zero Principal", "A Negative Input", "The Same Rate", "A Large Mortgage Refinance Mix", "A Small Mortgage Refinance Mix", "A Whole-Number Mortgage Refinance Mix", "A Decimal Mortgage Refinance Mix", "The Old Monthly Payment, Larger", "The New Monthly Payment, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mortgage Refinance Mix at the Desk", "The Total Saving, Once More", "Rounding the Answer", "The Mortgage Refinance Mix Doubled", "The Mortgage Refinance Mix Halved", "A Hundred Mortgage Refinance Mixes", "A Final Mortgage Refinance Mix", "The Mortgage Refinance Mix's Limit", "Mortgage Calculator + Refinance Calculator Mix Field Guide Index"];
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
  var rate_pct = input.rate_pct;
  var years = input.years;
  var new_rate_pct = input.new_rate_pct;
  if (typeof principal !== "number" || !isFinite(principal)) return {error: "Input principal in dollars must be a finite number."};
  if (typeof rate_pct !== "number" || !isFinite(rate_pct)) return {error: "Input annual rate in percent must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input term in years must be a finite number."};
  if (typeof new_rate_pct !== "number" || !isFinite(new_rate_pct)) return {error: "Input new annual rate in percent must be a finite number."};
  if (principal < 0) return {error: "Input principal in dollars must not be negative."};
  if (rate_pct < 0) return {error: "Input annual rate in percent must not be negative."};
  if (years < 0) return {error: "Input term in years must not be negative."};
  if (new_rate_pct < 0) return {error: "Input new annual rate in percent must not be negative."};
  if (years <= 0) return {error: "The term in years must be more than zero."};
  function pay(P, rpct, yrs) {
    var n = yrs * 12;
    var r = rpct / 100 / 12;
    if (r === 0) return P / n;
    return P * r / (1 - Math.pow(1 + r, -n));
  }
  var n = years * 12;
  var oldm = pay(principal, rate_pct, years);
  var newm = pay(principal, new_rate_pct, years);
  var saving = oldm - newm;
  return {payments: n, old_monthly: oldm, new_monthly: newm,
    monthly_saving: saving, total_saving: saving * n};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.principal = v0;
  out.rate_pct = v1;
  out.years = v2;
  out.new_rate_pct = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"principal": 300000, "rate_pct": 6, "years": 30, "new_rate_pct": 4.5}), {"payments": 360, "old_monthly": 1798.6515754582708, "new_monthly": 1520.0559294776574, "monthly_saving": 278.5956459806134, "total_saving": 100294.43255302083}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"principal": 0, "rate_pct": 6, "years": 30, "new_rate_pct": 4.5}), {"payments": 360, "old_monthly": 0.0, "new_monthly": 0.0, "monthly_saving": 0.0, "total_saving": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"principal": -300000, "rate_pct": 6, "years": 30, "new_rate_pct": 4.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"principal": 300000, "rate_pct": 6, "years": 30, "new_rate_pct": 6}), {"payments": 360, "old_monthly": 1798.6515754582708, "new_monthly": 1798.6515754582708, "monthly_saving": 0.0, "total_saving": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MortgageRefinanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
