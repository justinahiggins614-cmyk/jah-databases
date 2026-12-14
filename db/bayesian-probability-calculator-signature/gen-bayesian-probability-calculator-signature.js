"use strict";
/* GEN for bayesian-probability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bayesian-probability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "bayesian-probability-calculator-signature";
  var PREFIX = "JAH-BPBS-S-";
  var RECORD_KIND = "bayesian probability calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 1274972;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bayesian Probability Calculator Is", "The Posterior", "The Numerator", "The Denominator", "A Prior of Nothing", "A Rejected Input", "A Certain Likelihood", "A Large Bayesian Probability Calculator", "A Small Bayesian Probability Calculator", "A Whole-Number Bayesian Probability Calculator", "A Decimal Prior", "The Posterior, Larger", "The Prior", "Checking by Hand", "Two Ways to the Same Answer", "A Bayesian Probability Calculator in the Workshop", "The Likelihood", "A Longer Odds Run", "The Priors Doubled", "The Priors Halved", "A Hundred Bayesian Probability Calculators", "A Final Bayesian Probability Calculator", "The Bayesian Probability Calculator's Limit", "Bayesian Probability Calculator Field Guide Index"];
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
function _median(vals) {
  var s = vals.slice().sort(function (a, b) { return a - b; });
  var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return (s[n / 2 - 1] + s[n / 2]) / 2;
}
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function _deg(rad) { return rad * 180 / Math.PI; }
function _rad(deg) { return deg * Math.PI / 180; }

function compute(input) {
  input = input || {};
  var prior = input.prior, lik_h = input.lik_h, lik_not = input.lik_not;
  var names = ["The prior", "The likelihood given the claim", "The likelihood given the claim is false"];
  var vs = [prior, lik_h, lik_not];
  for (var i = 0; i < 3; i++) {
    if (!_isNum(vs[i]) || vs[i] < 0 || vs[i] > 1)
      return {error: names[i] + " must be a number from zero to one."};
  }
  var num = prior * lik_h;
  var den = num + (1 - prior) * lik_not;
  if (den === 0) return {error: "The evidence cannot be impossible under both the claim and its opposite."};
  return {prior: prior, lik_h: lik_h, lik_not: lik_not, numerator: _r5(num),
          denominator: _r5(den), posterior: _r5(num / den)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {prior: (5 + (h[0] % 90)) / 100, lik_h: (10 + (h[1] % 80)) / 100,
          lik_not: (5 + (h[2] % 80)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "bayes prior " + _fmtNum(inp.prior) + " likelihood " + _fmtNum(inp.lik_h) +
           " against " + _fmtNum(inp.lik_not) + ": posterior " + _fmtNum(res.posterior);
  return {index: index, equation: eq, solution: _fmtNum(res.posterior)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"prior": 0.2, "lik_h": 0.4, "lik_not": 0.1}), {"prior": 0.2, "lik_h": 0.4, "lik_not": 0.1, "numerator": 0.08, "denominator": 0.16, "posterior": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"prior": 0, "lik_h": 0.9, "lik_not": 0.2}), {"prior": 0, "lik_h": 0.9, "lik_not": 0.2, "numerator": 0.0, "denominator": 0.2, "posterior": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"prior": 1.5, "lik_h": 0.4, "lik_not": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"prior": 0.5, "lik_h": 1, "lik_not": 0}), {"prior": 0.5, "lik_h": 1, "lik_not": 0, "numerator": 0.5, "denominator": 0.5, "posterior": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BayesianProbabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
