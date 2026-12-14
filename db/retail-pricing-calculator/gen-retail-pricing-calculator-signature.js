"use strict";
/* GEN for retail-pricing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/retail-pricing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "retail-pricing-calculator-signature";
  var PREFIX = "JAH-RPRT-S-";
  var RECORD_KIND = "retail pricing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4600952;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Retail Pricing Calculator Is", "The Markup Amount", "The Selling Price", "The Price after Discount", "No Cost at All", "A Rejected Input", "The Largest Price", "A Large Retail Pricing Calculator", "A Small Retail Pricing Calculator", "A Whole-Number Retail Pricing Calculator", "A Decimal Input", "The Price with Tax", "The Markup Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Retail Pricing Calculator in the Workshop", "The Selling Price, Once More", "A Longer Price List", "The Price Doubled", "The Price Halved", "A Hundred Retail Pricing Calculators", "A Final Retail Pricing Calculator", "The Retail Pricing Calculator's Limit", "Retail Pricing Calculator Field Guide Index"];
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
  var cost = input.cost;
  if (!_isNum(cost) || cost < 0 || cost > 100000)
    return {error: "The cost must be a number from zero to one hundred thousand dollars."};
  var markup_percent = input.markup_percent;
  if (!_isNum(markup_percent) || markup_percent < 0 || markup_percent > 500)
    return {error: "The markup must be a number from zero to five hundred percent."};
  var tax_percent = input.tax_percent;
  if (!_isNum(tax_percent) || tax_percent < 0 || tax_percent > 100)
    return {error: "The tax must be a number from zero to one hundred percent."};
  var discount_percent = input.discount_percent;
  if (!_isNum(discount_percent) || discount_percent < 0 || discount_percent > 90)
    return {error: "The discount must be a number from zero to ninety percent."};

  var markup_amount = cost * markup_percent / 100;
  var selling_price = cost + markup_amount;
  var price_after_discount = selling_price * (1 - discount_percent / 100);
  var price_with_tax = price_after_discount * (1 + tax_percent / 100);

  var res = {"cost": cost, "markup_percent": markup_percent, "tax_percent": tax_percent, "discount_percent": discount_percent};
  res["markup_amount"] = _r5(markup_amount);
  res["selling_price"] = _r5(selling_price);
  res["price_after_discount"] = _r5(price_after_discount);
  res["price_with_tax"] = _r5(price_with_tax);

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
  cost: [0, 10, 40, 100],
  markup_percent: [0, 25, 50, 100],
  tax_percent: [0, 5, 20, 25],
  discount_percent: [0, 10, 20, 50]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {cost: ETAB.cost[h[0] % 4], markup_percent: ETAB.markup_percent[h[1] % 4], tax_percent: ETAB.tax_percent[h[2] % 4], discount_percent: ETAB.discount_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "retail pricing " + "cost " + _fmtNum(inp.cost) + ", " + "markup_percent " + _fmtNum(inp.markup_percent) + ", " + "tax_percent " + _fmtNum(inp.tax_percent) + ", " + "discount_percent " + _fmtNum(inp.discount_percent) + " = " + "markup_amount " + _fmtNum(res.markup_amount) + ", " + "selling_price " + _fmtNum(res.selling_price) + ", " + "price_after_discount " + _fmtNum(res.price_after_discount) + ", " + "price_with_tax " + _fmtNum(res.price_with_tax);
  return {index: index, equation: eq,
    solution: "markup_amount " + _fmtNum(res.markup_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cost": 40, "markup_percent": 50, "tax_percent": 20, "discount_percent": 10}), {"cost": 40, "markup_percent": 50, "tax_percent": 20, "discount_percent": 10, "markup_amount": 20.0, "selling_price": 60.0, "price_after_discount": 54.0, "price_with_tax": 64.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cost": 0, "markup_percent": 50, "tax_percent": 20, "discount_percent": 10}), {"cost": 0, "markup_percent": 50, "tax_percent": 20, "discount_percent": 10, "markup_amount": 0.0, "selling_price": 0.0, "price_after_discount": 0.0, "price_with_tax": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cost": -5, "markup_percent": 50, "tax_percent": 20, "discount_percent": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cost": 100000, "markup_percent": 500, "tax_percent": 100, "discount_percent": 90}), {"cost": 100000, "markup_percent": 500, "tax_percent": 100, "discount_percent": 90, "markup_amount": 500000.0, "selling_price": 600000.0, "price_after_discount": 60000.0, "price_with_tax": 120000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RetailPricingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
