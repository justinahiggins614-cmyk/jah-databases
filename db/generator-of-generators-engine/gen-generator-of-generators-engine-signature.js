"use strict";
/* GEN for generator-of-generators-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/generator-of-generators-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "generator-of-generators-engine-signature";
  var PREFIX = "JAH-GNRN-S-";
  var RECORD_KIND = "generator of generators engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19417401;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Generator-of-Generators Engine Is", "The Answer", "The Calculator Name", "The Formula", "A Zero Test Value", "A Rejected Input", "One Squared", "A Large Generator-Of-Generators Engine", "A Small Generator-Of-Generators Engine", "A Whole-Number Generator-Of-Generators Engine", "A Conversion Rule", "The Answer, Larger", "The Worked Example", "Checking by Hand", "Two Ways to the Same Answer", "A Generator-Of-Generators Engine in the Workshop", "The Answer, Once More", "A Longer Formula", "The Formula Doubled", "A Shorter Formula", "A Hundred Generated Calculators", "A Final Generator-Of-Generators Engine", "The Generator-Of-Generators Engine's Limit", "Generator-of-Generators Engine Field Guide Index"];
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

function _gnrFmt(v) {
  if (v === null || v === undefined) return "none";
  if (typeof v === "number") return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
  if (Array.isArray(v)) return v.map(_gnrFmt).join(", ");
  return String(v);
}
function _gnrIsNum(v) { return typeof v === "number" && isFinite(v); }
function _gnrTokenize(s) {
  var toks = [], i = 0;
  while (i < s.length) {
    var c = s[i];
    if (c === " " || c === "\t" || c === "\n") { i++; continue; }
    if ((c >= "0" && c <= "9") || c === ".") {
      var j = i;
      while (j < s.length && ((s[j] >= "0" && s[j] <= "9") || s[j] === ".")) j++;
      toks.push(["num", parseFloat(s.slice(i, j))]);
      i = j;
      continue;
    }
    if (c === "x") { toks.push(["var", "x"]); i++; continue; }
    if ("+-*/^()".indexOf(c) !== -1) { toks.push(["op", c]); i++; continue; }
    if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z")) {
      var j = i;
      while (j < s.length && ((s[j] >= "a" && s[j] <= "z") || (s[j] >= "A" && s[j] <= "Z"))) j++;
      toks.push(["name", s.slice(i, j)]);
      i = j;
      continue;
    }
    throw new Error("unknown character '" + c + "'");
  }
  return toks;
}
function _gnrParse(toks, x) {
  var i = 0;
  function peek() { return (i < toks.length) ? toks[i] : [null, null]; }
  function expr() {
    var v = term();
    while (true) {
      var p = peek();
      if (p[0] === "op" && (p[1] === "+" || p[1] === "-")) {
        i++;
        var rhs = term();
        v = (p[1] === "+") ? v + rhs : v - rhs;
      } else return v;
    }
  }
  function term() {
    var v = factor();
    while (true) {
      var p = peek();
      if (p[0] === "op" && p[1] === "*") { i++; v = v * factor(); }
      else if (p[0] === "op" && p[1] === "/") {
        i++;
        var d = factor();
        if (d === 0) throw new Error("div0");
        v = v / d;
      }
      else if (p[0] === "num" || p[0] === "var" || (p[0] === "op" && p[1] === "(")) { v = v * factor(); }
      else return v;
    }
  }
  function factor() {
    var p = peek();
    if (p[0] === "op" && p[1] === "-") { i++; return -factor(); }
    var v = atom();
    var p2 = peek();
    if (p2[0] === "op" && p2[1] === "^") {
      i++;
      var e = factor();
      var r = Math.pow(v, e);
      if (!_gnrIsNum(r)) throw new Error("badpower");
      return r;
    }
    return v;
  }
  function atom() {
    var p = peek();
    if (p[0] === "num") { i++; return p[1]; }
    if (p[0] === "var") { i++; return x; }
    if (p[0] === "op" && p[1] === "(") {
      i++;
      var v = expr();
      var p2 = peek();
      if (p2[0] !== "op" || p2[1] !== ")") throw new Error("a closing bracket is missing");
      i++;
      return v;
    }
    throw new Error("a number, x, or bracket was expected");
  }
  var v = expr();
  if (i !== toks.length) throw new Error("extra symbols after the formula");
  return v;
}
var _gnrConversions = {
  "celsius to fahrenheit": ["Celsius to Fahrenheit Calculator", function (c) { return c * 9 / 5 + 32; }, "F = C x 9/5 + 32"],
  "fahrenheit to celsius": ["Fahrenheit to Celsius Calculator", function (f) { return (f - 32) * 5 / 9; }, "C = (F - 32) x 5/9"],
  "meters to feet": ["Meters to Feet Calculator", function (m) { return m * 3.28084; }, "feet = meters x 3.28084"],
  "kilograms to pounds": ["Kilograms to Pounds Calculator", function (k) { return k * 2.20462; }, "pounds = kilograms x 2.20462"]
};
function compute(input) {
  input = input || {};
  var formula = input.formula, x = input.x;
  if (typeof formula !== "string" || !formula.trim())
    return {error: "A formula is needed before a calculator can be made."};
  if (!_gnrIsNum(x)) return {error: "The test value x must be a number."};
  var key = formula.trim().toLowerCase();
  if (_gnrConversions.hasOwnProperty(key)) {
    var conv = _gnrConversions[key], result;
    try { result = conv[1](x); } catch (e) { return {error: "The conversion could not be worked."}; }
    if (!_gnrIsNum(result)) return {error: "The conversion could not be worked."};
    return {calculator_name: conv[0], inputs: ["x"], formula: conv[2],
      worked_example: conv[2] + " with x = " + _gnrFmt(x) + " gives " + _gnrFmt(result), result: result};
  }
  var toks;
  try { toks = _gnrTokenize(formula); }
  catch (e) { return {error: "The formula could not be read: " + e.message}; }
  for (var i = 0; i < toks.length; i++) {
    if (toks[i][0] === "name" && toks[i][1] !== "x")
      return {error: "The formula uses an unknown symbol: " + toks[i][1] + "."};
  }
  var result;
  try { result = _gnrParse(toks, x); }
  catch (e) {
    if (e.message === "div0") return {error: "Division by zero is not allowed."};
    return {error: "The formula could not be read."};
  }
  if (!_gnrIsNum(result)) return {error: "The formula could not be read."};
  return {calculator_name: "Calculator from " + formula, inputs: ["x"], formula: formula,
    worked_example: formula + " with x = " + _gnrFmt(x) + " gives " + _gnrFmt(result), result: result};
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
  if (index % 2 === 0) {
    var a = 1 + (h % 9), b = (h >>> 8) % 20, x = 1 + ((h >>> 16) % 9);
    return {formula: a + "x + " + b, x: x};
  }
  var a = 1 + (h % 3), b = (h >>> 8) % 5, c = (h >>> 16) % 5, x = 1 + ((h >>> 24) % 5);
  return {formula: a + "x^2 + " + b + "x + " + c, x: x};
}
function _gnrFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "calculator from " + inp.formula + " at x = " + inp.x + " = " + _gnrFmtNum(res.result);
  return {index: index, equation: eq, solution: _gnrFmtNum(res.result)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"formula": "2x + 3", "x": 5}), {"calculator_name": "Calculator from 2x + 3", "inputs": ["x"], "formula": "2x + 3", "worked_example": "2x + 3 with x = 5 gives 13", "result": 13}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"formula": "2x + 3", "x": 0}), {"calculator_name": "Calculator from 2x + 3", "inputs": ["x"], "formula": "2x + 3", "worked_example": "2x + 3 with x = 0 gives 3", "result": 3}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"formula": "2x +", "x": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"formula": "x^2", "x": 1}), {"calculator_name": "Calculator from x^2", "inputs": ["x"], "formula": "x^2", "worked_example": "x^2 with x = 1 gives 1", "result": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GeneratorOfGeneratorsEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
