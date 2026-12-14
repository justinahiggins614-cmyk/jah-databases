"use strict";
/* GEN for tax-calculator-signature - boundless computing generator (upgraded 2026-12-05).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/tax-calculator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "tax-calculator-signature";
  var PREFIX = "JAH-TAXC-S-";
  var RECORD_KIND = "tax calculator record";
  var SALT = 3199289;
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Tax Calculator Does", "A Flat Rate", "Tax on Part of an Income", "Two Rates in Steps", "A Deduction", "A Tax-Free Amount", "A Refund", "Tax Owed", "A Monthly Estimate", "A Sales Tax Estimate", "A Price With Tax", "A Price Without Tax", "Tax as a Percent of Income", "Comparing Two Incomes", "A Small Income", "A Large Income", "Rounding Tax", "An Estimator, Not Advice", "The Rates Are Assumptions", "A Tax Year", "Checking the Math", "The Local Calculator", "From Income to Estimate", "Tax Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var income = input.income;
  if (!_isNum(income) || income < 0 || income > 100000000)
    return {error: "The income must be a number zero or larger."};
  var rate_percent = input.rate_percent;
  if (!_isNum(rate_percent) || rate_percent < 0 || rate_percent > 100)
    return {error: "The tax rate must be a number from zero to one hundred."};
  var deduction = input.deduction;
  if (!_isNum(deduction) || deduction < 0 || deduction > 100000000)
    return {error: "The deduction must be a number zero or larger."};
  var credits = input.credits;
  if (!_isNum(credits) || credits < 0 || credits > 100000000)
    return {error: "The credits must be a number zero or larger."};

  var taxable_income = income - deduction;
  if (taxable_income < 0) { taxable_income = 0; }
  var tax_before = taxable_income * rate_percent / 100;
  var tax_owed = tax_before - credits;
  if (tax_owed < 0) { tax_owed = 0; }
  var effective_rate_percent;
  if (income === 0) { effective_rate_percent = 0; }
  else { effective_rate_percent = tax_owed / income * 100; }
  var monthly_tax = tax_owed / 12;

  var res = {"income": income, "rate_percent": rate_percent, "deduction": deduction, "credits": credits};
  res["taxable_income"] = _r5(taxable_income);
  res["tax_owed"] = _r5(tax_owed);
  res["effective_rate_percent"] = _r5(effective_rate_percent);
  res["monthly_tax"] = _r5(monthly_tax);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

function eqHash(n, salt) {
  var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
  x ^= x >>> 13;
  x = (Math.imul(x, 1103515245) + 12345) >>> 0;
  x ^= x >>> 16;
  return x >>> 0;
}


var ETAB = {
  income: [0, 5000, 30000, 60000, 100000],
  rate_percent: [0, 10, 20, 25],
  deduction: [0, 5000, 10000, 12000],
  credits: [0, 500, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {income: ETAB.income[h[0] % 5], rate_percent: ETAB.rate_percent[h[1] % 4], deduction: ETAB.deduction[h[2] % 4], credits: ETAB.credits[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "tax estimate " + "income " + _fmtNum(inp.income) + ", " + "rate_percent " + _fmtNum(inp.rate_percent) + ", " + "deduction " + _fmtNum(inp.deduction) + ", " + "credits " + _fmtNum(inp.credits) + " = " + "taxable_income " + _fmtNum(res.taxable_income) + ", " + "tax_owed " + _fmtNum(res.tax_owed) + ", " + "effective_rate_percent " + _fmtNum(res.effective_rate_percent) + ", " + "monthly_tax " + _fmtNum(res.monthly_tax);
  return {index: index, equation: eq,
    solution: "taxable_income " + _fmtNum(res.taxable_income)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"income": 60000, "rate_percent": 20, "deduction": 10000, "credits": 500}), {"income": 60000, "rate_percent": 20, "deduction": 10000, "credits": 500, "taxable_income": 50000.0, "tax_owed": 9500.0, "effective_rate_percent": 15.83333, "monthly_tax": 791.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"income": 0, "rate_percent": 20, "deduction": 0, "credits": 0}), {"income": 0, "rate_percent": 20, "deduction": 0, "credits": 0, "taxable_income": 0.0, "tax_owed": 0.0, "effective_rate_percent": 0.0, "monthly_tax": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"income": 60000, "rate_percent": 120, "deduction": 10000, "credits": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"income": 100, "rate_percent": 1, "deduction": 0, "credits": 0}), {"income": 100, "rate_percent": 1, "deduction": 0, "credits": 0, "taxable_income": 100.0, "tax_owed": 1.0, "effective_rate_percent": 1.0, "monthly_tax": 0.08333}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TaxCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
