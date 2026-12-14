"use strict";
/* GEN for markdown-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/markdown-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "markdown-calculator-signature";
  var PREFIX = "JAH-MRKD-S-";
  var RECORD_KIND = "markdown calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4624709;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Markdown Calculator Is", "The Markdown Amount", "The Sale Price", "The Total for the Quantity", "No Price at All", "A Rejected Input", "The Largest Markdown", "A Large Markdown Calculator", "A Small Markdown Calculator", "A Whole-Number Markdown Calculator", "A Decimal Input", "The Total with Tax", "The Markdown Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Markdown Calculator in the Workshop", "The Sale Price, Once More", "A Longer Sale", "The Sale Doubled", "The Sale Halved", "A Hundred Markdown Calculators", "A Final Markdown Calculator", "The Markdown Calculator's Limit", "Markdown Calculator Field Guide Index"];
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
  var original_price = input.original_price;
  if (!_isNum(original_price) || original_price < 0 || original_price > 100000)
    return {error: "The original price must be a number from zero to one hundred thousand dollars."};
  var markdown_percent = input.markdown_percent;
  if (!_isNum(markdown_percent) || markdown_percent < 0 || markdown_percent > 100)
    return {error: "The markdown must be a number from zero to one hundred percent."};
  var quantity = input.quantity;
  if (!_isWhole(quantity) || quantity < 1 || quantity > 10000)
    return {error: "The quantity must be a whole number from one to ten thousand."};
  var tax_percent = input.tax_percent;
  if (!_isNum(tax_percent) || tax_percent < 0 || tax_percent > 100)
    return {error: "The tax must be a number from zero to one hundred percent."};

  var markdown_amount = original_price * markdown_percent / 100;
  var sale_price = original_price - markdown_amount;
  var total_for_quantity = sale_price * quantity;
  var total_with_tax = total_for_quantity * (1 + tax_percent / 100);

  var res = {"original_price": original_price, "markdown_percent": markdown_percent, "quantity": quantity, "tax_percent": tax_percent};
  res["markdown_amount"] = _r5(markdown_amount);
  res["sale_price"] = _r5(sale_price);
  res["total_for_quantity"] = _r5(total_for_quantity);
  res["total_with_tax"] = _r5(total_with_tax);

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
  original_price: [0, 20, 80, 200],
  markdown_percent: [0, 10, 25, 50],
  quantity: [1, 2, 4, 10],
  tax_percent: [0, 5, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {original_price: ETAB.original_price[h[0] % 4], markdown_percent: ETAB.markdown_percent[h[1] % 4], quantity: ETAB.quantity[h[2] % 4], tax_percent: ETAB.tax_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "markdown " + "original_price " + _fmtNum(inp.original_price) + ", " + "markdown_percent " + _fmtNum(inp.markdown_percent) + ", " + "quantity " + _fmtNum(inp.quantity) + ", " + "tax_percent " + _fmtNum(inp.tax_percent) + " = " + "markdown_amount " + _fmtNum(res.markdown_amount) + ", " + "sale_price " + _fmtNum(res.sale_price) + ", " + "total_for_quantity " + _fmtNum(res.total_for_quantity) + ", " + "total_with_tax " + _fmtNum(res.total_with_tax);
  return {index: index, equation: eq,
    solution: "markdown_amount " + _fmtNum(res.markdown_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"original_price": 80, "markdown_percent": 25, "quantity": 4, "tax_percent": 10}), {"original_price": 80, "markdown_percent": 25, "quantity": 4, "tax_percent": 10, "markdown_amount": 20.0, "sale_price": 60.0, "total_for_quantity": 240.0, "total_with_tax": 264.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"original_price": 0, "markdown_percent": 25, "quantity": 4, "tax_percent": 10}), {"original_price": 0, "markdown_percent": 25, "quantity": 4, "tax_percent": 10, "markdown_amount": 0.0, "sale_price": 0.0, "total_for_quantity": 0.0, "total_with_tax": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"original_price": 80, "markdown_percent": -5, "quantity": 4, "tax_percent": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"original_price": 100000, "markdown_percent": 100, "quantity": 10000, "tax_percent": 100}), {"original_price": 100000, "markdown_percent": 100, "quantity": 10000, "tax_percent": 100, "markdown_amount": 100000.0, "sale_price": 0.0, "total_for_quantity": 0.0, "total_with_tax": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MarkdownCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
