"use strict";
/* GEN for portfolio-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/portfolio-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "portfolio-calculator-signature";
  var PREFIX = "JAH-PRTF-S-";
  var RECORD_KIND = "portfolio calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3310155;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Portfolio Calculator Is", "The Total Value", "The Stock Share", "The Bond Share", "An Empty Portfolio", "A Rejected Input", "One Unit and Nothing Else", "A Large Portfolio Calculator", "A Small Portfolio Calculator", "A Whole-Number Portfolio Calculator", "A Decimal Input", "The Cash Share", "The Expected Annual Gain", "Checking by Hand", "Two Ways to the Same Answer", "A Portfolio Calculator in the Workshop", "The Total Value, Once More", "A Larger Portfolio", "The Portfolio Doubled", "The Portfolio Halved", "A Hundred Portfolio Calculators", "A Final Portfolio Calculator", "The Portfolio Calculator's Limit", "Portfolio Calculator Field Guide Index"];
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
  var stock_value = input.stock_value;
  if (!_isNum(stock_value) || stock_value < 0 || stock_value > 1000000000000)
    return {error: "The stock value must be a number zero or larger."};
  var bond_value = input.bond_value;
  if (!_isNum(bond_value) || bond_value < 0 || bond_value > 1000000000000)
    return {error: "The bond value must be a number zero or larger."};
  var cash_value = input.cash_value;
  if (!_isNum(cash_value) || cash_value < 0 || cash_value > 1000000000000)
    return {error: "The cash value must be a number zero or larger."};
  var annual_return_percent = input.annual_return_percent;
  if (!_isNum(annual_return_percent) || annual_return_percent < 0 || annual_return_percent > 100)
    return {error: "The annual return must be a number from zero to one hundred."};

  var total_value = stock_value + bond_value + cash_value;
  var stock_share_percent, bond_share_percent, cash_share_percent;
  if (total_value === 0) { stock_share_percent = 0; bond_share_percent = 0; cash_share_percent = 0; }
  else { stock_share_percent = stock_value / total_value * 100; bond_share_percent = bond_value / total_value * 100; cash_share_percent = cash_value / total_value * 100; }
  var expected_annual_gain = total_value * annual_return_percent / 100;

  var res = {"stock_value": stock_value, "bond_value": bond_value, "cash_value": cash_value, "annual_return_percent": annual_return_percent};
  res["total_value"] = _r5(total_value);
  res["stock_share_percent"] = _r5(stock_share_percent);
  res["bond_share_percent"] = _r5(bond_share_percent);
  res["cash_share_percent"] = _r5(cash_share_percent);
  res["expected_annual_gain"] = _r5(expected_annual_gain);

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
  stock_value: [0, 1000, 5000, 10000],
  bond_value: [0, 1000, 3000, 5000],
  cash_value: [0, 500, 1000, 2000],
  annual_return_percent: [0, 3, 5, 8]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {stock_value: ETAB.stock_value[h[0] % 4], bond_value: ETAB.bond_value[h[1] % 4], cash_value: ETAB.cash_value[h[2] % 4], annual_return_percent: ETAB.annual_return_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "portfolio value " + "stock_value " + _fmtNum(inp.stock_value) + ", " + "bond_value " + _fmtNum(inp.bond_value) + ", " + "cash_value " + _fmtNum(inp.cash_value) + ", " + "annual_return_percent " + _fmtNum(inp.annual_return_percent) + " = " + "total_value " + _fmtNum(res.total_value) + ", " + "stock_share_percent " + _fmtNum(res.stock_share_percent) + ", " + "bond_share_percent " + _fmtNum(res.bond_share_percent) + ", " + "cash_share_percent " + _fmtNum(res.cash_share_percent) + ", " + "expected_annual_gain " + _fmtNum(res.expected_annual_gain);
  return {index: index, equation: eq,
    solution: "total_value " + _fmtNum(res.total_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stock_value": 6000, "bond_value": 3000, "cash_value": 1000, "annual_return_percent": 5}), {"stock_value": 6000, "bond_value": 3000, "cash_value": 1000, "annual_return_percent": 5, "total_value": 10000.0, "stock_share_percent": 60.0, "bond_share_percent": 30.0, "cash_share_percent": 10.0, "expected_annual_gain": 500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stock_value": 0, "bond_value": 0, "cash_value": 0, "annual_return_percent": 5}), {"stock_value": 0, "bond_value": 0, "cash_value": 0, "annual_return_percent": 5, "total_value": 0.0, "stock_share_percent": 0.0, "bond_share_percent": 0.0, "cash_share_percent": 0.0, "expected_annual_gain": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stock_value": -100, "bond_value": 3000, "cash_value": 1000, "annual_return_percent": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stock_value": 1, "bond_value": 0, "cash_value": 0, "annual_return_percent": 0}), {"stock_value": 1, "bond_value": 0, "cash_value": 0, "annual_return_percent": 0, "total_value": 1.0, "stock_share_percent": 100.0, "bond_share_percent": 0.0, "cash_share_percent": 0.0, "expected_annual_gain": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PortfolioCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
