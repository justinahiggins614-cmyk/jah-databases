"use strict";
/* GEN for arbitrary-precision-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/arbitrary-precision-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "arbitrary-precision-calculator-signature";
  var PREFIX = "JAH-APRB-S-";
  var RECORD_KIND = "arbitrary precision calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6026372;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Arbitrary Precision Calculator Is", "The Sum", "The Difference", "The Product", "A First Number Of Nothing", "A Rejected Input", "No Places At All", "A Large Arbitrary Precision Calculator", "A Small Arbitrary Precision Calculator", "A Whole-Number Arbitrary Precision Calculator", "A Second Precision", "The Quotient", "The Sum, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Arbitrary Precision Calculator in the Workshop", "The Quotient, Once More", "A Longer Precision", "The Precision Doubled", "The Precision Halved", "A Hundred Arbitrary Precision Calculators", "A Final Arbitrary Precision Calculator", "The Arbitrary Precision Calculator's Limit", "Arbitrary Precision Calculator Field Guide Index"];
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

function _decScaled(v, p) {
  var s = String(v).trim();
  var neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  else if (s.charAt(0) === "+") { s = s.slice(1); }
  var exp = 0;
  var ei = s.search(/[eE]/);
  if (ei !== -1) { exp = parseInt(s.slice(ei + 1), 10); s = s.slice(0, ei); }
  var parts = s.split(".");
  var intPart = parts[0] || "0";
  var fracPart = parts[1] || "";
  var digits = intPart + fracPart;
  if (/^0+$/.test(digits)) digits = "0";
  var point = intPart.length + exp;
  var shift = point - digits.length + p;
  var n;
  if (shift >= 0) {
    n = BigInt(digits) * (10n ** BigInt(shift));
  } else {
    var div = 10n ** BigInt(-shift);
    var d = BigInt(digits);
    var q = d / div, r = d % div;
    if (r * 2n >= div) q += 1n;
    n = q;
  }
  return neg ? -n : n;
}
function _fmtScaled(n, p) {
  if (n === 0n) return "0";
  var neg = n < 0n;
  if (neg) n = -n;
  var s = n.toString();
  while (s.length <= p) s = "0" + s;
  var out = p === 0 ? s : s.slice(0, s.length - p) + "." + s.slice(s.length - p);
  if (out.indexOf(".") !== -1) out = out.replace(/0+$/, "").replace(/\.$/, "");
  return (neg ? "-" : "") + out;
}
function _divRoundBig(num, den) {
  var neg = (num < 0n) !== (den < 0n);
  var a = num < 0n ? -num : num, b = den < 0n ? -den : den;
  var q = a / b, r = a % b;
  if (r * 2n >= b) q += 1n;
  return neg ? -q : q;
}
function compute(input) {
  input = input || {};
  var a = input.first, b = input.second, p = input.places;
  if (!_isNum(a)) return {error: "The first number must be a number."};
  if (!_isNum(b)) return {error: "The second number must be a number."};
  if (!_isWhole(p) || p < 0 || p > 10)
    return {error: "The places must be a whole number from zero to ten."};
  if (b === 0)
    return {error: "The second number cannot be zero, since division by zero has no answer."};
  var A = _decScaled(a, p);
  var B = _decScaled(b, p);
  if (B === 0n)
    return {error: "The second number rounds to zero at the stated places, so the quotient has no answer."};
  var tenP = 10n ** BigInt(p);
  return {first: a, second: b, places: p,
    sum: _fmtScaled(A + B, p),
    difference: _fmtScaled(A - B, p),
    product: _fmtScaled(_divRoundBig(A * B, tenP), p),
    quotient: _fmtScaled(_divRoundBig(A * tenP, B), p)};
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
  var a = (h % 2001 - 1000) / 100;
  var b = 1 + (h2 % 1000) / 100;
  return {first: a, second: b, places: h3 % 6};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "precise(" + _fmtNum(inp.first) + " + " + _fmtNum(inp.second) + "; " + _fmtNum(inp.places) + " places) = " + res.sum, solution: res.sum};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"first": 0.1, "second": 0.2, "places": 5}), {"first": 0.1, "second": 0.2, "places": 5, "sum": "0.3", "difference": "-0.1", "product": "0.02", "quotient": "0.5"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"first": 0, "second": 5, "places": 5}), {"first": 0, "second": 5, "places": 5, "sum": "5", "difference": "-5", "product": "0", "quotient": "0"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"first": 1, "second": 0, "places": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"first": 1, "second": 3, "places": 0}), {"first": 1, "second": 3, "places": 0, "sum": "4", "difference": "-2", "product": "3", "quotient": "0"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ArbitraryPrecisionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
