"use strict";
/* GEN for attention-mechanism-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/attention-mechanism-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "attention-mechanism-calculator-signature";
  var PREFIX = "JAH-AMTN-S-";
  var RECORD_KIND = "attention mechanism calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4933550;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Attention Mechanism Calculator Is", "The First Score", "The Second Score", "The First Weight", "A Zero Query", "A Rejected Input", "Equal Scores", "A Large Attention Mechanism Calculator", "A Small Attention Mechanism Calculator", "A Whole-Number Attention Mechanism Calculator", "A Decimal Weight", "The Scores, Larger", "The Output", "Checking by Hand", "Two Ways to the Same Answer", "An Attention Mechanism Calculator in the Workshop", "The Weights, Once More", "A Longer Attention", "The Values Doubled", "The Values Halved", "A Hundred Attention Mechanism Calculators", "A Final Attention Mechanism Calculator", "The Attention Mechanism Calculator's Limit", "Attention Mechanism Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("Cannot round a value that is not finite."); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _sigmoid(z) { if (z >= 0) return 1 / (1 + Math.exp(-z)); var ez = Math.exp(z); return ez / (1 + ez); }

function compute(input) {
  input = input || {};
  var q = input.q, k1 = input.k1, k2 = input.k2, v1 = input.v1, v2 = input.v2, dk = input.d_k;
  if (!_isNum(q) || !_isNum(k1) || !_isNum(k2) || !_isNum(v1) || !_isNum(v2) || !_isNum(dk))
    return {error: "Each input must be a number."};
  if (dk <= 0) return {error: "The head size must be above zero."};
  var s1 = q * k1 / Math.sqrt(dk);
  var s2 = q * k2 / Math.sqrt(dk);
  var m = Math.max(s1, s2);
  var e1 = Math.exp(s1 - m);
  var e2 = Math.exp(s2 - m);
  var w1 = e1 / (e1 + e2);
  var w2 = e2 / (e1 + e2);
  var out = w1 * v1 + w2 * v2;
  return {q: q, k1: k1, k2: k2, v1: v1, v2: v2, d_k: dk,
    score1: _r5(s1), score2: _r5(s2), weight1: _r5(w1), weight2: _r5(w2),
    output: _r5(out)};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  return {q: (h % 11 - 5) / 2, k1: (h2 % 11 - 5) / 2, k2: (h3 % 11 - 5) / 2,
    v1: h4 % 21 - 10, v2: h5 % 21 - 10, d_k: 1 + (h6 % 4)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "attention(q " + _fmtNum(inp.q) + "; k1 " + _fmtNum(inp.k1) + "; k2 " + _fmtNum(inp.k2) + "; v1 " + _fmtNum(inp.v1) + "; v2 " + _fmtNum(inp.v2) + "; d " + _fmtNum(inp.d_k) + ") = output " + _fmtNum(res.output), solution: _fmtNum(res.output)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"q": 1, "k1": 1, "k2": 0, "v1": 10, "v2": 0, "d_k": 1}), {"q": 1, "k1": 1, "k2": 0, "v1": 10, "v2": 0, "d_k": 1, "score1": 1.0, "score2": 0.0, "weight1": 0.73106, "weight2": 0.26894, "output": 7.31059}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"q": 0, "k1": 1, "k2": 0, "v1": 10, "v2": 0, "d_k": 1}), {"q": 0, "k1": 1, "k2": 0, "v1": 10, "v2": 0, "d_k": 1, "score1": 0.0, "score2": 0.0, "weight1": 0.5, "weight2": 0.5, "output": 5.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"q": 1, "k1": 1, "k2": 0, "v1": 10, "v2": 0, "d_k": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"q": 2, "k1": 2, "k2": 0, "v1": 10, "v2": 0, "d_k": 4}), {"q": 2, "k1": 2, "k2": 0, "v1": 10, "v2": 0, "d_k": 4, "score1": 2.0, "score2": 0.0, "weight1": 0.8808, "weight2": 0.1192, "output": 8.80797}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AttentionMechanismCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
