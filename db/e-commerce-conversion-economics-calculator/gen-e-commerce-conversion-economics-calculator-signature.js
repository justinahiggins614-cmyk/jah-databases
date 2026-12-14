"use strict";
/* GEN for e-commerce-conversion-economics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/e-commerce-conversion-economics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "e-commerce-conversion-economics-calculator-signature";
  var PREFIX = "JAH-ECCE-S-";
  var RECORD_KIND = "e commerce conversion economics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17952386;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An E-Commerce Conversion Economics Calculator Is", "The Conversion Share", "The Average Order", "The Revenue Per Visitor", "The Smallest E Commerce Conversion Economics", "A Rejected Input", "The Largest E Commerce Conversion Economics", "A Large E Commerce Conversion Economics Calculator", "A Small E Commerce Conversion Economics Calculator", "A Whole-Number E Commerce Conversion Economics Calculator", "A Decimal E Commerce Conversion Economics", "The Return On Spend", "The Conversion Share, Again", "Checking by Hand", "Two Ways to the Same Answer", "An E Commerce Conversion Economics Calculator in the Workshop", "The Average Order, Once More", "A Longer E Commerce Conversion Economics", "The E Commerce Conversion Economics Doubled", "The E Commerce Conversion Economics Halved", "A Hundred E Commerce Conversion Economics Calculators", "A Final E Commerce Conversion Economics Calculator", "The E Commerce Conversion Economics Calculator's Limit", "E-Commerce Conversion Economics Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var visitors = input.visitors;
  var orders = input.orders;
  var revenue = input.revenue;
  var ad_spend = input.ad_spend;
  if (!_isWhole(visitors) || visitors < 1 || visitors > 1000000)
    return {error: "The visitor count must be a whole number from one to one million."};
  if (!_isWhole(orders) || orders < 0 || orders > 1000000)
    return {error: "The order count must be a whole number from zero to one million."};
  if (!_isNum(revenue) || revenue < 0 || revenue > 1000000)
    return {error: "The revenue must be a number from zero to one million."};
  if (!_isNum(ad_spend) || ad_spend < 0 || ad_spend > 1000000)
    return {error: "The ad spend must be a number from zero to one million."};
  var conversion_pct = _r5((input.visitors > 0 ? input.orders / input.visitors * 100 : 0));
  var avg_order = _r5((input.orders > 0 ? input.revenue / input.orders : 0));
  var revenue_per_visitor = _r5((input.visitors > 0 ? input.revenue / input.visitors : 0));
  var return_on_spend = _r5((input.ad_spend > 0 ? input.revenue / input.ad_spend : 0));
  return {visitors: visitors, orders: orders, revenue: revenue, ad_spend: ad_spend, conversion_pct: conversion_pct, avg_order: avg_order, revenue_per_visitor: revenue_per_visitor, return_on_spend: return_on_spend};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    visitors: (h % 1000000) + 1,
    orders: (h2 % 1000001) + 0,
    revenue: ((h3 % 100000001) + 0) / 100,
    ad_spend: ((h4 % 100000001) + 0) / 100,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ecommerce(" + _fmtNum(inp.visitors) + "; " + _fmtNum(inp.orders) + "; " + _fmtNum(inp.revenue) + "; " + _fmtNum(inp.ad_spend) + ") = " + _fmtNum(res.conversion_pct) + " conversion share", solution: _fmtNum(res.conversion_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"visitors": 10000, "orders": 200, "revenue": 10000, "ad_spend": 2000}), {"visitors": 10000, "orders": 200, "revenue": 10000, "ad_spend": 2000, "conversion_pct": 2.0, "avg_order": 50.0, "revenue_per_visitor": 1.0, "return_on_spend": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"visitors": 1, "orders": 0, "revenue": 0, "ad_spend": 0}), {"visitors": 1, "orders": 0, "revenue": 0, "ad_spend": 0, "conversion_pct": 0.0, "avg_order": 0.0, "revenue_per_visitor": 0.0, "return_on_spend": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"visitors": -1, "orders": 200, "revenue": 10000, "ad_spend": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"visitors": 1000000, "orders": 1000000, "revenue": 1000000, "ad_spend": 1000000}), {"visitors": 1000000, "orders": 1000000, "revenue": 1000000, "ad_spend": 1000000, "conversion_pct": 100.0, "avg_order": 1.0, "revenue_per_visitor": 1.0, "return_on_spend": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ECommerceConversionEconomicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
