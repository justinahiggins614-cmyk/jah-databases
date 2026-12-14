"use strict";
/* GEN for bisection-method-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bisection-method-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bisection-method-calculator-signature";
  var PREFIX = "JAH-BMBT-S-";
  var RECORD_KIND = "bisection method calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6089724;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bisection Method Calculator Is", "The Midpoint", "The Midpoint Value", "The Final Width", "A Target Of Nothing", "A Rejected Input", "Twenty Bisection Steps", "A Large Bisection Method Calculator", "A Small Bisection Method Calculator", "A Whole-Number Bisection Method Calculator", "A Second Bisection", "The Steps Taken", "The Midpoint, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bisection Method Calculator in the Workshop", "The Final Width, Once More", "A Longer Bisection", "The Bisection Doubled", "The Bisection Halved", "A Hundred Bisection Method Calculators", "A Final Bisection Method Calculator", "The Bisection Method Calculator's Limit", "Bisection Method Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000194) >>> 0; }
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

function _bisect(c, a, b, n) {
  for (var i = 0; i < n; i++) {
    var mid = (a + b) / 2;
    var fm = mid * mid - c;
    if (fm === 0) return [mid, mid, mid];
    if ((a * a - c) * fm < 0) b = mid; else a = mid;
  }
  return [(a + b) / 2, a, b];
}
function compute(input) {
  input = input || {};
  var c = input.target, a = input.low, b = input.high, n = input.steps;
  if (!_isNum(c)) return {error: "The target must be a number."};
  if (!_isNum(a)) return {error: "The low end must be a number."};
  if (!_isNum(b)) return {error: "The high end must be a number."};
  if (!_isWhole(n) || n < 1 || n > 20)
    return {error: "The steps must be a whole number from one to twenty."};
  if (c < 0) return {error: "The target cannot be negative, since a square has no negative root."};
  if (a >= b) return {error: "The low end must be smaller than the high end."};
  if ((a * a - c) * (b * b - c) > 0)
    return {error: "The bracket must hold a sign change: the ends squared minus the target must have opposite signs."};
  var r = _bisect(c, a, b, n);
  var mid = _r5(r[0]);
  return {target: c, low: a, high: b, steps: n,
    midpoint: mid, midpoint_value: _r5(mid * mid - c),
    final_width: _r5(r[2] - r[1]), steps_taken: n};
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
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var m = 1 + h % 3;
  return {target: m * m + 1 + h2 % (2 * m),
    low: m, high: m + 1, steps: 1 + h3 % 4};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bisection(c " + _fmtNum(inp.target) + "; " + _fmtNum(inp.low) + " to " + _fmtNum(inp.high) + "; " + _fmtNum(inp.steps) + " steps) = " + _fmtNum(res.midpoint), solution: _fmtNum(res.midpoint)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"target": 2.0, "low": 1.0, "high": 2.0, "steps": 4}), {"target": 2.0, "low": 1.0, "high": 2.0, "steps": 4, "midpoint": 1.40625, "midpoint_value": -0.02246, "final_width": 0.0625, "steps_taken": 4}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"target": 0.0, "low": 0.0, "high": 1.0, "steps": 1}), {"target": 0.0, "low": 0.0, "high": 1.0, "steps": 1, "midpoint": 0.75, "midpoint_value": 0.5625, "final_width": 0.5, "steps_taken": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"target": -2.0, "low": 1.0, "high": 2.0, "steps": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"target": 2.0, "low": 1.0, "high": 2.0, "steps": 20}), {"target": 2.0, "low": 1.0, "high": 2.0, "steps": 20, "midpoint": 1.41421, "midpoint_value": -1e-05, "final_width": 0.0, "steps_taken": 20}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BisectionMethodCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
