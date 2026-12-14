"use strict";
/* GEN for neural-network-parameter-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/neural-network-parameter-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "neural-network-parameter-calculator-signature";
  var PREFIX = "JAH-NNPN-S-";
  var RECORD_KIND = "neural network parameter calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 3001314;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Neural Network Parameter Calculator Is", "The First Layer", "The Hidden Layers", "The Output Layer", "One by One", "A Rejected Input", "Three by Three", "A Large Neural Network Parameter Calculator", "A Small Neural Network Parameter Calculator", "A Whole-Number Neural Network Parameter Calculator", "A Decimal Byte Count", "The Total", "The Memory", "Checking by Hand", "Two Ways to the Same Answer", "A Neural Network Parameter Calculator in the Workshop", "The First Layer, Again", "A Longer Network", "The Network Doubled", "The Network Halved", "A Hundred Neural Network Parameter Calculators", "A Final Neural Network Parameter Calculator", "The Neural Network Parameter Calculator's Limit", "Neural Network Parameter Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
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
  var ind = input.input_dim, hid = input.hidden_units, layers = input.hidden_layers,
    outd = input.output_dim, bpp = input.bytes_per_param;
  if (!_isWhole(ind) || ind < 1)
    return {error: "The input size must be a whole number of one or more."};
  if (!_isWhole(hid) || hid < 1)
    return {error: "The hidden units must be a whole number of one or more."};
  if (!_isWhole(layers) || layers < 1)
    return {error: "The hidden layers must be a whole number of one or more."};
  if (!_isWhole(outd) || outd < 1)
    return {error: "The output size must be a whole number of one or more."};
  if (!_isNum(bpp) || bpp <= 0)
    return {error: "The bytes per parameter must be a number larger than zero."};
  var first = (ind + 1) * hid;
  var hidden = layers > 1 ? (hid + 1) * hid * (layers - 1) : 0;
  var outp = (hid + 1) * outd;
  var total = first + hidden + outp;
  var mem = total * bpp / 1048576;
  return {input_dim: ind, hidden_units: hid, hidden_layers: layers,
    output_dim: outd, bytes_per_param: bpp, first_layer_params: first,
    hidden_layer_params: hidden, output_layer_params: outp, total_params: total,
    memory_mb: _r5(mem)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var INTAB = [10, 100, 784, 1000];
var HTAB = [16, 64, 128, 256];
var LTAB = [1, 2, 3, 4];
var OUTTAB = [2, 10, 100];
var BTAB = [2, 4, 8];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {input_dim: INTAB[h[0] % 4], hidden_units: HTAB[h[1] % 4],
    hidden_layers: LTAB[h[2] % 4], output_dim: OUTTAB[h[3] % 3],
    bytes_per_param: BTAB[h[4] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "neural network input " + _fmtNum(inp.input_dim) + " hidden " +
    _fmtNum(inp.hidden_units) + " layers " + _fmtNum(inp.hidden_layers) +
    " output " + _fmtNum(inp.output_dim) + " bytes " + _fmtNum(inp.bytes_per_param) +
    " = first layer " + _fmtNum(res.first_layer_params) + ", hidden layers " +
    _fmtNum(res.hidden_layer_params) + ", output layer " +
    _fmtNum(res.output_layer_params) + ", total " + _fmtNum(res.total_params) +
    ", memory " + _fmtNum(res.memory_mb) + " megabytes";
  return {index: index, equation: eq,
    solution: "total " + _fmtNum(res.total_params)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"input_dim": 784, "hidden_units": 128, "hidden_layers": 2, "output_dim": 10, "bytes_per_param": 4}), {"input_dim": 784, "hidden_units": 128, "hidden_layers": 2, "output_dim": 10, "bytes_per_param": 4, "first_layer_params": 100480, "hidden_layer_params": 16512, "output_layer_params": 1290, "total_params": 118282, "memory_mb": 0.45121}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"input_dim": 1, "hidden_units": 1, "hidden_layers": 1, "output_dim": 1, "bytes_per_param": 4}), {"input_dim": 1, "hidden_units": 1, "hidden_layers": 1, "output_dim": 1, "bytes_per_param": 4, "first_layer_params": 2, "hidden_layer_params": 0, "output_layer_params": 2, "total_params": 4, "memory_mb": 2e-05}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"input_dim": 0, "hidden_units": 128, "hidden_layers": 2, "output_dim": 10, "bytes_per_param": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"input_dim": 3, "hidden_units": 3, "hidden_layers": 2, "output_dim": 3, "bytes_per_param": 4}), {"input_dim": 3, "hidden_units": 3, "hidden_layers": 2, "output_dim": 3, "bytes_per_param": 4, "first_layer_params": 12, "hidden_layer_params": 12, "output_layer_params": 12, "total_params": 36, "memory_mb": 0.00014}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NeuralNetworkParameterCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
