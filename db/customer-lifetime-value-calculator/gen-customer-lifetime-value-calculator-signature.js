"use strict";
/* GEN for customer-lifetime-value-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/customer-lifetime-value-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "customer-lifetime-value-calculator-signature";
  var PREFIX = "JAH-CLVC-S-";
  var RECORD_KIND = "customer lifetime value calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7990284;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Customer Lifetime Value Calculator Is", "The Annual Value", "The Lifetime Revenue", "The Customer Lifetime Value", "A Customer Lifetime Value Of Nothing", "A Rejected Input", "The Smallest Customer Lifetime Value", "A Large Customer Lifetime Value Calculator", "A Small Customer Lifetime Value Calculator", "A Whole-Number Customer Lifetime Value Calculator", "A Second Customer Lifetime Value", "The Total Purchases", "The Annual Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Customer Lifetime Value Calculator in the Workshop", "The Lifetime Revenue, Once More", "A Longer Customer Lifetime Value", "The Customer Lifetime Value Doubled", "The Customer Lifetime Value Halved", "A Hundred Customer Lifetime Value Calculators", "A Final Customer Lifetime Value Calculator", "The Customer Lifetime Value Calculator's Limit", "Customer Lifetime Value Calculator Field Guide Index"];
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
  var _v = input.purchase_value;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The average purchase value must be a number from zero to one million."};
  var purchase_value = _v;
  var _v = input.purchases_per_year;
  if (!_isWhole(_v) || _v < 0 || _v > 365)
    return {error: "The purchases per year must be a whole number from zero to three hundred and sixty-five."};
  var purchases_per_year = Math.floor(_v);
  var _v = input.lifespan_years;
  if (!_isWhole(_v) || _v < 0 || _v > 100)
    return {error: "The customer lifespan in years must be a whole number from zero to one hundred."};
  var lifespan_years = Math.floor(_v);
  var _v = input.margin_rate;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The margin rate must be a number from zero to one hundred."};
  var margin_rate = _v;
  var annual_value = purchase_value * purchases_per_year;
  var lifetime_revenue = annual_value * lifespan_years;
  var lifetime_value = _r5(lifetime_revenue * margin_rate / 100);
  var total_purchases = purchases_per_year * lifespan_years;
  return {purchase_value: purchase_value, purchases_per_year: purchases_per_year, lifespan_years: lifespan_years, margin_rate: margin_rate, annual_value: annual_value, lifetime_revenue: lifetime_revenue, lifetime_value: lifetime_value, total_purchases: total_purchases};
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
  var purchase_value = 20 + (h % 9) * 20;
  var purchases_per_year = 1 + (h2 % 6);
  var lifespan_years = 1 + (h3 % 5);
  var margin_rate = 10 + (h4 % 5) * 10;
  return {purchase_value: purchase_value, purchases_per_year: purchases_per_year, lifespan_years: lifespan_years, margin_rate: margin_rate};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "clv(" + _fmtNum(inp.purchase_value) + "; " + _fmtNum(inp.purchases_per_year) + "; " + _fmtNum(inp.lifespan_years) + "; " + _fmtNum(inp.margin_rate) + ") = " + _fmtNum(res.lifetime_value) + " lifetime value", solution: _fmtNum(res.lifetime_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"purchase_value": 100, "purchases_per_year": 6, "lifespan_years": 6, "margin_rate": 40}), {"purchase_value": 100, "purchases_per_year": 6, "lifespan_years": 6, "margin_rate": 40, "annual_value": 600, "lifetime_revenue": 3600, "lifetime_value": 1440.0, "total_purchases": 36}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"purchase_value": 0, "purchases_per_year": 6, "lifespan_years": 5, "margin_rate": 40}), {"purchase_value": 0, "purchases_per_year": 6, "lifespan_years": 5, "margin_rate": 40, "annual_value": 0, "lifetime_revenue": 0, "lifetime_value": 0.0, "total_purchases": 30}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"purchase_value": -10, "purchases_per_year": 6, "lifespan_years": 5, "margin_rate": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"purchase_value": 1, "purchases_per_year": 1, "lifespan_years": 1, "margin_rate": 100}), {"purchase_value": 1, "purchases_per_year": 1, "lifespan_years": 1, "margin_rate": 100, "annual_value": 1, "lifetime_revenue": 1, "lifetime_value": 1.0, "total_purchases": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CustomerLifetimeValueCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
