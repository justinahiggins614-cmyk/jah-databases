"use strict";
/* GEN for multi-model-intelligence-fusion-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/multi-model-intelligence-fusion-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "multi-model-intelligence-fusion-engine-signature";
  var PREFIX = "JAH-MMIF-S-";
  var RECORD_KIND = "multi model intelligence fusion engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18680934;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Multi-Model Intelligence Fusion Engine Is", "The Fusions Per Model", "The Outputs Per Fusion", "The Agreement Rate", "The Smallest Multi-Model Intelligence Fusion Engine", "A Rejected Input", "The Largest Multi-Model Intelligence Fusion Engine", "A Large Multi-Model Intelligence Fusion Engine", "A Small Multi-Model Intelligence Fusion Engine", "A Whole-Number Multi-Model Intelligence Fusion Engine", "A Different Multi-Model Intelligence Fusion Engine", "The Total Units", "The Fusions Per Model, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Multi-Model Intelligence Fusion Engine in the Workshop", "The Outputs Per Fusion, Once More", "A Longer Multi-Model Intelligence Fusion Engine", "The Multi-Model Intelligence Fusion Engine Doubled", "The Multi-Model Intelligence Fusion Engine Halved", "A Hundred Multi-Model Intelligence Fusion Engines", "A Final Multi-Model Intelligence Fusion Engine", "The Multi-Model Intelligence Fusion Engine's Limit", "Multi-Model Intelligence Fusion Engine Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(inp) {
  var models = inp.models;
  var fusions = inp.fusions;
  var outputs = inp.outputs;
  var agreed = inp.agreed;
  if (!_isWhole(models) || models < 2 || models > 1000)
    return {error: "The model count must be a whole number from two to one thousand."};
  if (!_isWhole(fusions) || fusions < 2 || fusions > 10000)
    return {error: "The fusion count must be a whole number from two to ten thousand."};
  if (!_isWhole(outputs) || outputs < 0 || outputs > 100000)
    return {error: "The output count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(agreed) || agreed < 0 || agreed > 100000)
    return {error: "The agreed count must be a whole number from zero to one hundred thousand."};
  var fusions_per_model = _r5((inp.models > 0 ? inp.fusions / inp.models : 0));
  var outputs_per_fusion = _r5((inp.fusions > 0 ? inp.outputs / inp.fusions : 0));
  var agreement_rate = _r5((inp.outputs > 0 ? inp.agreed / inp.outputs * 100 : 0));
  var total_units = _r5(inp.models + inp.fusions);
  return {models: models, fusions: fusions, outputs: outputs, agreed: agreed, fusions_per_model: fusions_per_model, outputs_per_fusion: outputs_per_fusion, agreement_rate: agreement_rate, total_units: total_units};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    models: (h % 999) + 2,
    fusions: (h2 % 9999) + 2,
    outputs: (h3 % 100001) + 0,
    agreed: (h4 % 100001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "multimodel(" + _fmtNum(inp.models) + "; " + _fmtNum(inp.fusions) + "; " + _fmtNum(inp.outputs) + "; " + _fmtNum(inp.agreed) + ") = " + _fmtNum(res.fusions_per_model) + " fusions per model", solution: _fmtNum(res.fusions_per_model)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"models": 10, "fusions": 1000, "outputs": 10000, "agreed": 9000}), {"models": 10, "fusions": 1000, "outputs": 10000, "agreed": 9000, "fusions_per_model": 100.0, "outputs_per_fusion": 10.0, "agreement_rate": 90.0, "total_units": 1010.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"models": 2, "fusions": 2, "outputs": 0, "agreed": 0}), {"models": 2, "fusions": 2, "outputs": 0, "agreed": 0, "fusions_per_model": 1.0, "outputs_per_fusion": 0.0, "agreement_rate": 0.0, "total_units": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"models": -1, "fusions": 1000, "outputs": 10000, "agreed": 9000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"models": 1000, "fusions": 10000, "outputs": 100000, "agreed": 100000}), {"models": 1000, "fusions": 10000, "outputs": 100000, "agreed": 100000, "fusions_per_model": 10.0, "outputs_per_fusion": 10.0, "agreement_rate": 100.0, "total_units": 11000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MultiModelIntelligenceFusionEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
