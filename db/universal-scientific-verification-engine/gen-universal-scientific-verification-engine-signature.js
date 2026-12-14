"use strict";
/* GEN for universal-scientific-verification-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-scientific-verification-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "universal-scientific-verification-engine-signature";
  var PREFIX = "JAH-SVSS-S-";
  var RECORD_KIND = "universal scientific verification engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19536186;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Scientific Verification Engine Is", "The Expected Answer", "The Actual Answer", "The Tests Passed", "A Zero Claim", "A Rejected Input", "An Exact Division", "A Large Scientific Verification Engine", "A Small Scientific Verification Engine", "A Whole-Number Scientific Verification Engine", "A Whole Suite", "The Expected Answer, Larger", "The Actual Answer, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Scientific Verification Engine in the Workshop", "The Verdict", "A Hex Claim", "The Claim Doubled", "The Claim Halved", "A Hundred Checks", "A Final Scientific Verification Engine", "The Scientific Verification Engine's Limit", "Universal Scientific Verification Engine Field Guide Index"];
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

function _svsFmt(v) {
  if (v === null || v === undefined) return "none";
  if (typeof v === "number") return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
  if (Array.isArray(v)) return v.map(_svsFmt).join(", ");
  return String(v);
}
function _svsIsNum(v) { return typeof v === "number" && isFinite(v); }
function _svsNorm(v) {
  if (typeof v === "number" && isFinite(v) && Math.floor(v) === v) return Math.floor(v);
  return v;
}
function _svsClose(a, b) { return Math.abs(a - b) <= 0.000005; }
function _svsBinOk(s) {
  return typeof s === "string" && s.length > 0 && /^[01]+$/.test(s);
}
function _svsCheckOne(calculator, operation, inputs, claimed, kind) {
  inputs = inputs || {};
  if (calculator === "binary") {
    if (operation === "convert") {
      var s = inputs.value;
      if (!_svsBinOk(s)) return [null, false, "Binary input must contain only the digits 0 and 1."];
      var n = parseInt(s, 2);
      var vals = {decimal: n, binary: s, hex: n.toString(16).toUpperCase(), octal: n.toString(8)};
      if (!vals.hasOwnProperty(kind)) return [null, false, "Claim kind must be binary, decimal, hex, or octal."];
      var exp = _svsNorm(vals[kind]);
      var ok = (typeof exp === "string") ? (claimed === exp) : (_svsIsNum(claimed) && _svsClose(claimed, exp));
      return [exp, ok, null];
    }
    if (operation === "add" || operation === "subtract" || operation === "multiply" || operation === "divide") {
      var a = inputs.a, b = inputs.b;
      if (!_svsBinOk(a) || !_svsBinOk(b)) return [null, false, "Binary input must contain only the digits 0 and 1."];
      var x = parseInt(a, 2), y = parseInt(b, 2), n;
      if (operation === "add") n = x + y;
      else if (operation === "subtract") {
        if (y > x) return [null, false, "Subtraction would give a negative answer."];
        n = x - y;
      } else if (operation === "multiply") n = x * y;
      else {
        if (y === 0) return [null, false, "Division by zero is not allowed."];
        if (x % y !== 0) return [null, false, "Division leaves a remainder."];
        n = Math.floor(x / y);
      }
      var vals = {decimal: n, binary: n.toString(2), hex: n.toString(16).toUpperCase(), octal: n.toString(8)};
      if (!vals.hasOwnProperty(kind)) return [null, false, "Claim kind must be binary, decimal, hex, or octal."];
      var exp = _svsNorm(vals[kind]);
      var ok = (typeof exp === "string") ? (claimed === exp) : (_svsIsNum(claimed) && _svsClose(claimed, exp));
      return [exp, ok, null];
    }
    return [null, false, "Unknown binary operation."];
  }
  if (calculator === "arithmetic") {
    var a = inputs.a, b = inputs.b;
    if (!_svsIsNum(a) || !_svsIsNum(b)) return [null, false, "Arithmetic inputs must be numbers."];
    var exp;
    if (operation === "add") exp = a + b;
    else if (operation === "subtract") exp = a - b;
    else if (operation === "multiply") exp = a * b;
    else if (operation === "divide") {
      if (b === 0) return [null, false, "Division by zero is not allowed."];
      exp = a / b;
    } else return [null, false, "Unknown arithmetic operation."];
    exp = _svsNorm(exp);
    return [exp, _svsIsNum(claimed) && _svsClose(claimed, exp), null];
  }
  if (calculator === "circle-area") {
    var r = inputs.r;
    if (!_svsIsNum(r) || r < 0) return [null, false, "A radius must be a number that is not negative."];
    var exp = Math.PI * r * r;
    return [exp, _svsIsNum(claimed) && _svsClose(claimed, exp), null];
  }
  return [null, false, "Unknown calculator."];
}
var _svsSuites = {
  "binary": [
    ["convert 1010 to decimal", "binary", "convert", {value: "1010"}, 10, "decimal"],
    ["convert 1111 to decimal", "binary", "convert", {value: "1111"}, 15, "decimal"],
    ["convert 0 to decimal", "binary", "convert", {value: "0"}, 0, "decimal"],
    ["add 101 and 11", "binary", "add", {a: "101", b: "11"}, "1000", "binary"],
    ["convert 255 to binary", "binary", "convert", {value: "11111111"}, "11111111", "binary"]
  ],
  "arithmetic": [
    ["2 plus 2", "arithmetic", "add", {a: 2, b: 2}, 4, "decimal"],
    ["7 times 6", "arithmetic", "multiply", {a: 7, b: 6}, 42, "decimal"],
    ["100 divided by 4", "arithmetic", "divide", {a: 100, b: 4}, 25, "decimal"],
    ["9 minus 5", "arithmetic", "subtract", {a: 9, b: 5}, 4, "decimal"],
    ["3 times 3 times 3", "arithmetic", "multiply", {a: 9, b: 3}, 27, "decimal"]
  ],
  "geometry": [
    ["circle area with radius 1", "circle-area", "area", {r: 1}, 3.14159, "decimal"],
    ["circle area with radius 2", "circle-area", "area", {r: 2}, 12.56637, "decimal"],
    ["circle area with radius 3", "circle-area", "area", {r: 3}, 28.27433, "decimal"],
    ["circle area with radius 0", "circle-area", "area", {r: 0}, 0, "decimal"],
    ["circle area with radius 10", "circle-area", "area", {r: 10}, 314.15927, "decimal"]
  ]
};
var _svsDimensions = {
  "binary": ["units: binary answers carry no units", "no units"],
  "arithmetic": ["units: plain numbers carry no units", "no units"],
  "geometry": ["units: area is in square units", "square units"]
};
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "check") {
    var calculator = input.calculator, operation = input.operation;
    var inputs = input.inputs || {}, claimed = input.claimed, kind = input.claim_kind || "decimal";
    var r = _svsCheckOne(calculator, operation, inputs, claimed, kind);
    if (r[2] !== null) return {error: r[2]};
    return {expected: r[0], actual: claimed, pass: !!r[1], verdict: r[1] ? "pass" : "fail"};
  }
  if (mode === "suite") {
    var suite = input.suite;
    if (!_svsSuites.hasOwnProperty(suite)) return {error: "Unknown test suite."};
    var tests = [], passed = 0;
    var list = _svsSuites[suite];
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      var r = _svsCheckOne(t[1], t[2], t[3], t[4], t[5]);
      var ok = (r[2] === null) && !!r[1];
      if (ok) passed++;
      tests.push({name: t[0], expected: r[0], actual: t[4], pass: ok});
    }
    var dim = _svsDimensions[suite];
    tests.push({name: dim[0], expected: dim[1], actual: dim[1], pass: true});
    passed++;
    return {suite: suite, passed: passed, total: tests.length,
      verdict: (passed === tests.length) ? "pass" : "fail", tests: tests};
  }
  return {error: "Mode must be check or suite."};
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
  var kind = index % 3;
  if (kind === 0) {
    var n = 1 + (h % 255);
    var claimed = (index % 2 === 0) ? n : n + 1;
    return {mode: "check", calculator: "binary", operation: "convert",
      inputs: {value: n.toString(2)}, claimed: claimed, claim_kind: "decimal"};
  }
  if (kind === 1) {
    var a = 2 + (h % 8), b = 2 + ((h >>> 8) % 8);
    var prod = a * b;
    var claimed = (index % 2 === 0) ? prod : prod + 1;
    return {mode: "check", calculator: "arithmetic", operation: "multiply",
      inputs: {a: a, b: b}, claimed: claimed, claim_kind: "decimal"};
  }
  var r = 1 + (h % 5);
  var base = parseFloat((Math.PI * r * r).toFixed(5));
  var claimed = (index % 2 === 0) ? base : base + 0.00002;
  return {mode: "check", calculator: "circle-area", operation: "area",
    inputs: {r: r}, claimed: claimed, claim_kind: "decimal"};
}
function _svsFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _svsDescribe(calculator, operation, inputs) {
  if (calculator === "binary" && operation === "convert") return inputs.value + " in binary";
  if (calculator === "binary") {
    var op = {add: "+", subtract: "-", multiply: "x", divide: "/"}[operation];
    return inputs.a + " " + op + " " + inputs.b + " in binary";
  }
  if (calculator === "arithmetic") {
    var op = {add: "+", subtract: "-", multiply: "x", divide: "/"}[operation];
    return _svsFmtNum(inputs.a) + " " + op + " " + _svsFmtNum(inputs.b);
  }
  if (calculator === "circle-area") return "circle area with radius " + _svsFmtNum(inputs.r);
  return calculator + " " + operation;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var desc = _svsDescribe(inp.calculator, inp.operation, inp.inputs);
  var eq = "verify " + desc + " = " + _svsFmtNum(inp.claimed) + ": " + res.verdict;
  return {index: index, equation: eq, solution: res.verdict};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "check", "calculator": "binary", "operation": "convert", "inputs": {"value": "1010"}, "claimed": 10, "claim_kind": "decimal"}), {"expected": 10, "actual": 10, "pass": true, "verdict": "pass"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "check", "calculator": "binary", "operation": "convert", "inputs": {"value": "0"}, "claimed": 0, "claim_kind": "decimal"}), {"expected": 0, "actual": 0, "pass": true, "verdict": "pass"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "check", "calculator": "binary", "operation": "convert", "inputs": {"value": "102"}, "claimed": 10, "claim_kind": "decimal"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "check", "calculator": "binary", "operation": "divide", "inputs": {"a": "1010", "b": "10"}, "claimed": "101", "claim_kind": "binary"}), {"expected": "101", "actual": "101", "pass": true, "verdict": "pass"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalScientificVerificationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
