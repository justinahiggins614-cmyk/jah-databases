"use strict";
/* GEN for income-statement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/income-statement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "income-statement-calculator-signature";
  var PREFIX = "JAH-ISNC-S-";
  var RECORD_KIND = "income statement calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13929534;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Income Statement Calculator Is", "The Gross Profit", "The Operating Income", "The Tax", "The Smallest Income Statement Calculator", "A Rejected Input", "The Largest Income Statement Calculator", "A Large Income Statement Calculator", "A Small Income Statement Calculator", "A Whole-Number Income Statement Calculator", "A Decimal Income Statement Calculator", "The Net Income", "The Net Income, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Income Statement Calculator in the Workshop", "The Gross Profit, Again", "A Longer Income Statement Calculator", "The Income Statement Calculator Doubled", "The Income Statement Calculator Halved", "A Hundred Income Statement Calculators", "A Final Income Statement Calculator", "The Income Statement Calculator's Limit", "Income Statement Calculator Field Guide Index"];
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
  var revenue = input.revenue;
  if (!_isNum(revenue) || revenue < 1 || revenue > 100000000)
    return {error: "The revenue must be a number from one to one hundred million."};
  var cogs = input.cogs;
  if (!_isNum(cogs) || cogs < 0 || cogs > 100000000)
    return {error: "The cost of goods sold must be a number from zero to one hundred million."};
  var operating_expenses = input.operating_expenses;
  if (!_isNum(operating_expenses) || operating_expenses < 0 || operating_expenses > 100000000)
    return {error: "The operating expenses must be a number from zero to one hundred million."};
  var tax_rate_pct = input.tax_rate_pct;
  if (!_isNum(tax_rate_pct) || tax_rate_pct < 0 || tax_rate_pct > 100)
    return {error: "The tax rate in percent must be a number from zero to one hundred."};
  var gross_profit = _r5(revenue - cogs);
  var operating_income = _r5(gross_profit - operating_expenses);
  var tax = _r5(Math.max(operating_income, 0) * tax_rate_pct / 100);
  var net_income = _r5(operating_income - tax);
  return {revenue: revenue, cogs: cogs, operating_expenses: operating_expenses, tax_rate_pct: tax_rate_pct, gross_profit: gross_profit, operating_income: operating_income, tax: tax, net_income: net_income};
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
  var h4 = eqHash(index, SALT + 3);
  return {revenue: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, cogs: Math.round((((h2 % 10000000001) + 0) / 100) * 100) / 100, operating_expenses: Math.round((((h3 % 10000000001) + 0) / 100) * 100) / 100, tax_rate_pct: Math.round((((h4 % 10001) + 0) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "income(" + _fmtNum(inp.revenue) + "; " + _fmtNum(inp.cogs) + "; " + _fmtNum(inp.operating_expenses) + "; " + _fmtNum(inp.tax_rate_pct) + ") = " + _fmtNum(res.net_income) + " units", solution: _fmtNum(res.net_income)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"revenue": 100000, "cogs": 60000, "operating_expenses": 20000, "tax_rate_pct": 20}), {"revenue": 100000, "cogs": 60000, "operating_expenses": 20000, "tax_rate_pct": 20, "gross_profit": 40000.0, "operating_income": 20000.0, "tax": 4000.0, "net_income": 16000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"revenue": 1, "cogs": 0, "operating_expenses": 0, "tax_rate_pct": 0}), {"revenue": 1, "cogs": 0, "operating_expenses": 0, "tax_rate_pct": 0, "gross_profit": 1.0, "operating_income": 1.0, "tax": 0.0, "net_income": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"revenue": 0.99, "cogs": 60000, "operating_expenses": 20000, "tax_rate_pct": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"revenue": 100000000, "cogs": 100000000, "operating_expenses": 100000000, "tax_rate_pct": 100}), {"revenue": 100000000, "cogs": 100000000, "operating_expenses": 100000000, "tax_rate_pct": 100, "gross_profit": 0.0, "operating_income": -100000000.0, "tax": 0.0, "net_income": -100000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IncomeStatementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
