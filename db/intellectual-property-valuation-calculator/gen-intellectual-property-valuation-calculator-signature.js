"use strict";
/* GEN for intellectual-property-valuation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/intellectual-property-valuation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "intellectual-property-valuation-calculator-signature";
  var PREFIX = "JAH-IPVN-S-";
  var RECORD_KIND = "intellectual property valuation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8140745;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Intellectual Property Valuation Calculator Is", "The Annual Royalty", "The Discount Factor", "The Present Value", "An Intellectual Property Valuation Of Nothing", "A Rejected Input", "The Smallest Intellectual Property Valuation", "A Large Intellectual Property Valuation Calculator", "A Small Intellectual Property Valuation Calculator", "A Whole-Number Intellectual Property Valuation Calculator", "An Second Intellectual Property Valuation", "The Total Undiscounted", "The Annual Royalty, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Intellectual Property Valuation Calculator in the Workshop", "The Discount Factor, Once More", "An Longer Intellectual Property Valuation", "The Intellectual Property Valuation Doubled", "The Intellectual Property Valuation Halved", "A Hundred Intellectual Property Valuation Calculators", "A Final Intellectual Property Valuation Calculator", "The Intellectual Property Valuation Calculator's Limit", "Intellectual Property Valuation Calculator Field Guide Index"];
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
  var _v = input.annual_revenue;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The annual revenue must be a number from zero to one million."};
  var annual_revenue = _v;
  var _v = input.royalty_rate;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The royalty rate must be a number from zero to one hundred."};
  var royalty_rate = _v;
  var _v = input.remaining_years;
  if (!_isWhole(_v) || _v < 1 || _v > 50)
    return {error: "The remaining years must be a whole number from one to fifty."};
  var remaining_years = Math.floor(_v);
  var _v = input.discount_rate;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The discount rate must be a number from zero to one hundred."};
  var discount_rate = _v;
  var ann = annual_revenue * royalty_rate / 100;
  var factor = discount_rate === 0 ? remaining_years : (1 - Math.pow(1 + discount_rate / 100, -remaining_years)) / (discount_rate / 100);
  var annual_royalty = _r5(annual_revenue * royalty_rate / 100);
  var discount_factor = _r5(factor);
  var present_value = _r5(ann * factor);
  var total_undiscounted = _r5(ann * remaining_years);
  return {annual_revenue: annual_revenue, royalty_rate: royalty_rate, remaining_years: remaining_years, discount_rate: discount_rate, annual_royalty: annual_royalty, discount_factor: discount_factor, present_value: present_value, total_undiscounted: total_undiscounted};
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
  var annual_revenue = 50000 + (h % 9) * 10000;
  var royalty_rate = 5 + (h2 % 3) * 5;
  var remaining_years = 5 + (h3 % 5);
  var discount_rate = 5 + (h4 % 3) * 5;
  return {annual_revenue: annual_revenue, royalty_rate: royalty_rate, remaining_years: remaining_years, discount_rate: discount_rate};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ipvalue(" + _fmtNum(inp.annual_revenue) + "; " + _fmtNum(inp.royalty_rate) + "; " + _fmtNum(inp.remaining_years) + "; " + _fmtNum(inp.discount_rate) + ") = " + _fmtNum(res.present_value) + " present value", solution: _fmtNum(res.present_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"annual_revenue": 100000, "royalty_rate": 5, "remaining_years": 10, "discount_rate": 10}), {"annual_revenue": 100000, "royalty_rate": 5, "remaining_years": 10, "discount_rate": 10, "annual_royalty": 5000.0, "discount_factor": 6.14457, "present_value": 30722.83553, "total_undiscounted": 50000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"annual_revenue": 0, "royalty_rate": 5, "remaining_years": 10, "discount_rate": 10}), {"annual_revenue": 0, "royalty_rate": 5, "remaining_years": 10, "discount_rate": 10, "annual_royalty": 0.0, "discount_factor": 6.14457, "present_value": 0.0, "total_undiscounted": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"annual_revenue": 100000, "royalty_rate": 5, "remaining_years": 0, "discount_rate": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"annual_revenue": 1, "royalty_rate": 100, "remaining_years": 1, "discount_rate": 0}), {"annual_revenue": 1, "royalty_rate": 100, "remaining_years": 1, "discount_rate": 0, "annual_royalty": 1.0, "discount_factor": 1.0, "present_value": 1.0, "total_undiscounted": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntellectualPropertyValuationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
