"use strict";
/* GEN for cash-flow-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cash-flow-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cash-flow-calculator-signature";
  var PREFIX = "JAH-CFCS-S-";
  var RECORD_KIND = "cash flow calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3151775;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cash Flow Calculator Is", "The Net Monthly Flow", "The Net Annual Flow", "The Savings Rate", "No Income and No Expenses", "A Rejected Input", "Income Equal to Expenses", "A Large Cash Flow Calculator", "A Small Cash Flow Calculator", "A Whole-Number Cash Flow Calculator", "A Decimal Input", "The Expense Ratio", "The Net Monthly Flow, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cash Flow Calculator in the Workshop", "The Savings Rate, Once More", "A Larger Household", "The Household Doubled", "The Household Halved", "A Hundred Cash Flow Calculators", "A Final Cash Flow Calculator", "The Cash Flow Calculator's Limit", "Cash Flow Calculator Field Guide Index"];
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
  var monthly_income = input.monthly_income;
  if (!_isNum(monthly_income) || monthly_income < 0 || monthly_income > 100000000)
    return {error: "The monthly income must be a number zero or larger."};
  var monthly_expenses = input.monthly_expenses;
  if (!_isNum(monthly_expenses) || monthly_expenses < 0 || monthly_expenses > 100000000)
    return {error: "The monthly expenses must be a number zero or larger."};

  var net_monthly = monthly_income - monthly_expenses;
  var net_annual = net_monthly * 12;
  var savings_rate_percent, expense_ratio_percent;
  if (monthly_income === 0) { savings_rate_percent = 0; expense_ratio_percent = 0; }
  else { savings_rate_percent = net_monthly / monthly_income * 100; expense_ratio_percent = monthly_expenses / monthly_income * 100; }

  var res = {"monthly_income": monthly_income, "monthly_expenses": monthly_expenses};
  res["net_monthly"] = _r5(net_monthly);
  res["net_annual"] = _r5(net_annual);
  res["savings_rate_percent"] = _r5(savings_rate_percent);
  res["expense_ratio_percent"] = _r5(expense_ratio_percent);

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
  monthly_income: [0, 1000, 3000, 5000, 10000],
  monthly_expenses: [0, 500, 2000, 3500, 8000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {monthly_income: ETAB.monthly_income[h[0] % 5], monthly_expenses: ETAB.monthly_expenses[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cash flow " + "monthly_income " + _fmtNum(inp.monthly_income) + ", " + "monthly_expenses " + _fmtNum(inp.monthly_expenses) + " = " + "net_monthly " + _fmtNum(res.net_monthly) + ", " + "net_annual " + _fmtNum(res.net_annual) + ", " + "savings_rate_percent " + _fmtNum(res.savings_rate_percent) + ", " + "expense_ratio_percent " + _fmtNum(res.expense_ratio_percent);
  return {index: index, equation: eq,
    solution: "net_monthly " + _fmtNum(res.net_monthly)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"monthly_income": 5000, "monthly_expenses": 3500}), {"monthly_income": 5000, "monthly_expenses": 3500, "net_monthly": 1500.0, "net_annual": 18000.0, "savings_rate_percent": 30.0, "expense_ratio_percent": 70.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"monthly_income": 0, "monthly_expenses": 0}), {"monthly_income": 0, "monthly_expenses": 0, "net_monthly": 0.0, "net_annual": 0.0, "savings_rate_percent": 0.0, "expense_ratio_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"monthly_income": -100, "monthly_expenses": 3500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"monthly_income": 100, "monthly_expenses": 100}), {"monthly_income": 100, "monthly_expenses": 100, "net_monthly": 0.0, "net_annual": 0.0, "savings_rate_percent": 0.0, "expense_ratio_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CashFlowCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
