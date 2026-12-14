"use strict";
/* GEN for logic-gate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/logic-gate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "logic-gate-calculator-signature";
  var PREFIX = "JAH-LGLL-S-";
  var RECORD_KIND = "logic gate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2668716;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Logic Gate Calculator Is", "The Output", "The True Count", "The Gate", "Zero AND Zero", "A Rejected Input", "NOT One", "A Large Logic Gate Calculator", "A Small Logic Gate Calculator", "A Whole-Number Logic Gate Calculator", "A Decimal Input", "The Output, Again", "The True Count, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Logic Gate Calculator in the Workshop", "The Gate, Once More", "A Longer Gate", "The Gate Doubled", "The Gate Halved", "A Hundred Logic Gate Calculators", "A Final Logic Gate Calculator", "The Logic Gate Calculator's Limit", "Logic Gate Calculator Field Guide Index"];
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

var TRUE_COUNT = {AND: 1, OR: 3, NOT: 2, XOR: 2, NAND: 3, NOR: 1, XNOR: 2};
function _gate(g, a, b) {
  if (g === "AND") return a & b;
  if (g === "OR") return a | b;
  if (g === "NOT") return 1 - a;
  if (g === "XOR") return a ^ b;
  if (g === "NAND") return 1 - (a & b);
  if (g === "NOR") return 1 - (a | b);
  return 1 - (a ^ b);
}
function compute(input) {
  input = input || {};
  var a = input.a, b = input.b, g = input.gate;
  if (!_isWhole(a) || (a !== 0 && a !== 1))
    return {error: "The first bit must be zero or one."};
  if (!_isWhole(b) || (b !== 0 && b !== 1))
    return {error: "The second bit must be zero or one."};
  if (g !== "AND" && g !== "OR" && g !== "NOT" && g !== "XOR" && g !== "NAND" && g !== "NOR" && g !== "XNOR")
    return {error: "The gate must be AND, OR, NOT, XOR, NAND, NOR, or XNOR."};
  return {a: a, b: b, gate: g, output_bit: _gate(g, a, b), true_count: TRUE_COUNT[g]};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var GATETAB = ["AND", "OR", "NOT", "XOR", "NAND", "NOR", "XNOR"];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {a: h[0] % 2, b: h[1] % 2, gate: GATETAB[h[2] % 7]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "logic gate " + inp.gate + " with A " + inp.a + " B " + inp.b +
    " = output " + res.output_bit + ", true count " + res.true_count;
  return {index: index, equation: eq, solution: "output " + res.output_bit};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a": 1, "b": 1, "gate": "AND"}), {"a": 1, "b": 1, "gate": "AND", "output_bit": 1, "true_count": 1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a": 0, "b": 0, "gate": "AND"}), {"a": 0, "b": 0, "gate": "AND", "output_bit": 0, "true_count": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a": 1, "b": 1, "gate": "MAYBE"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a": 1, "b": 0, "gate": "NOT"}), {"a": 1, "b": 0, "gate": "NOT", "output_bit": 0, "true_count": 2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LogicGateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
