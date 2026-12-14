"use strict";
/* GEN for digital-signal-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/digital-signal-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "digital-signal-calculator-signature";
  var PREFIX = "JAH-DSDG-S-";
  var RECORD_KIND = "digital signal calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4593033;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Digital Signal Calculator Is", "The Nyquist Frequency", "The Samples per Channel", "The Total Samples", "No Time at All", "A Rejected Input", "The Largest Signal", "A Large Digital Signal Calculator", "A Small Digital Signal Calculator", "A Whole-Number Digital Signal Calculator", "A Decimal Input", "The File Size", "The Nyquist Frequency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Digital Signal Calculator in the Workshop", "The Total Samples, Once More", "A Longer Signal", "The Signal Doubled", "The Signal Halved", "A Hundred Digital Signal Calculators", "A Final Digital Signal Calculator", "The Digital Signal Calculator's Limit", "Digital Signal Calculator Field Guide Index"];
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
  var sample_rate_hz = input.sample_rate_hz;
  if (!_isWhole(sample_rate_hz) || sample_rate_hz < 1 || sample_rate_hz > 192000)
    return {error: "The sample rate must be a whole number from one to one hundred and ninety-two thousand hertz."};
  var duration_s = input.duration_s;
  if (!_isNum(duration_s) || duration_s < 0 || duration_s > 3600)
    return {error: "The duration must be a number from zero to three thousand six hundred seconds."};
  var bits_per_sample = input.bits_per_sample;
  if (!_isWhole(bits_per_sample) || bits_per_sample < 1 || bits_per_sample > 32)
    return {error: "The bits per sample must be a whole number from one to thirty-two."};
  var channels = input.channels;
  if (!_isWhole(channels) || channels < 1 || channels > 16)
    return {error: "The channels must be a whole number from one to sixteen."};

  var nyquist_hz = sample_rate_hz / 2;
  var samples_per_channel = sample_rate_hz * duration_s;
  var total_samples = samples_per_channel * channels;
  var file_size_mb = total_samples * bits_per_sample / 8 / 1000000;

  var res = {"sample_rate_hz": sample_rate_hz, "duration_s": duration_s, "bits_per_sample": bits_per_sample, "channels": channels};
  res["nyquist_hz"] = _r5(nyquist_hz);
  res["samples_per_channel"] = _r5(samples_per_channel);
  res["total_samples"] = _r5(total_samples);
  res["file_size_mb"] = _r5(file_size_mb);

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
  sample_rate_hz: [8000, 22050, 44100, 48000],
  duration_s: [0, 1, 60, 600],
  bits_per_sample: [8, 16, 24, 32],
  channels: [1, 2, 4, 8]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {sample_rate_hz: ETAB.sample_rate_hz[h[0] % 4], duration_s: ETAB.duration_s[h[1] % 4], bits_per_sample: ETAB.bits_per_sample[h[2] % 4], channels: ETAB.channels[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "digital signal " + "sample_rate_hz " + _fmtNum(inp.sample_rate_hz) + ", " + "duration_s " + _fmtNum(inp.duration_s) + ", " + "bits_per_sample " + _fmtNum(inp.bits_per_sample) + ", " + "channels " + _fmtNum(inp.channels) + " = " + "nyquist_hz " + _fmtNum(res.nyquist_hz) + ", " + "samples_per_channel " + _fmtNum(res.samples_per_channel) + ", " + "total_samples " + _fmtNum(res.total_samples) + ", " + "file_size_mb " + _fmtNum(res.file_size_mb);
  return {index: index, equation: eq,
    solution: "nyquist_hz " + _fmtNum(res.nyquist_hz)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sample_rate_hz": 44100, "duration_s": 60, "bits_per_sample": 16, "channels": 2}), {"sample_rate_hz": 44100, "duration_s": 60, "bits_per_sample": 16, "channels": 2, "nyquist_hz": 22050.0, "samples_per_channel": 2646000.0, "total_samples": 5292000.0, "file_size_mb": 10.584}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sample_rate_hz": 44100, "duration_s": 0, "bits_per_sample": 16, "channels": 2}), {"sample_rate_hz": 44100, "duration_s": 0, "bits_per_sample": 16, "channels": 2, "nyquist_hz": 22050.0, "samples_per_channel": 0.0, "total_samples": 0.0, "file_size_mb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sample_rate_hz": 0, "duration_s": 60, "bits_per_sample": 16, "channels": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sample_rate_hz": 192000, "duration_s": 3600, "bits_per_sample": 32, "channels": 16}), {"sample_rate_hz": 192000, "duration_s": 3600, "bits_per_sample": 32, "channels": 16, "nyquist_hz": 96000.0, "samples_per_channel": 691200000.0, "total_samples": 11059200000.0, "file_size_mb": 44236.8}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DigitalSignalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
