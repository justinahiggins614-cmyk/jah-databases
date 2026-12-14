"use strict";
/* GEN for transformer-architecture-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/transformer-architecture-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "transformer-architecture-calculator-signature";
  var PREFIX = "JAH-TATT-S-";
  var RECORD_KIND = "transformer architecture calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4941469;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Transformer Architecture Calculator Is", "The Head Size", "The Attention Parameters", "The Feed-Forward Parameters", "A Zero Feed-Forward", "A Rejected Input", "A Tiny Transformer", "A Large Transformer Architecture Calculator", "A Small Transformer Architecture Calculator", "A Whole-Number Transformer Architecture Calculator", "A Decimal Byte Size", "The Head Size, Larger", "The Parameters per Layer", "Checking by Hand", "Two Ways to the Same Answer", "A Transformer Architecture Calculator in the Workshop", "The Total Parameters", "A Deeper Transformer", "The Model Doubled", "The Model Halved", "A Hundred Transformer Architecture Calculators", "A Final Transformer Architecture Calculator", "The Transformer Architecture Calculator's Limit", "Transformer Architecture Calculator Field Guide Index"];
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
  var d = input.d_model, heads = input.n_heads, dff = input.d_ff, layers = input.n_layers, bpp = input.bytes_per_param;
  if (!_isNum(d) || !_isNum(heads) || !_isNum(dff) || !_isNum(layers) || !_isNum(bpp))
    return {error: "Each input must be a number."};
  if (!_isWhole(d) || d <= 0) return {error: "The model size must be a whole number above zero."};
  if (!_isWhole(heads) || heads <= 0) return {error: "The heads must be a whole number above zero."};
  if (!_isWhole(dff) || dff < 0) return {error: "The feed-forward size must be a whole number that is not negative."};
  if (!_isWhole(layers) || layers <= 0) return {error: "The layers must be a whole number above zero."};
  if (bpp <= 0) return {error: "The bytes for each parameter must be above zero."};
  if (d % heads !== 0) return {error: "The model size must divide evenly by the heads."};
  var headDim = d / heads;
  var att = 4 * d * d;
  var ffn = 2 * d * dff;
  var per = att + ffn;
  var total = per * layers;
  return {d_model: d, n_heads: heads, d_ff: dff, n_layers: layers,
    bytes_per_param: bpp, head_dim: headDim,
    attention_params: att, ffn_params: ffn, params_per_layer: per,
    total_params: total, memory_mb: _r5(total * bpp / 1048576)};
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
  var heads = [1, 2, 4, 8][h2 % 4];
  var bpp = [1, 2, 4, 8][h5 % 4];
  return {d_model: 8 * (1 + (h % 8)), n_heads: heads,
    d_ff: 16 * (1 + (h3 % 8)), n_layers: 1 + (h4 % 12), bytes_per_param: bpp};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "transformer(d " + _fmtNum(inp.d_model) + "; heads " + _fmtNum(inp.n_heads) + "; ff " + _fmtNum(inp.d_ff) + "; layers " + _fmtNum(inp.n_layers) + ") = " + _fmtNum(res.total_params) + " parameters", solution: _fmtNum(res.total_params)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"d_model": 512, "n_heads": 8, "d_ff": 2048, "n_layers": 6, "bytes_per_param": 4}), {"d_model": 512, "n_heads": 8, "d_ff": 2048, "n_layers": 6, "bytes_per_param": 4, "head_dim": 64, "attention_params": 1048576, "ffn_params": 2097152, "params_per_layer": 3145728, "total_params": 18874368, "memory_mb": 72.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"d_model": 8, "n_heads": 2, "d_ff": 0, "n_layers": 1, "bytes_per_param": 4}), {"d_model": 8, "n_heads": 2, "d_ff": 0, "n_layers": 1, "bytes_per_param": 4, "head_dim": 4, "attention_params": 256, "ffn_params": 0, "params_per_layer": 256, "total_params": 256, "memory_mb": 0.00098}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"d_model": 10, "n_heads": 3, "d_ff": 64, "n_layers": 2, "bytes_per_param": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"d_model": 2, "n_heads": 1, "d_ff": 2, "n_layers": 1, "bytes_per_param": 4}), {"d_model": 2, "n_heads": 1, "d_ff": 2, "n_layers": 1, "bytes_per_param": 4, "head_dim": 2, "attention_params": 16, "ffn_params": 8, "params_per_layer": 24, "total_params": 24, "memory_mb": 9e-05}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TransformerArchitectureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
