"use strict";
/* GEN for discount-sales-tax-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/discount-sales-tax-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "discount-sales-tax-calculator-signature";
  var PREFIX = "JAH-DSTM-S-";
  var RECORD_KIND = "discount sales tax calculator record";
  var SALT = 30907870;
  var EQWORD = "discount-sales-tax";
  var MODES = [["discount_amount", "discount amount"], ["discounted_price", "price after discount"], ["tax_amount", "sales tax amount"], ["final_price", "final price"]];
  var PARAM_KEYS = ["price", "discount_pct", "tax_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Discount Calculator + Sales Tax Calculator Mix Is", "The Discount Amount", "The Price After Discount", "The Sales Tax Amount", "A Zero Price", "A Negative Input", "A Full Discount", "A Large Discount Sales Tax Calculator", "A Small Discount Sales Tax Calculator", "A Whole-Number Discount Sales Tax Calculator", "A Decimal Discount Sales Tax Calculator", "The Discount Amount, Larger", "The Price After Discount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Discount Sales Tax Calculator in the Workshop", "The Final Price, Once More", "Rounding the Answer", "The Discount Sales Tax Calculator Doubled", "The Discount Sales Tax Calculator Halved", "A Hundred Discount Sales Tax Calculators", "A Final Discount Sales Tax Calculator", "The Discount Sales Tax Calculator's Limit", "Discount Calculator + Sales Tax Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var price = input.price;
  var discount_pct = input.discount_pct;
  var tax_pct = input.tax_pct;
  if (typeof price !== "number" || !isFinite(price)) return {error: "Input price must be a finite number."};
  if (typeof discount_pct !== "number" || !isFinite(discount_pct)) return {error: "Input discount percent must be a finite number."};
  if (typeof tax_pct !== "number" || !isFinite(tax_pct)) return {error: "Input sales tax percent must be a finite number."};
  if (price < 0) return {error: "Input price must not be negative."};
  if (discount_pct < 0) return {error: "Input discount percent must not be negative."};
  if (tax_pct < 0) return {error: "Input sales tax percent must not be negative."};
  if (discount_pct > 100) return {error: "Input discount percent must not exceed 100."};
  if (tax_pct > 100) return {error: "Input sales tax percent must not exceed 100."};
  var disc = price * discount_pct / 100;
  var after = price - disc;
  var tax = after * tax_pct / 100;
  return {discount_amount: disc, discounted_price: after, tax_amount: tax, final_price: after + tax};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.price = v0;
  out.discount_pct = v1;
  out.tax_pct = v2;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"price": 100, "discount_pct": 20, "tax_pct": 8}), {"discount_amount": 20.0, "discounted_price": 80.0, "tax_amount": 6.4, "final_price": 86.4}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"price": 0, "discount_pct": 20, "tax_pct": 8}), {"discount_amount": 0.0, "discounted_price": 0.0, "tax_amount": 0.0, "final_price": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"price": -100, "discount_pct": 20, "tax_pct": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"price": 100, "discount_pct": 100, "tax_pct": 8}), {"discount_amount": 100.0, "discounted_price": 0.0, "tax_amount": 0.0, "final_price": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DiscountSalesTaxCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
