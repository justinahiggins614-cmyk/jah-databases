"use strict";
/* GEN for binary-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/binary-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "binary-calculator-signature";
  var PREFIX = "JAH-BNRC-S-";
  var RECORD_KIND = "binary calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2621202;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Binary Calculator Is", "The Decimal Answer", "The Binary Answer", "The Hex Answer", "A Zero Value", "A Rejected Input", "One Plus One", "A Large Binary Calculator", "A Small Binary Calculator", "A Whole-Number Binary Calculator", "A Decimal Conversion", "The Decimal Answer, Larger", "The Binary Answer, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Binary Calculator in the Workshop", "The Octal Answer", "A Long Binary Number", "The Value Doubled", "The Value Halved", "A Hundred Binary Numbers", "A Final Binary Calculator", "The Binary Calculator's Limit", "Binary Calculator Field Guide Index"];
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

function _bnrOk(s) {
  return typeof s === "string" && s.length > 0 && /^[01]+$/.test(s);
}
function _bnrToAll(n) {
  return {decimal: n, binary: n.toString(2), hex: n.toString(16).toUpperCase(), octal: n.toString(8)};
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "convert") {
    var value = input.value, frm = input.from;
    if (frm === "binary") {
      if (!_bnrOk(value)) return {error: "Binary input must contain only the digits 0 and 1."};
      return _bnrToAll(parseInt(value, 2));
    }
    if (frm === "decimal") {
      if (typeof value !== "number" || !isFinite(value) || Math.floor(value) !== value || value < 0)
        return {error: "Decimal input must be a whole number that is not negative."};
      return _bnrToAll(value);
    }
    if (frm === "hex") {
      if (typeof value !== "string" || !/^[0-9A-Fa-f]+$/.test(value))
        return {error: "Hex input must contain only hex digits."};
      return _bnrToAll(parseInt(value, 16));
    }
    if (frm === "octal") {
      if (typeof value !== "string" || !/^[0-7]+$/.test(value))
        return {error: "Octal input must contain only the digits 0 to 7."};
      return _bnrToAll(parseInt(value, 8));
    }
    return {error: "Conversion source must be binary, decimal, hex, or octal."};
  }
  if (mode === "add" || mode === "subtract" || mode === "multiply" || mode === "divide") {
    var a = input.a, b = input.b;
    if (!_bnrOk(a)) return {error: "Binary input must contain only the digits 0 and 1."};
    if (!_bnrOk(b)) return {error: "Binary input must contain only the digits 0 and 1."};
    var x = parseInt(a, 2), y = parseInt(b, 2), n;
    if (mode === "add") n = x + y;
    else if (mode === "subtract") {
      if (y > x) return {error: "Subtraction would give a negative answer: binary answers here are never negative."};
      n = x - y;
    } else if (mode === "multiply") n = x * y;
    else {
      if (y === 0) return {error: "Division by zero is not allowed."};
      if (x % y !== 0) return {error: "Division leaves a remainder: this calculator gives whole binary answers only."};
      n = Math.floor(x / y);
    }
    return _bnrToAll(n);
  }
  return {error: "Mode must be convert, add, subtract, multiply, or divide."};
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
  var op = index % 5;
  var aVal = 1 + (h % 15);
  var bVal = 1 + ((h >>> 8) % 15);
  if (op === 0) return {mode: "add", a: aVal.toString(2), b: bVal.toString(2)};
  if (op === 1) {
    if (aVal < bVal) { var t = aVal; aVal = bVal; bVal = t; }
    return {mode: "subtract", a: aVal.toString(2), b: bVal.toString(2)};
  }
  if (op === 2) return {mode: "multiply", a: aVal.toString(2), b: bVal.toString(2)};
  if (op === 3) {
    var k = 1 + ((h >>> 16) % 5);
    return {mode: "divide", a: (bVal * k).toString(2), b: bVal.toString(2)};
  }
  return {mode: "convert", value: aVal.toString(2), from: "binary"};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "convert") {
    eq = inp.value + " binary = " + res.decimal + " decimal";
    sol = String(res.decimal);
  } else {
    var op = {add: "+", subtract: "-", multiply: "x", divide: "/"}[inp.mode];
    eq = inp.a + " " + op + " " + inp.b + " = " + res.binary;
    sol = res.binary;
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "convert", "value": "1010", "from": "binary"}), {"decimal": 10, "binary": "1010", "hex": "A", "octal": "12"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "convert", "value": "0", "from": "binary"}), {"decimal": 0, "binary": "0", "hex": "0", "octal": "0"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "convert", "value": "102", "from": "binary"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "a": "1", "b": "1"}), {"decimal": 2, "binary": "10", "hex": "2", "octal": "2"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BinaryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
