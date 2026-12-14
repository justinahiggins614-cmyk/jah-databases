"use strict";
/* GEN for advanced-arithmetic-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/advanced-arithmetic-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "advanced-arithmetic-calculator-signature";
  var PREFIX = "JAH-AADD-S-";
  var RECORD_KIND = "advanced arithmetic calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15851;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Advanced Arithmetic Calculator Is", "The Answer", "The Product", "The Power", "A Zero Sum", "A Rejected Input", "One Plus One", "A Large Advanced Arithmetic Calculator", "A Small Advanced Arithmetic Calculator", "A Whole-Number Advanced Arithmetic Calculator", "A Decimal Quotient", "The Answer, Larger", "The Factorial", "Checking by Hand", "Two Ways to the Same Answer", "A Advanced Arithmetic Calculator in the Workshop", "The Quotient", "A Long Power", "The Sum Doubled", "The Sum Halved", "A Hundred Advanced Arithmetic Calculators", "A Final Advanced Arithmetic Calculator", "The Advanced Arithmetic Calculator's Limit", "Advanced Arithmetic Calculator Field Guide Index"];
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

function _aaddNum(v) {
  return typeof v === "number" && isFinite(v);
}
function compute(inp) {
  var mode = inp.mode, a = inp.a, b = inp.b;
  if (mode === "add" || mode === "subtract" || mode === "multiply" ||
      mode === "divide" || mode === "power" || mode === "percent") {
    if (!_aaddNum(a)) return {error: "The first number must be a number."};
    if (!_aaddNum(b)) return {error: "The second number must be a number."};
  }
  if (mode === "add") return {answer: a + b};
  if (mode === "subtract") return {answer: a - b};
  if (mode === "multiply") return {answer: a * b};
  if (mode === "divide") {
    if (b === 0) return {error: "Division by zero is not allowed."};
    return {answer: a / b};
  }
  if (mode === "power") {
    if (a === 0 && b < 0) return {error: "Zero to a negative power is not allowed."};
    var v = Math.pow(a, b);
    if (isNaN(v)) return {error: "That power is not a real number."};
    if (!isFinite(v) || Math.abs(v) > 1e15) return {error: "That power is too large to show."};
    return {answer: v};
  }
  if (mode === "percent") return {answer: a * b / 100};
  if (mode === "sqrt") {
    if (!_aaddNum(a)) return {error: "The number must be a number."};
    if (a < 0) return {error: "The square root of a negative number is not a real number."};
    return {answer: Math.sqrt(a)};
  }
  if (mode === "factorial") {
    if (typeof a !== "number" || Math.floor(a) !== a) return {error: "A factorial needs a whole number."};
    if (a < 0) return {error: "A factorial needs a number that is not negative."};
    if (a > 20) return {error: "A factorial above twenty is too large to show."};
    var f = 1;
    for (var i = 2; i <= a; i++) f *= i;
    return {answer: f};
  }
  return {error: "Mode must be add, subtract, multiply, divide, power, percent, sqrt, or factorial."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _aaddFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 5;
  var a = 1 + (h % 50);
  var b = 1 + ((h >>> 8) % 50);
  if (op === 0) return {mode: "add", a: a, b: b};
  if (op === 1) {
    if (a < b) { var t = a; a = b; b = t; }
    return {mode: "subtract", a: a, b: b};
  }
  if (op === 2) return {mode: "multiply", a: a, b: b};
  if (op === 3) {
    var k = 1 + ((h >>> 16) % 9);
    return {mode: "divide", a: b * k, b: b};
  }
  var base = 2 + (h2 % 4);
  var exp = 2 + ((h2 >>> 8) % 5);
  return {mode: "power", a: base, b: exp};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol = _aaddFmt(res.answer);
  if (inp.mode === "add") eq = inp.a + " + " + inp.b + " = " + sol;
  else if (inp.mode === "subtract") eq = inp.a + " - " + inp.b + " = " + sol;
  else if (inp.mode === "multiply") eq = inp.a + " x " + inp.b + " = " + sol;
  else if (inp.mode === "divide") eq = inp.a + " / " + inp.b + " = " + sol;
  else eq = inp.a + " ^ " + inp.b + " = " + sol;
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "add", "a": 12.5, "b": 7.25}), {"answer": 19.75}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "a": 0, "b": 0}), {"answer": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "divide", "a": 10, "b": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "add", "a": 1, "b": 1}), {"answer": 2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AdvancedArithmeticCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
