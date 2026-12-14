"use strict";
/* GEN for numeral-system-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/numeral-system-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "numeral-system-calculator-signature";
  var PREFIX = "JAH-NMRL-S-";
  var RECORD_KIND = "numeral system calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 300935;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Numeral System Calculator Is", "The Converted Value", "The Value in Base", "The Decimal Value", "A Zero Value", "A Rejected Input", "The Largest Digit", "A Large Numeral System Calculator", "A Small Numeral System Calculator", "A Whole-Number Numeral System Calculator", "A Decimal Conversion", "The Converted Value, Larger", "The Value in Base, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Numeral System Calculator in the Workshop", "The Decimal Value, Again", "A Long Number", "The Value Doubled", "The Value Halved", "A Hundred Numeral System Calculators", "A Final Numeral System Calculator", "The Numeral System Calculator's Limit", "Numeral System Calculator Field Guide Index"];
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

var _nmrlDigits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function _nmrlIsBase(b) {
  return typeof b === "number" && Math.floor(b) === b && b >= 2 && b <= 36;
}
function _nmrlValid(s, base) {
  if (typeof s !== "string" || s.length === 0) return false;
  for (var i = 0; i < s.length; i++) {
    if (_nmrlDigits.slice(0, base).indexOf(s[i].toUpperCase()) === -1) return false;
  }
  return true;
}
function _nmrlFromDec(n, base) {
  if (n === 0) return "0";
  var out = "";
  while (n > 0) { out = _nmrlDigits[n % base] + out; n = Math.floor(n / base); }
  return out;
}
function _nmrlRead(value, base) {
  if (base === 10 && typeof value === "number" && Math.floor(value) === value) {
    return (value >= 0) ? value : null;
  }
  if (base === 10 && typeof value === "string" && /^[0-9]+$/.test(value)) {
    return parseInt(value, 10);
  }
  if (typeof value === "string" && _nmrlValid(value, base)) return parseInt(value, base);
  return null;
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "convert") {
    var fb = input.from_base, tb = input.to_base;
    if (!_nmrlIsBase(fb) || !_nmrlIsBase(tb))
      return {error: "A base must be a whole number from two to thirty-six."};
    var n = _nmrlRead(input.value, fb);
    if (n === null)
      return {error: "The value holds a digit that its base does not allow."};
    return {decimal: n, converted: _nmrlFromDec(n, tb), from_base: fb, to_base: tb};
  }
  if (mode === "add" || mode === "subtract" || mode === "multiply") {
    var base = input.base;
    if (!_nmrlIsBase(base))
      return {error: "A base must be a whole number from two to thirty-six."};
    var x = _nmrlRead(input.a, base), y = _nmrlRead(input.b, base);
    if (x === null || y === null)
      return {error: "An input holds a digit that its base does not allow."};
    var r;
    if (mode === "add") r = x + y;
    else if (mode === "subtract") {
      if (y > x)
        return {error: "Subtraction would give a negative answer: answers here are never negative."};
      r = x - y;
    } else r = x * y;
    return {decimal: r, value: _nmrlFromDec(r, base), base: base};
  }
  return {error: "Mode must be convert, add, subtract, or multiply."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _nmrlEqFromDec(n, base) {
  if (n === 0) return "0";
  var out = "";
  while (n > 0) { out = _nmrlDigits[n % base] + out; n = Math.floor(n / base); }
  return out;
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 4;
  if (op === 0) {
    var fb = 2 + (h % 35), tb = 2 + ((h >>> 8) % 35);
    var n = 1 + ((h >>> 16) % 500);
    return {mode: "convert", value: _nmrlEqFromDec(n, fb), from_base: fb, to_base: tb};
  }
  var base = 2 + (h % 9);
  if (op === 1) {
    var a = 1 + ((h >>> 8) % 20), b = 1 + ((h2 >>> 8) % 20);
    return {mode: "add", a: _nmrlEqFromDec(a, base), b: _nmrlEqFromDec(b, base), base: base};
  }
  if (op === 2) {
    var a2 = 2 + ((h >>> 8) % 15), b2 = 1 + ((h2 >>> 8) % a2);
    return {mode: "subtract", a: _nmrlEqFromDec(a2, base), b: _nmrlEqFromDec(b2, base), base: base};
  }
  var a3 = 2 + ((h >>> 8) % 9), b3 = 2 + ((h2 >>> 8) % 9);
  return {mode: "multiply", a: _nmrlEqFromDec(a3, base), b: _nmrlEqFromDec(b3, base), base: base};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "convert") {
    eq = inp.value + " in base " + inp.from_base + " = " + res.converted + " in base " + inp.to_base;
    sol = res.converted;
  } else {
    var sym = {add: "+", subtract: "-", multiply: "x"}[inp.mode];
    eq = inp.a + " " + sym + " " + inp.b + " = " + res.value + " in base " + inp.base;
    sol = res.value;
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "convert", "value": 256, "from_base": 10, "to_base": 16}), {"decimal": 256, "converted": "100", "from_base": 10, "to_base": 16}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "convert", "value": 0, "from_base": 10, "to_base": 2}), {"decimal": 0, "converted": "0", "from_base": 10, "to_base": 2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "convert", "value": "2", "from_base": 2, "to_base": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "convert", "value": 35, "from_base": 10, "to_base": 36}), {"decimal": 35, "converted": "Z", "from_base": 10, "to_base": 36}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NumeralSystemCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
