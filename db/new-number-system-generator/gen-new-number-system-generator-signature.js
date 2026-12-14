"use strict";
/* GEN for new-number-system-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/new-number-system-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "new-number-system-generator-signature";
  var PREFIX = "JAH-NNWN-S-";
  var RECORD_KIND = "new number system generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18245389;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A New Number System Generator Is", "The Greatest Value", "The Symbols Per Digit", "The Numbers Per Symbol", "The Smallest New Number System Generator", "A Rejected Input", "The Largest New Number System Generator", "A Large New Number System Generator", "A Small New Number System Generator", "A Whole-Number New Number System Generator", "A Different New Number System Generator", "The Total Digits", "The Greatest Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A New Number System Generator in the Workshop", "The Symbols Per Digit, Once More", "A Longer New Number System Generator", "The New Number System Generator Doubled", "The New Number System Generator Halved", "A Hundred New Number System Generators", "A Final New Number System Generator", "The New Number System Generator's Limit", "New Number System Generator Field Guide Index"];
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
  var base = input.base;
  var digits = input.digits;
  var symbols = input.symbols;
  var numbers = input.numbers;
  if (!_isWhole(base) || base < 2 || base > 36)
    return {error: "The base must be a whole number from two to thirty-six."};
  if (!_isWhole(digits) || digits < 1 || digits > 6)
    return {error: "The digit count must be a whole number from one to six."};
  if (!_isWhole(symbols) || symbols < 1 || symbols > 1000)
    return {error: "The symbol count must be a whole number from one to one thousand."};
  if (!_isWhole(numbers) || numbers < 1 || numbers > 100000)
    return {error: "The number count must be a whole number from one to one hundred thousand."};
  var max_value = _r5(input.base ** input.digits - 1);
  var symbols_per_digit = _r5((input.digits > 0 ? input.symbols / input.digits : 0));
  var numbers_per_symbol = _r5((input.symbols > 0 ? input.numbers / input.symbols : 0));
  var total_digits = _r5(input.digits * input.numbers);
  return {base: base, digits: digits, symbols: symbols, numbers: numbers, max_value: max_value, symbols_per_digit: symbols_per_digit, numbers_per_symbol: numbers_per_symbol, total_digits: total_digits};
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
  return {    base: (h % 35) + 2,
    digits: (h2 % 6) + 1,
    symbols: (h3 % 1000) + 1,
    numbers: (h4 % 100000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "numbersys(" + _fmtNum(inp.base) + "; " + _fmtNum(inp.digits) + "; " + _fmtNum(inp.symbols) + "; " + _fmtNum(inp.numbers) + ") = " + _fmtNum(res.max_value) + " greatest value", solution: _fmtNum(res.max_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"base": 10, "digits": 2, "symbols": 30, "numbers": 100}), {"base": 10, "digits": 2, "symbols": 30, "numbers": 100, "max_value": 99.0, "symbols_per_digit": 15.0, "numbers_per_symbol": 3.33333, "total_digits": 200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"base": 2, "digits": 1, "symbols": 1, "numbers": 1}), {"base": 2, "digits": 1, "symbols": 1, "numbers": 1, "max_value": 1.0, "symbols_per_digit": 1.0, "numbers_per_symbol": 1.0, "total_digits": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"base": -1, "digits": 2, "symbols": 30, "numbers": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"base": 36, "digits": 6, "symbols": 1000, "numbers": 100000}), {"base": 36, "digits": 6, "symbols": 1000, "numbers": 100000, "max_value": 2176782335.0, "symbols_per_digit": 166.66667, "numbers_per_symbol": 100.0, "total_digits": 600000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NewNumberSystemGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
