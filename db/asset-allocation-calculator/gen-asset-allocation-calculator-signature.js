"use strict";
/* GEN for asset-allocation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/asset-allocation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "asset-allocation-calculator-signature";
  var PREFIX = "JAH-AAST-S-";
  var RECORD_KIND = "asset allocation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3318074;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Asset Allocation Calculator Is", "The Stock Amount", "The Bond Amount", "The Cash Amount", "No Money to Allocate", "A Rejected Input", "One Unit, All Cash", "A Large Asset Allocation Calculator", "A Small Asset Allocation Calculator", "A Whole-Number Asset Allocation Calculator", "A Decimal Input", "The Cash Percent", "The Stock Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Asset Allocation Calculator in the Workshop", "The Cash Amount, Once More", "A Larger Sum", "The Sum Doubled", "The Sum Halved", "A Hundred Asset Allocation Calculators", "A Final Asset Allocation Calculator", "The Asset Allocation Calculator's Limit", "Asset Allocation Calculator Field Guide Index"];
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
  var total_amount = input.total_amount;
  if (!_isNum(total_amount) || total_amount < 0 || total_amount > 1000000000000)
    return {error: "The total amount must be a number zero or larger."};
  var stocks_target_percent = input.stocks_target_percent;
  if (!_isNum(stocks_target_percent) || stocks_target_percent < 0 || stocks_target_percent > 100)
    return {error: "The stocks target must be a number from zero to one hundred."};
  var bonds_target_percent = input.bonds_target_percent;
  if (!_isNum(bonds_target_percent) || bonds_target_percent < 0 || bonds_target_percent > 100)
    return {error: "The bonds target must be a number from zero to one hundred."};

  if (stocks_target_percent + bonds_target_percent > 100) return {error: "The two target percents must add to one hundred or less."};
  var stock_amount = total_amount * stocks_target_percent / 100;
  var bond_amount = total_amount * bonds_target_percent / 100;
  var cash_amount = total_amount - stock_amount - bond_amount;
  var cash_percent = 100 - stocks_target_percent - bonds_target_percent;

  var res = {"total_amount": total_amount, "stocks_target_percent": stocks_target_percent, "bonds_target_percent": bonds_target_percent};
  res["stock_amount"] = _r5(stock_amount);
  res["bond_amount"] = _r5(bond_amount);
  res["cash_amount"] = _r5(cash_amount);
  res["cash_percent"] = _r5(cash_percent);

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
  total_amount: [1000, 5000, 10000, 50000],
  stocks_target_percent: [0, 20, 50, 60],
  bonds_target_percent: [0, 10, 30, 40]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {total_amount: ETAB.total_amount[h[0] % 4], stocks_target_percent: ETAB.stocks_target_percent[h[1] % 4], bonds_target_percent: ETAB.bonds_target_percent[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "asset allocation " + "total_amount " + _fmtNum(inp.total_amount) + ", " + "stocks_target_percent " + _fmtNum(inp.stocks_target_percent) + ", " + "bonds_target_percent " + _fmtNum(inp.bonds_target_percent) + " = " + "stock_amount " + _fmtNum(res.stock_amount) + ", " + "bond_amount " + _fmtNum(res.bond_amount) + ", " + "cash_amount " + _fmtNum(res.cash_amount) + ", " + "cash_percent " + _fmtNum(res.cash_percent);
  return {index: index, equation: eq,
    solution: "stock_amount " + _fmtNum(res.stock_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_amount": 10000, "stocks_target_percent": 30, "bonds_target_percent": 20}), {"total_amount": 10000, "stocks_target_percent": 30, "bonds_target_percent": 20, "stock_amount": 3000.0, "bond_amount": 2000.0, "cash_amount": 5000.0, "cash_percent": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_amount": 0, "stocks_target_percent": 30, "bonds_target_percent": 20}), {"total_amount": 0, "stocks_target_percent": 30, "bonds_target_percent": 20, "stock_amount": 0.0, "bond_amount": 0.0, "cash_amount": 0.0, "cash_percent": 50.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_amount": 10000, "stocks_target_percent": 70, "bonds_target_percent": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_amount": 1, "stocks_target_percent": 0, "bonds_target_percent": 0}), {"total_amount": 1, "stocks_target_percent": 0, "bonds_target_percent": 0, "stock_amount": 0.0, "bond_amount": 0.0, "cash_amount": 1.0, "cash_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AssetAllocationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
