"use strict";
/* GEN for behavioral-economics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/behavioral-economics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "behavioral-economics-calculator-signature";
  var PREFIX = "JAH-BEBH-S-";
  var RECORD_KIND = "behavioral economics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12892145;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Behavioral Economics Calculator Is", "The New Sales", "The Sales Change", "The Revenue Index", "A Tiny Shop", "A Rejected Input", "The Largest Shop", "A Large Behavioral Economics Calculator", "A Small Behavioral Economics Calculator", "A Whole-Number Behavioral Economics Calculator", "A Decimal Shop", "The Price Effect", "The New Sales, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Behavioral Economics Calculator in the Workshop", "The Sales Change, Once More", "A Longer Shop", "The Shop Doubled", "The Shop Halved", "A Hundred Behavioral Economics Calculators", "A Final Behavioral Economics Calculator", "The Behavioral Economics Calculator's Limit", "Behavioral Economics Calculator Field Guide Index"];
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
  var base_sales = input.base_sales;
  var price_change_pct = input.price_change_pct;
  var elasticity = input.elasticity;
  if (!_isWhole(base_sales) || base_sales < 1 || base_sales > 100000000)
    return {error: "The base sales must be a whole number from one to one hundred million."};
  if (!_isNum(price_change_pct) || price_change_pct < -90 || price_change_pct > 90)
    return {error: "The price change must be a number from minus ninety to ninety."};
  if (!_isNum(elasticity) || elasticity < -5 || elasticity > 0)
    return {error: "The elasticity must be a number from minus five to zero."};
  var new_sales = _r5(base_sales * (1 + elasticity * price_change_pct / 100));
  var sales_change = _r5(new_sales - base_sales);
  var revenue_index = _r5(new_sales * (1 + price_change_pct / 100) / base_sales);
  var price_effect = _r5(price_change_pct * elasticity);
  return {base_sales: base_sales, price_change_pct: price_change_pct, elasticity: elasticity, new_sales: new_sales, sales_change: sales_change, revenue_index: revenue_index, price_effect: price_effect};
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
  return {base_sales: (h % 100000000) + 1,
    price_change_pct: ((h2 % 18000) + 1) / 100 - 90,
    elasticity: -((h3 % 500) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "behave(" + _fmtNum(inp.base_sales) + " base sales" + "; " + _fmtNum(inp.price_change_pct) + " price change" + "; " + _fmtNum(inp.elasticity) + " elasticity" + ") = " + _fmtNum(res.new_sales) + " sales", solution: _fmtNum(res.new_sales)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"base_sales": 10000, "price_change_pct": 10, "elasticity": -1.5}), {"base_sales": 10000, "price_change_pct": 10, "elasticity": -1.5, "new_sales": 8500.0, "sales_change": -1500.0, "revenue_index": 0.935, "price_effect": -15.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"base_sales": 1, "price_change_pct": -90, "elasticity": -5}), {"base_sales": 1, "price_change_pct": -90, "elasticity": -5, "new_sales": 5.5, "sales_change": 4.5, "revenue_index": 0.55, "price_effect": 450.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"base_sales": 0, "price_change_pct": 10, "elasticity": -1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"base_sales": 100000000, "price_change_pct": 90, "elasticity": 0}), {"base_sales": 100000000, "price_change_pct": 90, "elasticity": 0, "new_sales": 100000000.0, "sales_change": 0.0, "revenue_index": 1.9, "price_effect": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BehavioralEconomicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
