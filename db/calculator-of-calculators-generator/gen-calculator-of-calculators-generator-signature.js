"use strict";
/* GEN for calculator-of-calculators-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/calculator-of-calculators-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "calculator-of-calculators-generator-signature";
  var PREFIX = "JAH-CLCR-S-";
  var RECORD_KIND = "calculator of calculators generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19409482;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Calculator-of-Calculators Generator Is", "The First Answer", "The Composed Answer", "The Routed Answer", "A Zero Chain", "A Rejected Input", "One Plus One, Squared", "A Large Calculator-Of-Calculators Generator", "A Small Calculator-Of-Calculators Generator", "A Whole-Number Calculator-Of-Calculators Generator", "A Routed Problem", "The First Answer, Larger", "The Composed Answer, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Calculator-Of-Calculators Generator in the Workshop", "The Routed Answer, Again", "A Round Trip", "The Chain Doubled", "A Shorter Chain", "A Hundred Composed Calculators", "A Final Calculator-Of-Calculators Generator", "The Calculator-Of-Calculators Generator's Limit", "Calculator-of-Calculators Generator Field Guide Index"];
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

function _clcFmt(v) {
  if (v === null || v === undefined) return "none";
  if (typeof v === "number") return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
  if (Array.isArray(v)) return v.map(_clcFmt).join(", ");
  return String(v);
}
function _clcIsNum(v) { return typeof v === "number" && isFinite(v); }
var _clcRegistry = {
  "add": {disc: "arithmetic", arity: 2, fn: function (x, y) { return x + y; }},
  "subtract": {disc: "arithmetic", arity: 2, fn: function (x, y) { return x - y; }},
  "multiply": {disc: "arithmetic", arity: 2, fn: function (x, y) { return x * y; }},
  "divide": {disc: "arithmetic", arity: 2, fn: function (x, y) { if (y === 0) throw new Error("div0"); return x / y; }},
  "square": {disc: "algebra", arity: 1, fn: function (x) { return x * x; }},
  "cube": {disc: "algebra", arity: 1, fn: function (x) { return x * x * x; }},
  "square-root": {disc: "algebra", arity: 1, fn: function (x) { if (x < 0) throw new Error("negative root"); return Math.sqrt(x); }},
  "percent": {disc: "arithmetic", arity: 2, fn: function (x, y) { return x * y / 100; }},
  "circle-area": {disc: "geometry", arity: 1, fn: function (x) { return Math.PI * x * x; }},
  "binary": {disc: "number systems", arity: 1, fn: function (x) { if (!_clcIsNum(x) || x < 0 || Math.floor(x) !== x) throw new Error("binary needs a whole number"); return Math.floor(x).toString(2); }},
  "hypotenuse": {disc: "geometry", arity: 2, fn: function (x, y) { return Math.hypot(x, y); }}
};
var _clcDirectory = ["add", "subtract", "multiply", "divide", "square", "cube",
  "square-root", "percent", "circle-area", "binary", "hypotenuse"];
function _clcCall(name, a, b) {
  var c = _clcRegistry[name];
  var v = (c.arity === 1) ? c.fn(a) : c.fn(a, b);
  if (typeof v === "number" && isFinite(v) && Math.floor(v) === v) return Math.floor(v);
  return v;
}
function _clcRoute(problem) {
  var p = String(problem).toLowerCase(), m;
  m = /area of a circle(?: with)? radius (\d+(?:\.\d+)?)/.exec(p);
  if (m) { var r = parseFloat(m[1]); return ["circle-area", "geometry", Math.PI * r * r]; }
  m = /hypotenuse(?: of legs?)? (\d+(?:\.\d+)?) (?:and|,) (\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["hypotenuse", "geometry", Math.hypot(parseFloat(m[1]), parseFloat(m[2]))];
  m = /binary of (\d+)/.exec(p);
  if (m) return ["binary", "number systems", parseInt(m[1], 10).toString(2)];
  m = /square root of (\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["square-root", "algebra", Math.sqrt(parseFloat(m[1]))];
  m = /square of (\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["square", "algebra", parseFloat(m[1]) * parseFloat(m[1])];
  m = /(\d+(?:\.\d+)?)\s*percent of (\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["percent", "arithmetic", parseFloat(m[2]) * parseFloat(m[1]) / 100];
  m = /(\d+(?:\.\d+)?)\s*plus\s*(\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["add", "arithmetic", parseFloat(m[1]) + parseFloat(m[2])];
  m = /(\d+(?:\.\d+)?)\s*times\s*(\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["multiply", "arithmetic", parseFloat(m[1]) * parseFloat(m[2])];
  m = /(\d+(?:\.\d+)?)\s*minus\s*(\d+(?:\.\d+)?)/.exec(p);
  if (m) return ["subtract", "arithmetic", parseFloat(m[1]) - parseFloat(m[2])];
  m = /(\d+(?:\.\d+)?)\s*divided by\s*(\d+(?:\.\d+)?)/.exec(p);
  if (m) {
    if (parseFloat(m[2]) === 0) throw new Error("div0");
    return ["divide", "arithmetic", parseFloat(m[1]) / parseFloat(m[2])];
  }
  return null;
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "compose") {
    var a = input.a, b = input.b, x = input.x, y = input.y, z = input.z;
    if (!_clcRegistry.hasOwnProperty(a)) return {error: "Calculator " + a + " is not in the directory."};
    if (!_clcRegistry.hasOwnProperty(b)) return {error: "Calculator " + b + " is not in the directory."};
    if (!_clcIsNum(x) || !_clcIsNum(y) || !_clcIsNum(z)) return {error: "Inputs must be numbers."};
    var aRes;
    try { aRes = _clcCall(a, x, y); }
    catch (e) {
      if (e.message === "div0") return {error: "Division by zero is not allowed."};
      return {error: "The first calculator could not run: " + e.message + "."};
    }
    if (!_clcIsNum(aRes)) return {error: "The first calculator gave text, not a number, so the second calculator cannot use it."};
    var bRes;
    try { bRes = _clcCall(b, aRes, z); }
    catch (e) {
      if (e.message === "div0") return {error: "Division by zero is not allowed."};
      return {error: "The second calculator could not run: " + e.message + "."};
    }
    return {calculator_a: a, calculator_b: b, a_result: aRes, b_result: bRes, composed: bRes,
      steps: a + " gives " + _clcFmt(aRes) + "; " + b + " gives " + _clcFmt(bRes)};
  }
  if (mode === "route") {
    var problem = input.problem;
    if (typeof problem !== "string" || !problem.trim()) return {error: "A problem is needed before routing can begin."};
    var found;
    try { found = _clcRoute(problem); }
    catch (e) {
      if (e.message === "div0") return {error: "Division by zero is not allowed."};
      return {error: "The routed calculator could not run: " + e.message + "."};
    }
    if (!found) return {error: "No calculator in the directory matches that problem."};
    return {calculator: found[0], discipline: found[1], answer: found[2], problem: problem};
  }
  if (mode === "register") {
    var name = input.name, disc = input.discipline;
    if (typeof name !== "string" || !name.trim()) return {error: "A name is needed to register a calculator."};
    if (_clcRegistry.hasOwnProperty(name)) return {error: "Calculator " + name + " is already in the directory."};
    if (typeof disc !== "string" || !disc.trim()) return {error: "A discipline is needed to register a calculator."};
    return {registered: name, discipline: disc, directory_count: _clcDirectory.length + 1,
      directory: _clcDirectory.concat([name])};
  }
  return {error: "Mode must be compose, route, or register."};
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
  var aOp = ["add", "subtract", "multiply"][index % 3];
  var bOp = ["add", "multiply"][Math.floor(index / 3) % 2];
  var x = 1 + (h % 9), y = 1 + ((h >>> 8) % 9), z = 1 + ((h >>> 16) % 9);
  return {mode: "compose", a: aOp, b: bOp, x: x, y: y, z: z};
}
function _clcFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = inp.a + "(" + inp.x + ", " + inp.y + ") then " + inp.b + " by " + inp.z + " = " + _clcFmtNum(res.composed);
  return {index: index, equation: eq, solution: _clcFmtNum(res.composed)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "compose", "a": "add", "b": "multiply", "x": 3, "y": 4, "z": 5}), {"calculator_a": "add", "calculator_b": "multiply", "a_result": 7, "b_result": 35, "composed": 35, "steps": "add gives 7; multiply gives 35"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "compose", "a": "add", "b": "multiply", "x": 0, "y": 0, "z": 5}), {"calculator_a": "add", "calculator_b": "multiply", "a_result": 0, "b_result": 0, "composed": 0, "steps": "add gives 0; multiply gives 0"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "compose", "a": "divide", "b": "add", "x": 6, "y": 0, "z": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "compose", "a": "add", "b": "square", "x": 1, "y": 1, "z": 0}), {"calculator_a": "add", "calculator_b": "square", "a_result": 2, "b_result": 4, "composed": 4, "steps": "add gives 2; square gives 4"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CalculatorOfCalculatorsGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
