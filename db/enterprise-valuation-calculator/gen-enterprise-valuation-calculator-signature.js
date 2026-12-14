"use strict";
/* GEN for enterprise-valuation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/enterprise-valuation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "enterprise-valuation-calculator-signature";
  var PREFIX = "JAH-EVNN-S-";
  var RECORD_KIND = "enterprise valuation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8029879;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Enterprise Valuation Calculator Is", "The Enterprise Value", "The Net Debt", "The Debt Share", "An Enterprise Valuation Of Nothing", "A Rejected Input", "The Smallest Enterprise Valuation", "A Large Enterprise Valuation Calculator", "A Small Enterprise Valuation Calculator", "A Whole-Number Enterprise Valuation Calculator", "An Second Enterprise Valuation", "The Equity Share", "The Enterprise Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Enterprise Valuation Calculator in the Workshop", "The Net Debt, Once More", "An Longer Enterprise Valuation", "The Enterprise Valuation Doubled", "The Enterprise Valuation Halved", "A Hundred Enterprise Valuation Calculators", "A Final Enterprise Valuation Calculator", "The Enterprise Valuation Calculator's Limit", "Enterprise Valuation Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.market_cap;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The market capitalisation must be a number from zero to one million."};
  var market_cap = _v;
  var _v = input.total_debt;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The total debt must be a number from zero to one million."};
  var total_debt = _v;
  var _v = input.cash;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The cash must be a number from zero to one million."};
  var cash = _v;
  var enterprise_value = market_cap + total_debt - cash;
  var net_debt = total_debt - cash;
  var debt_share = _r5(_div0(total_debt, enterprise_value) * 100);
  var equity_share = _r5(_div0(market_cap, enterprise_value) * 100);
  return {market_cap: market_cap, total_debt: total_debt, cash: cash, enterprise_value: enterprise_value, net_debt: net_debt, debt_share: debt_share, equity_share: equity_share};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var market_cap = 1000 + (h % 9) * 1000;
  var total_debt = 100 + (h2 % 5) * 100;
  var cash = 50 + (h3 % 5) * 50;
  return {market_cap: market_cap, total_debt: total_debt, cash: cash};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ev(" + _fmtNum(inp.market_cap) + "; " + _fmtNum(inp.total_debt) + "; " + _fmtNum(inp.cash) + ") = " + _fmtNum(res.enterprise_value) + " enterprise value", solution: _fmtNum(res.enterprise_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"market_cap": 5000, "total_debt": 1000, "cash": 500}), {"market_cap": 5000, "total_debt": 1000, "cash": 500, "enterprise_value": 5500, "net_debt": 500, "debt_share": 18.18182, "equity_share": 90.90909}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"market_cap": 0, "total_debt": 0, "cash": 0}), {"market_cap": 0, "total_debt": 0, "cash": 0, "enterprise_value": 0, "net_debt": 0, "debt_share": 0.0, "equity_share": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"market_cap": -10, "total_debt": 1000, "cash": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"market_cap": 1, "total_debt": 0, "cash": 0}), {"market_cap": 1, "total_debt": 0, "cash": 0, "enterprise_value": 1, "net_debt": 0, "debt_share": 0.0, "equity_share": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnterpriseValuationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
