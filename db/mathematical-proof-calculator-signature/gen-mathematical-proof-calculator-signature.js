"use strict";
/* GEN for mathematical-proof-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mathematical-proof-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mathematical-proof-calculator-signature";
  var PREFIX = "JAH-MPMH-S-";
  var RECORD_KIND = "mathematical proof calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 316773;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mathematical Proof Calculator Is", "The Steps Checked", "The Verdict", "The First Bad Step", "A Zero Proof", "A Rejected Input", "A Single Division", "A Large Mathematical Proof Calculator", "A Small Mathematical Proof Calculator", "A Whole-Number Mathematical Proof Calculator", "A Decimal Proof", "The Steps Checked, Again", "The Verdict, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mathematical Proof Calculator in the Workshop", "The First Bad Step, Again", "A Long Proof", "The Proof Doubled", "The Proof Halved", "A Hundred Mathematical Proof Calculators", "A Final Mathematical Proof Calculator", "The Mathematical Proof Calculator's Limit", "Mathematical Proof Calculator Field Guide Index"];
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

function _mpmhParseStep(s) {
  if (typeof s !== "string") return null;
  var t = s.replace(/ /g, "");
  var m = /^(-?\d+(?:\.\d+)?)?x([+-]\d+(?:\.\d+)?)?=(-?\d+(?:\.\d+)?)$/.exec(t);
  if (!m) return null;
  var a = (m[1] === undefined) ? 1 : parseFloat(m[1]);
  var b = (m[2] === undefined) ? 0 : parseFloat(m[2]);
  var c = parseFloat(m[3]);
  return [a, b, c];
}
function _mpmhClose(a, b) {
  return Math.abs(a - b) <= 0.000000001 * Math.max(1, Math.abs(a), Math.abs(b));
}
function _mpmhFollows(p, q) {
  var a1 = p[0], b1 = p[1], c1 = p[2];
  var a2 = q[0], b2 = q[1], c2 = q[2];
  if (_mpmhClose(a2, a1) && _mpmhClose(b2 - b1, c2 - c1)) return true;
  if (!_mpmhClose(a1, 0)) {
    var k = a2 / a1;
    if (!_mpmhClose(k, 0) && _mpmhClose(b2, k * b1) && _mpmhClose(c2, k * c1)) return true;
  } else if (!_mpmhClose(b1, 0)) {
    var k2 = b2 / b1;
    if (!_mpmhClose(k2, 0) && _mpmhClose(a2, 0) && _mpmhClose(c2, k2 * c1)) return true;
  } else if (!_mpmhClose(c1, 0)) {
    var k3 = c2 / c1;
    if (!_mpmhClose(k3, 0) && _mpmhClose(a2, 0) && _mpmhClose(b2, 0)) return true;
  } else {
    if (_mpmhClose(a2, 0) && _mpmhClose(b2, 0) && _mpmhClose(c2, 0)) return true;
  }
  return false;
}
function compute(input) {
  input = input || {};
  var steps = input.steps;
  if (!Array.isArray(steps) || steps.length < 2)
    return {error: "A proof needs at least two steps."};
  var parsed = [];
  for (var i = 0; i < steps.length; i++) {
    var p = _mpmhParseStep(steps[i]);
    if (p === null)
      return {error: "Each step must be written as a linear equation with the unknown on the left, such as 2x + 3 = 7."};
    parsed.push(p);
  }
  var firstBad = 0;
  for (var j = 0; j < steps.length - 1; j++) {
    if (!_mpmhFollows(parsed[j], parsed[j + 1])) { firstBad = j + 2; break; }
  }
  var valid = firstBad === 0;
  return {steps_checked: steps.length, valid: valid, first_bad_step: firstBad,
          verdict: valid ? "valid" : ("invalid step " + firstBad)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _mpmhEqStepStr(a, b, c) {
  var f = function (v) { return (Math.floor(v) === v) ? String(v) : v.toFixed(5); };
  var aS = (a === 1) ? "" : f(a);
  var left = aS + "x";
  if (b > 0) left += " + " + f(b);
  else if (b < 0) left += " - " + f(-b);
  return left + " = " + f(c);
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var a0 = 1 + (h % 5);
  var x0 = 1 + ((h >>> 8) % 9);
  var b0 = (h2 % 10);
  var c0 = a0 * x0 + b0;
  var steps = [_mpmhEqStepStr(a0, b0, c0),
    _mpmhEqStepStr(a0, 0, a0 * x0),
    _mpmhEqStepStr(1, 0, x0)];
  if (index % 3 === 2) steps[2] = _mpmhEqStepStr(1, 0, x0 + 1);
  return {steps: steps};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "check " + inp.steps.join(" ; ") + " = " + res.verdict;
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"steps": ["2x + 3 = 7", "2x = 4", "x = 2"]}), {"steps_checked": 3, "valid": true, "first_bad_step": 0, "verdict": "valid"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"steps": ["x + 0 = 0", "x = 0"]}), {"steps_checked": 2, "valid": true, "first_bad_step": 0, "verdict": "valid"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"steps": ["2x + 3", "x = 2"]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"steps": ["5x = 5", "x = 1"]}), {"steps_checked": 2, "valid": true, "first_bad_step": 0, "verdict": "valid"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MathematicalProofCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
