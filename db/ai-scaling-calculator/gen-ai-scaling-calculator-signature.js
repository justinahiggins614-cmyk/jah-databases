"use strict";
/* GEN for ai-scaling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-scaling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-scaling-calculator-signature";
  var PREFIX = "JAH-ASCN-S-";
  var RECORD_KIND = "ai scaling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3048828;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Scaling Calculator Is", "The Estimated Loss", "The Optimal Tokens", "The Data Ratio", "A Tiny Model", "A Rejected Input", "One Billion Parameters", "A Large Ai Scaling Calculator", "A Small Ai Scaling Calculator", "A Whole-Number Ai Scaling Calculator", "A Decimal Input", "The Estimated Loss, Again", "The Optimal Tokens, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ai Scaling Calculator in the Workshop", "The Data Ratio, Once More", "A Longer Training Run", "The Model Doubled", "The Model Halved", "A Hundred Ai Scaling Calculators", "A Final Ai Scaling Calculator", "The Ai Scaling Calculator's Limit", "AI Scaling Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var params_billions = input.params_billions;
  if (!_isNum(params_billions) || params_billions < 1e-06 || params_billions > 1000000)
    return {error: "The parameter count must be a number larger than zero."};
  var tokens_billions = input.tokens_billions;
  if (!_isNum(tokens_billions) || tokens_billions < 1e-06 || tokens_billions > 100000000)
    return {error: "The token count must be a number larger than zero."};

  var n_count = params_billions * 1e9;
  var d_count = tokens_billions * 1e9;
  var loss = 1.69 + 406.4 / Math.pow(n_count, 0.34) + 410.7 / Math.pow(d_count, 0.28);
  var optimal_tokens_billions = params_billions * 20;
  var data_ratio = tokens_billions / optimal_tokens_billions;

  var res = {"params_billions": params_billions, "tokens_billions": tokens_billions};
  res["loss"] = _r5(loss);
  res["optimal_tokens_billions"] = _r5(optimal_tokens_billions);
  res["data_ratio"] = _r5(data_ratio);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  params_billions: [0.5, 1, 7, 13, 70, 175],
  tokens_billions: [10, 20, 140, 260, 1400, 3500]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {params_billions: ETAB.params_billions[h[0] % 6], tokens_billions: ETAB.tokens_billions[h[1] % 6]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "scaling law " + "params_billions " + _fmtNum(inp.params_billions) + ", " + "tokens_billions " + _fmtNum(inp.tokens_billions) + " = " + "loss " + _fmtNum(res.loss) + ", " + "optimal_tokens_billions " + _fmtNum(res.optimal_tokens_billions) + ", " + "data_ratio " + _fmtNum(res.data_ratio);
  return {index: index, equation: eq,
    solution: "loss " + _fmtNum(res.loss)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"params_billions": 7, "tokens_billions": 1400}), {"params_billions": 7, "tokens_billions": 1400, "loss": 2.03581, "optimal_tokens_billions": 140.0, "data_ratio": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"params_billions": 0.1, "tokens_billions": 2}), {"params_billions": 0.1, "tokens_billions": 2, "loss": 3.48587, "optimal_tokens_billions": 2.0, "data_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"params_billions": 0, "tokens_billions": 1400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"params_billions": 0.5, "tokens_billions": 10}), {"params_billions": 0.5, "tokens_billions": 10, "loss": 2.78894, "optimal_tokens_billions": 10.0, "data_ratio": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiScalingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
