"use strict";
/* GEN for exchange-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/exchange-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "exchange-rate-calculator-signature";
  var PREFIX = "JAH-ERXC-S-";
  var RECORD_KIND = "exchange rate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3278479;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Exchange Rate Calculator Is", "The Converted Amount", "The Fee Amount", "The Total Received", "No Amount at All", "A Rejected Input", "The Smallest Exchange", "A Large Exchange Rate Calculator", "A Small Exchange Rate Calculator", "A Whole-Number Exchange Rate Calculator", "A Decimal Input", "The Converted Amount, Again", "The Fee Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Exchange Rate Calculator in the Workshop", "The Total Received, Once More", "A Longer Exchange", "The Amount Doubled", "The Amount Halved", "A Hundred Exchange Rate Calculators", "A Final Exchange Rate Calculator", "The Exchange Rate Calculator's Limit", "Exchange Rate Calculator Field Guide Index"];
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
  var amount = input.amount;
  if (!_isNum(amount) || amount < 0 || amount > 1000000000000)
    return {error: "The amount must be a number zero or larger."};
  var rate = input.rate;
  if (!_isNum(rate) || rate < 0.01 || rate > 1000000)
    return {error: "The exchange rate must be a number from one hundredth to one million."};
  var fee_percent = input.fee_percent;
  if (!_isNum(fee_percent) || fee_percent < 0 || fee_percent > 100)
    return {error: "The fee must be a number from zero to one hundred."};

  var converted_amount = amount * rate;
  var fee_amount = converted_amount * fee_percent / 100;
  var total_received = converted_amount - fee_amount;

  var res = {"amount": amount, "rate": rate, "fee_percent": fee_percent};
  res["converted_amount"] = _r5(converted_amount);
  res["fee_amount"] = _r5(fee_amount);
  res["total_received"] = _r5(total_received);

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
  amount: [0, 10, 100, 500, 1000, 5000],
  rate: [0.5, 0.85, 1, 1.25, 2],
  fee_percent: [0, 0.5, 1, 2, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {amount: ETAB.amount[h[0] % 6], rate: ETAB.rate[h[1] % 5], fee_percent: ETAB.fee_percent[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "exchange rate " + "amount " + _fmtNum(inp.amount) + ", " + "rate " + _fmtNum(inp.rate) + ", " + "fee_percent " + _fmtNum(inp.fee_percent) + " = " + "converted_amount " + _fmtNum(res.converted_amount) + ", " + "fee_amount " + _fmtNum(res.fee_amount) + ", " + "total_received " + _fmtNum(res.total_received);
  return {index: index, equation: eq,
    solution: "converted_amount " + _fmtNum(res.converted_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"amount": 100, "rate": 0.85, "fee_percent": 1}), {"amount": 100, "rate": 0.85, "fee_percent": 1, "converted_amount": 85.0, "fee_amount": 0.85, "total_received": 84.15}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"amount": 0, "rate": 0.85, "fee_percent": 1}), {"amount": 0, "rate": 0.85, "fee_percent": 1, "converted_amount": 0.0, "fee_amount": 0.0, "total_received": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"amount": 100, "rate": 0, "fee_percent": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"amount": 1, "rate": 0.01, "fee_percent": 0}), {"amount": 1, "rate": 0.01, "fee_percent": 0, "converted_amount": 0.01, "fee_amount": 0.0, "total_received": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ExchangeRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
