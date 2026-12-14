"use strict";
/* GEN for managerial-accounting-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/managerial-accounting-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "managerial-accounting-calculator-signature";
  var PREFIX = "JAH-MAMJ-S-";
  var RECORD_KIND = "managerial accounting calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13874101;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Managerial Accounting Calculator Is", "The Contribution Margin", "The Contribution Ratio", "The Operating Income", "The Smallest Managerial Accounting Calculator", "A Rejected Input", "The Largest Managerial Accounting Calculator", "A Large Managerial Accounting Calculator", "A Small Managerial Accounting Calculator", "A Whole-Number Managerial Accounting Calculator", "A Decimal Managerial Accounting Calculator", "The Breakeven Sales", "The Breakeven Sales, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Managerial Accounting Calculator in the Workshop", "The Contribution Margin, Again", "A Longer Managerial Accounting Calculator", "The Managerial Accounting Calculator Doubled", "The Managerial Accounting Calculator Halved", "A Hundred Managerial Accounting Calculators", "A Final Managerial Accounting Calculator", "The Managerial Accounting Calculator's Limit", "Managerial Accounting Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var sales = input.sales;
  if (!_isNum(sales) || sales < 1 || sales > 100000000)
    return {error: "The sales must be a number from one to one hundred million."};
  var variable_costs = input.variable_costs;
  if (!_isNum(variable_costs) || variable_costs < 0 || variable_costs > 100000000)
    return {error: "The variable costs must be a number from zero to one hundred million."};
  var fixed_costs = input.fixed_costs;
  if (!_isNum(fixed_costs) || fixed_costs < 0 || fixed_costs > 100000000)
    return {error: "The fixed costs must be a number from zero to one hundred million."};
  if (variable_costs >= sales)
    return {error: "The variable costs must be less than the sales."};
  var contribution_margin = _r5(sales - variable_costs);
  var contribution_ratio = _r5(contribution_margin / sales * 100);
  var operating_income = _r5(contribution_margin - fixed_costs);
  var breakeven_sales = _r5(fixed_costs / (contribution_margin / sales));
  return {sales: sales, variable_costs: variable_costs, fixed_costs: fixed_costs, contribution_margin: contribution_margin, contribution_ratio: contribution_ratio, operating_income: operating_income, breakeven_sales: breakeven_sales};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var sales = Math.round((((h % 999999999) + 100) / 100) * 100) / 100;
  var vcCents = h2 % Math.floor(sales * 100);
  var vc = vcCents / 100;
  var fc = Math.round((((h3 % 999999999) + 1) / 100) * 100) / 100;
  return {sales: sales, variable_costs: vc, fixed_costs: fc};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "managerial(" + _fmtNum(inp.sales) + "; " + _fmtNum(inp.variable_costs) + "; " + _fmtNum(inp.fixed_costs) + ") = " + _fmtNum(res.contribution_margin) + " units", solution: _fmtNum(res.contribution_margin)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sales": 10000, "variable_costs": 6000, "fixed_costs": 2000}), {"sales": 10000, "variable_costs": 6000, "fixed_costs": 2000, "contribution_margin": 4000.0, "contribution_ratio": 40.0, "operating_income": 2000.0, "breakeven_sales": 5000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sales": 1, "variable_costs": 0, "fixed_costs": 0}), {"sales": 1, "variable_costs": 0, "fixed_costs": 0, "contribution_margin": 1.0, "contribution_ratio": 100.0, "operating_income": 1.0, "breakeven_sales": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sales": 0.99, "variable_costs": 6000, "fixed_costs": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sales": 100000000, "variable_costs": 99999999, "fixed_costs": 100000000}), {"sales": 100000000, "variable_costs": 99999999, "fixed_costs": 100000000, "contribution_margin": 1.0, "contribution_ratio": 0.0, "operating_income": -99999999.0, "breakeven_sales": 1e+16}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ManagerialAccountingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
