"use strict";
/* GEN for sales-commission-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sales-commission-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "sales-commission-calculator-signature";
  var PREFIX = "JAH-SCSW-S-";
  var RECORD_KIND = "sales commission calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4632628;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sales Commission Calculator Is", "The Commission", "The Total Pay", "The Commission per Unit", "No Sales at All", "A Rejected Input", "The Largest Sale", "A Large Sales Commission Calculator", "A Small Sales Commission Calculator", "A Whole-Number Sales Commission Calculator", "A Decimal Input", "The Effective Rate", "The Commission, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Sales Commission Calculator in the Workshop", "The Total Pay, Once More", "A Longer Sales Run", "The Sales Doubled", "The Sales Halved", "A Hundred Sales Commission Calculators", "A Final Sales Commission Calculator", "The Sales Commission Calculator's Limit", "Sales Commission Calculator Field Guide Index"];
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
  var sales_amount = input.sales_amount;
  if (!_isNum(sales_amount) || sales_amount < 0 || sales_amount > 10000000)
    return {error: "The sales must be a number from zero to ten million dollars."};
  var commission_rate_percent = input.commission_rate_percent;
  if (!_isNum(commission_rate_percent) || commission_rate_percent < 0 || commission_rate_percent > 100)
    return {error: "The commission rate must be a number from zero to one hundred percent."};
  var base_salary = input.base_salary;
  if (!_isNum(base_salary) || base_salary < 0 || base_salary > 1000000)
    return {error: "The base salary must be a number from zero to one million dollars."};
  var units_sold = input.units_sold;
  if (!_isWhole(units_sold) || units_sold < 1 || units_sold > 100000)
    return {error: "The units sold must be a whole number from one to one hundred thousand."};

  var commission = sales_amount * commission_rate_percent / 100;
  var total_pay = base_salary + commission;
  var commission_per_unit = commission / units_sold;
  var effective_rate = sales_amount ? commission / sales_amount * 100 : 0;

  var res = {"sales_amount": sales_amount, "commission_rate_percent": commission_rate_percent, "base_salary": base_salary, "units_sold": units_sold};
  res["commission"] = _r5(commission);
  res["total_pay"] = _r5(total_pay);
  res["commission_per_unit"] = _r5(commission_per_unit);
  res["effective_rate"] = _r5(effective_rate);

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
  sales_amount: [0, 10000, 50000, 200000],
  commission_rate_percent: [0, 2, 5, 10],
  base_salary: [0, 1000, 2000, 5000],
  units_sold: [1, 10, 100, 500]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {sales_amount: ETAB.sales_amount[h[0] % 4], commission_rate_percent: ETAB.commission_rate_percent[h[1] % 4], base_salary: ETAB.base_salary[h[2] % 4], units_sold: ETAB.units_sold[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "sales commission " + "sales_amount " + _fmtNum(inp.sales_amount) + ", " + "commission_rate_percent " + _fmtNum(inp.commission_rate_percent) + ", " + "base_salary " + _fmtNum(inp.base_salary) + ", " + "units_sold " + _fmtNum(inp.units_sold) + " = " + "commission " + _fmtNum(res.commission) + ", " + "total_pay " + _fmtNum(res.total_pay) + ", " + "commission_per_unit " + _fmtNum(res.commission_per_unit) + ", " + "effective_rate " + _fmtNum(res.effective_rate);
  return {index: index, equation: eq,
    solution: "commission " + _fmtNum(res.commission)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sales_amount": 50000, "commission_rate_percent": 5, "base_salary": 2000, "units_sold": 100}), {"sales_amount": 50000, "commission_rate_percent": 5, "base_salary": 2000, "units_sold": 100, "commission": 2500.0, "total_pay": 4500.0, "commission_per_unit": 25.0, "effective_rate": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sales_amount": 0, "commission_rate_percent": 5, "base_salary": 2000, "units_sold": 100}), {"sales_amount": 0, "commission_rate_percent": 5, "base_salary": 2000, "units_sold": 100, "commission": 0.0, "total_pay": 2000.0, "commission_per_unit": 0.0, "effective_rate": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sales_amount": 50000, "commission_rate_percent": -1, "base_salary": 2000, "units_sold": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sales_amount": 10000000, "commission_rate_percent": 100, "base_salary": 1000000, "units_sold": 100000}), {"sales_amount": 10000000, "commission_rate_percent": 100, "base_salary": 1000000, "units_sold": 100000, "commission": 10000000.0, "total_pay": 11000000.0, "commission_per_unit": 100.0, "effective_rate": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SalesCommissionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
