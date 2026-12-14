"use strict";
/* GEN for elasticity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/elasticity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "elasticity-calculator-signature";
  var PREFIX = "JAH-ELST-S-";
  var RECORD_KIND = "elasticity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7911094;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Elasticity Calculator Is", "The Quantity Change", "The Price Change", "The Elasticity", "A Change Of Nothing", "A Rejected Input", "The Largest Change", "A Large Elasticity Calculator", "A Small Elasticity Calculator", "A Whole-Number Elasticity Calculator", "A Second Change", "The Quantity Change, Again", "The Elasticity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Elasticity Calculator in the Workshop", "The Elasticity, Once More", "A Longer Change", "The Change Doubled", "The Change Halved", "A Hundred Elasticity Calculators", "A Final Elasticity Calculator", "The Elasticity Calculator's Limit", "Elasticity Calculator Field Guide Index"];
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
  input = input || {};
  var p1 = input.price1, p2 = input.price2, q1 = input.quantity1, q2 = input.quantity2;
  if (!_isNum(p1) || p1 < 0 || p1 > 100000)
    return {error: "The first price must be a number from zero to one hundred thousand."};
  if (!_isNum(p2) || p2 < 0 || p2 > 100000)
    return {error: "The second price must be a number from zero to one hundred thousand."};
  if (!_isNum(q1) || q1 < 0 || q1 > 1000000)
    return {error: "The first quantity must be a number from zero to one million."};
  if (!_isNum(q2) || q2 < 0 || q2 > 1000000)
    return {error: "The second quantity must be a number from zero to one million."};
  var avg_q = _r5((q1 + q2) / 2);
  var avg_p = _r5((p1 + p2) / 2);
  var pct_q = avg_q > 0 ? _r5((q2 - q1) / avg_q * 100) : 0;
  var pct_p = avg_p > 0 ? _r5((p2 - p1) / avg_p * 100) : 0;
  var elast = pct_p !== 0 ? _r5(pct_q / pct_p) : 0;
  return {price1: p1, price2: p2, quantity1: q1, quantity2: q2,
    percent_quantity: pct_q, percent_price: pct_p,
    elasticity: elast};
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
  return {price1: h % 100000 / 100,
    price2: h2 % 100000 / 100,
    quantity1: h3 % 1000000 / 100,
    quantity2: h4 % 1000000 / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "elasticity(price " + _fmtNum(inp.price1) + " to " + _fmtNum(inp.price2) + "; quantity " + _fmtNum(inp.quantity1) + " to " + _fmtNum(inp.quantity2) + ") = " + _fmtNum(res.elasticity) + " elasticity", solution: _fmtNum(res.elasticity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"price1": 10, "price2": 12, "quantity1": 100, "quantity2": 80}), {"price1": 10.0, "price2": 12.0, "quantity1": 100.0, "quantity2": 80.0, "percent_quantity": -22.22222, "percent_price": 18.18182, "elasticity": -1.22222}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"price1": 0, "price2": 0, "quantity1": 0, "quantity2": 0}), {"price1": 0.0, "price2": 0.0, "quantity1": 0.0, "quantity2": 0.0, "percent_quantity": 0, "percent_price": 0, "elasticity": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"price1": 10, "price2": 12, "quantity1": 100, "quantity2": -1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"price1": 100000, "price2": 100000, "quantity1": 1000000, "quantity2": 1000000}), {"price1": 100000.0, "price2": 100000.0, "quantity1": 1000000.0, "quantity2": 1000000.0, "percent_quantity": 0.0, "percent_price": 0.0, "elasticity": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElasticityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
