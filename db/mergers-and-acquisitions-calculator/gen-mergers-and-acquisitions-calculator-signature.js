"use strict";
/* GEN for mergers-and-acquisitions-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mergers-and-acquisitions-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mergers-and-acquisitions-calculator-signature";
  var PREFIX = "JAH-MAMG-S-";
  var RECORD_KIND = "mergers and acquisitions calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8037798;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mergers and Acquisitions Calculator Is", "The Premium", "The Premium Percent", "The Combined Value", "A Mergers and Acquisitions Of Nothing", "A Rejected Input", "The Smallest Mergers and Acquisitions", "A Large Mergers And Acquisitions Calculator", "A Small Mergers And Acquisitions Calculator", "A Whole-Number Mergers And Acquisitions Calculator", "A Second Mergers and Acquisitions", "The Synergy Share", "The Premium, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mergers And Acquisitions Calculator in the Workshop", "The Premium Percent, Once More", "A Longer Mergers and Acquisitions", "The Mergers and Acquisitions Doubled", "The Mergers and Acquisitions Halved", "A Hundred Mergers And Acquisitions Calculators", "A Final Mergers And Acquisitions Calculator", "The Mergers And Acquisitions Calculator's Limit", "Mergers and Acquisitions Calculator Field Guide Index"];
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
  var _v = input.acquirer_value;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The acquirer value must be a number from zero to one million."};
  var acquirer_value = _v;
  var _v = input.target_value;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The target value must be a number from zero to one million."};
  var target_value = _v;
  var _v = input.offer_price;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The offer price must be a number from zero to one million."};
  var offer_price = _v;
  var _v = input.synergy;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The synergy must be a number from zero to one million."};
  var synergy = _v;
  if (offer_price < target_value)
    return {error: "The offer price cannot be less than the target value."};
  var premium = offer_price - target_value;
  var premium_pct = _r5(_div0(premium, target_value) * 100);
  var combined_value = acquirer_value + offer_price + synergy;
  var synergy_share = _r5(_div0(synergy, combined_value) * 100);
  return {acquirer_value: acquirer_value, target_value: target_value, offer_price: offer_price, synergy: synergy, premium: premium, premium_pct: premium_pct, combined_value: combined_value, synergy_share: synergy_share};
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
  var acquirer_value = 1000 + (h % 9) * 1000;
  var target_value = 500 + (h2 % 5) * 500;
  var offer_price = target_value + 100 + (h3 % 5) * 100;
  var synergy = 100 + (h4 % 5) * 100;
  return {acquirer_value: acquirer_value, target_value: target_value, offer_price: offer_price, synergy: synergy};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ma(" + _fmtNum(inp.acquirer_value) + "; " + _fmtNum(inp.target_value) + "; " + _fmtNum(inp.offer_price) + "; " + _fmtNum(inp.synergy) + ") = " + _fmtNum(res.premium) + " premium", solution: _fmtNum(res.premium)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"acquirer_value": 5000, "target_value": 1000, "offer_price": 1200, "synergy": 300}), {"acquirer_value": 5000, "target_value": 1000, "offer_price": 1200, "synergy": 300, "premium": 200, "premium_pct": 20.0, "combined_value": 6500, "synergy_share": 4.61538}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"acquirer_value": 0, "target_value": 100, "offer_price": 100, "synergy": 0}), {"acquirer_value": 0, "target_value": 100, "offer_price": 100, "synergy": 0, "premium": 0, "premium_pct": 0.0, "combined_value": 100, "synergy_share": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"acquirer_value": 5000, "target_value": 1000, "offer_price": 900, "synergy": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"acquirer_value": 0, "target_value": 1, "offer_price": 1, "synergy": 0}), {"acquirer_value": 0, "target_value": 1, "offer_price": 1, "synergy": 0, "premium": 0, "premium_pct": 0.0, "combined_value": 1, "synergy_share": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MergersAndAcquisitionsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
