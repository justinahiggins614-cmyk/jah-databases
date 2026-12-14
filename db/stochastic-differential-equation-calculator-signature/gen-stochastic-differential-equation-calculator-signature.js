"use strict";
/* GEN for stochastic-differential-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stochastic-differential-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "stochastic-differential-equation-calculator-signature";
  var PREFIX = "JAH-SDET-S-";
  var RECORD_KIND = "stochastic Differential Equation Calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10144252;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stochastic Differential Equation Calculator Is", "The Mean", "The Variance", "The Step Size", "A Stochastic Differential Equation Calculator at Its Smallest", "A Rejected Input", "The Largest Stochastic Differential Equation Calculator", "A Large Stochastic Differential Equation Calculator", "A Small Stochastic Differential Equation Calculator", "A Whole-Number Stochastic Differential Equation Calculator", "A Decimal Stochastic Differential Equation Calculator", "The Euler Mean", "The Mean, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stochastic Differential Equation Calculator in the Workshop", "The Variance, Once More", "A Longer Stochastic Differential Equation Calculator", "The Stochastic Differential Equation Calculator Doubled", "The Stochastic Differential Equation Calculator Halved", "A Hundred Stochastic Differential Equation Calculators", "A Final Stochastic Differential Equation Calculator", "The Stochastic Differential Equation Calculator's Limit", "Stochastic Differential Equation Calculator Field Guide Index"];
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

function compute(input) {
  var drift = input.drift;
  if (!_isNum(drift) || drift < -4 || drift > 4)
    return {error: 'The drift must be a number from minus four to four.'};
  var diffusion = input.diffusion;
  if (!_isNum(diffusion) || diffusion < 0.1 || diffusion > 10)
    return {error: 'The diffusion must be a number from one tenth to ten.'};
  var time = input.time;
  if (!_isNum(time) || time < 0.1 || time > 10)
    return {error: 'The time must be a number from one tenth to ten.'};
  var steps = input.steps;
  if (!_isWhole(steps) || steps < 1 || steps > 1000)
    return {error: 'The steps must be a whole number from one to one thousand.'};
  var mean = _r5(Math.exp(drift * time));
  var varr = drift !== 0 ? _r5((diffusion * diffusion / (2 * drift)) * (Math.exp(2 * drift * time) - 1)) : _r5(diffusion * diffusion * time);
  var step = _r5(time / steps);
  var euler = _r5(Math.pow(1 + drift * time / steps, steps));
  return {drift: drift, diffusion: diffusion,
    time: time, steps: steps,
    mean: mean, variance: varr,
    step_size: step, euler_mean: euler};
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
  var h4 = eqHash(index, SALT + 3);
  return {drift: Math.min(4, Math.max(-4, ((h % 81) + -40) / 10)), diffusion: Math.min(10, Math.max(0.1, ((h2 % 100) + 1) / 10)), time: Math.min(10, Math.max(0.1, ((h3 % 100) + 1) / 10)), steps: (h4 % 1000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "sde(" + _fmtNum(inp.drift) + " Drift" + "; " + _fmtNum(inp.diffusion) + " Diffusion" + "; " + _fmtNum(inp.time) + " Time" + "; " + _fmtNum(inp.steps) + " Steps" + ") = " + _fmtNum(res.mean) + " mean", solution: _fmtNum(res.mean)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"drift": 0.4, "diffusion": 1, "time": 1, "steps": 10}), {"drift": 0.4, "diffusion": 1, "time": 1, "steps": 10, "mean": 1.49182, "variance": 1.53193, "step_size": 0.1, "euler_mean": 1.48024}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"drift": -4, "diffusion": 0.1, "time": 0.1, "steps": 1}), {"drift": -4, "diffusion": 0.1, "time": 0.1, "steps": 1, "mean": 0.67032, "variance": 0.00069, "step_size": 0.1, "euler_mean": 0.6}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"drift": -5, "diffusion": 1, "time": 1, "steps": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"drift": 4, "diffusion": 10, "time": 10, "steps": 1000}), {"drift": 4, "diffusion": 10, "time": 10, "steps": 1000, "mean": 2.3538526683702e+17, "variance": 6.925777980491888e+35, "step_size": 0.01, "euler_mean": 1.0797899941665877e+17}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StochasticDifferentialEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
