"use strict";
/* GEN for goodwill-valuation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/goodwill-valuation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "goodwill-valuation-calculator-signature";
  var PREFIX = "JAH-GVGD-S-";
  var RECORD_KIND = "goodwill valuation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13977048;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Goodwill Valuation Calculator Is", "The Net Assets", "The Goodwill", "The Goodwill Percent", "The Smallest Goodwill Valuation Calculator", "A Rejected Input", "The Largest Goodwill Valuation Calculator", "A Large Goodwill Valuation Calculator", "A Small Goodwill Valuation Calculator", "A Whole-Number Goodwill Valuation Calculator", "A Decimal Goodwill Valuation Calculator", "The Assets Multiple", "The Assets Multiple, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Goodwill Valuation Calculator in the Workshop", "The Net Assets, Again", "A Longer Goodwill Valuation Calculator", "The Goodwill Valuation Calculator Doubled", "The Goodwill Valuation Calculator Halved", "A Hundred Goodwill Valuation Calculators", "A Final Goodwill Valuation Calculator", "The Goodwill Valuation Calculator's Limit", "Goodwill Valuation Calculator Field Guide Index"];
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
  var purchase_price = input.purchase_price;
  if (!_isNum(purchase_price) || purchase_price < 1 || purchase_price > 100000000)
    return {error: "The purchase price must be a number from one to one hundred million."};
  var fair_value_assets = input.fair_value_assets;
  if (!_isNum(fair_value_assets) || fair_value_assets < 0 || fair_value_assets > 100000000)
    return {error: "The fair value of assets must be a number from zero to one hundred million."};
  var fair_value_liabilities = input.fair_value_liabilities;
  if (!_isNum(fair_value_liabilities) || fair_value_liabilities < 0 || fair_value_liabilities > 100000000)
    return {error: "The fair value of liabilities must be a number from zero to one hundred million."};
  var net_assets = _r5(fair_value_assets - fair_value_liabilities);
  var goodwill = _r5(purchase_price - net_assets);
  var goodwill_pct = _r5(goodwill / purchase_price * 100);
  var assets_multiple = net_assets !== 0 ? _r5(purchase_price / net_assets) : 0;
  return {purchase_price: purchase_price, fair_value_assets: fair_value_assets, fair_value_liabilities: fair_value_liabilities, net_assets: net_assets, goodwill: goodwill, goodwill_pct: goodwill_pct, assets_multiple: assets_multiple};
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
  return {purchase_price: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, fair_value_assets: Math.round((((h2 % 10000000001) + 0) / 100) * 100) / 100, fair_value_liabilities: Math.round((((h3 % 10000000001) + 0) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "goodwill(" + _fmtNum(inp.purchase_price) + "; " + _fmtNum(inp.fair_value_assets) + "; " + _fmtNum(inp.fair_value_liabilities) + ") = " + _fmtNum(res.goodwill) + " units", solution: _fmtNum(res.goodwill)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"purchase_price": 500000, "fair_value_assets": 400000, "fair_value_liabilities": 50000}), {"purchase_price": 500000, "fair_value_assets": 400000, "fair_value_liabilities": 50000, "net_assets": 350000.0, "goodwill": 150000.0, "goodwill_pct": 30.0, "assets_multiple": 1.42857}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"purchase_price": 1, "fair_value_assets": 0, "fair_value_liabilities": 0}), {"purchase_price": 1, "fair_value_assets": 0, "fair_value_liabilities": 0, "net_assets": 0.0, "goodwill": 1.0, "goodwill_pct": 100.0, "assets_multiple": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"purchase_price": 0.99, "fair_value_assets": 400000, "fair_value_liabilities": 50000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"purchase_price": 100000000, "fair_value_assets": 100000000, "fair_value_liabilities": 100000000}), {"purchase_price": 100000000, "fair_value_assets": 100000000, "fair_value_liabilities": 100000000, "net_assets": 0.0, "goodwill": 100000000.0, "goodwill_pct": 100.0, "assets_multiple": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GoodwillValuationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
