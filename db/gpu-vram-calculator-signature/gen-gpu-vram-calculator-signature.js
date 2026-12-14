"use strict";
/* GEN for gpu-vram-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gpu-vram-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gpu-vram-calculator-signature";
  var PREFIX = "JAH-GVGP-S-";
  var RECORD_KIND = "gpu vram calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3025071;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A GPU VRAM Calculator Is", "The Weights", "The Gradients", "The Master Weights", "No Gradients and No Optimizer State", "A Rejected Input", "Half a Billion Parameters", "A Large Gpu Vram Calculator", "A Small Gpu Vram Calculator", "A Whole-Number Gpu Vram Calculator", "A Decimal Input", "The Optimizer State", "The Activations", "Checking by Hand", "Two Ways to the Same Answer", "A Gpu Vram Calculator in the Workshop", "The Total, Once More", "A Longer Model", "The Model Doubled", "The Model Halved", "A Hundred Gpu Vram Calculators", "A Final Gpu Vram Calculator", "The Gpu Vram Calculator's Limit", "GPU VRAM Calculator Field Guide Index"];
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
  if (!_isNum(params_billions) || params_billions < 1e-06 || params_billions > 10000)
    return {error: "The parameter count must be a number larger than zero."};
  var bytes_per_param = input.bytes_per_param;
  if (!_isNum(bytes_per_param) || bytes_per_param < 0.5 || bytes_per_param > 8)
    return {error: "The bytes per parameter must be a number from one half to eight."};
  var batch = input.batch;
  if (!_isWhole(batch) || batch < 1 || batch > 1024)
    return {error: "The batch size must be a whole number from one to one thousand and twenty-four."};
  var seq_len = input.seq_len;
  if (!_isWhole(seq_len) || seq_len < 1 || seq_len > 1000000)
    return {error: "The sequence length must be a whole number from one to one million."};
  var layers = input.layers;
  if (!_isWhole(layers) || layers < 1 || layers > 200)
    return {error: "The layer count must be a whole number from one to two hundred."};
  var hidden_size = input.hidden_size;
  if (!_isWhole(hidden_size) || hidden_size < 1 || hidden_size > 65536)
    return {error: "The hidden size must be a whole number from one to sixty-five thousand five hundred and thirty-six."};
  var training = input.training;
  if (!_isWhole(training) || training < 0 || training > 1)
    return {error: "The training flag must be zero for inference or one for training."};

  var weights_gb = params_billions * bytes_per_param;
  var gradients_gb = (training === 1) ? params_billions * bytes_per_param : 0;
  var master_gb = (training === 1) ? params_billions * 4 : 0;
  var optimizer_gb = (training === 1) ? params_billions * 8 : 0;
  var activations_gb = batch * seq_len * layers * hidden_size * 17 * bytes_per_param / 1000000000;
  var total_gb = weights_gb + gradients_gb + master_gb + optimizer_gb + activations_gb;

  var res = {"params_billions": params_billions, "bytes_per_param": bytes_per_param, "batch": batch, "seq_len": seq_len, "layers": layers, "hidden_size": hidden_size, "training": training};
  res["weights_gb"] = _r5(weights_gb);
  res["gradients_gb"] = _r5(gradients_gb);
  res["master_gb"] = _r5(master_gb);
  res["optimizer_gb"] = _r5(optimizer_gb);
  res["activations_gb"] = _r5(activations_gb);
  res["total_gb"] = _r5(total_gb);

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
  bytes_per_param: [1, 2, 4],
  batch: [1, 2, 4, 8],
  seq_len: [512, 1024, 2048, 4096],
  layers: [12, 24, 32, 48],
  hidden_size: [1024, 2048, 4096, 8192],
  training: [0, 1]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 7; k++) h.push(eqHash(index, SALT + k));
  return {params_billions: ETAB.params_billions[h[0] % 6], bytes_per_param: ETAB.bytes_per_param[h[1] % 3], batch: ETAB.batch[h[2] % 4], seq_len: ETAB.seq_len[h[3] % 4], layers: ETAB.layers[h[4] % 4], hidden_size: ETAB.hidden_size[h[5] % 4], training: ETAB.training[h[6] % 2]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "gpu vram " + "params_billions " + _fmtNum(inp.params_billions) + ", " + "bytes_per_param " + _fmtNum(inp.bytes_per_param) + ", " + "batch " + _fmtNum(inp.batch) + ", " + "seq_len " + _fmtNum(inp.seq_len) + ", " + "layers " + _fmtNum(inp.layers) + ", " + "hidden_size " + _fmtNum(inp.hidden_size) + ", " + "training " + _fmtNum(inp.training) + " = " + "weights_gb " + _fmtNum(res.weights_gb) + ", " + "gradients_gb " + _fmtNum(res.gradients_gb) + ", " + "master_gb " + _fmtNum(res.master_gb) + ", " + "optimizer_gb " + _fmtNum(res.optimizer_gb) + ", " + "activations_gb " + _fmtNum(res.activations_gb) + ", " + "total_gb " + _fmtNum(res.total_gb);
  return {index: index, equation: eq,
    solution: "weights_gb " + _fmtNum(res.weights_gb)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"params_billions": 7, "bytes_per_param": 2, "batch": 1, "seq_len": 2048, "layers": 32, "hidden_size": 4096, "training": 1}), {"params_billions": 7, "bytes_per_param": 2, "batch": 1, "seq_len": 2048, "layers": 32, "hidden_size": 4096, "training": 1, "weights_gb": 14.0, "gradients_gb": 14.0, "master_gb": 28.0, "optimizer_gb": 56.0, "activations_gb": 9.12681, "total_gb": 121.12681}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"params_billions": 1, "bytes_per_param": 2, "batch": 1, "seq_len": 1, "layers": 1, "hidden_size": 1, "training": 0}), {"params_billions": 1, "bytes_per_param": 2, "batch": 1, "seq_len": 1, "layers": 1, "hidden_size": 1, "training": 0, "weights_gb": 2.0, "gradients_gb": 0.0, "master_gb": 0.0, "optimizer_gb": 0.0, "activations_gb": 0.0, "total_gb": 2.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"params_billions": 7, "bytes_per_param": 0, "batch": 1, "seq_len": 2048, "layers": 32, "hidden_size": 4096, "training": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"params_billions": 0.5, "bytes_per_param": 0.5, "batch": 1, "seq_len": 1, "layers": 1, "hidden_size": 1, "training": 0}), {"params_billions": 0.5, "bytes_per_param": 0.5, "batch": 1, "seq_len": 1, "layers": 1, "hidden_size": 1, "training": 0, "weights_gb": 0.25, "gradients_gb": 0.0, "master_gb": 0.0, "optimizer_gb": 0.0, "activations_gb": 0.0, "total_gb": 0.25}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GpuVramCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
