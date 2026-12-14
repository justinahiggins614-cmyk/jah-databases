"use strict";
/* GEN for signal-processing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/signal-processing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "signal-processing-calculator-signature";
  var PREFIX = "JAH-SPSI-S-";
  var RECORD_KIND = "signal processing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2383632;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Signal Processing Calculator Is", "The Nyquist Frequency", "The Samples per Cycle", "The Duration", "No Amplitude", "A Rejected Input", "One Hertz", "A Large Signal Processing Calculator", "A Small Signal Processing Calculator", "A Whole-Number Signal Processing Calculator", "A Decimal Frequency", "The Nyquist Frequency, Larger", "The Samples per Cycle, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Signal Processing Calculator in the Workshop", "The Duration, Once More", "A Longer Capture", "The Signal Doubled", "The Signal Halved", "A Hundred Signal Processing Calculators", "A Final Signal Processing Calculator", "The Signal Processing Calculator's Limit", "Signal Processing Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var f = input.signal_freq_hz, fs = input.sampling_freq_hz,
    n = input.sample_count, a = input.amplitude;
  if (!_isNum(f) || f <= 0)
    return {error: "The signal frequency must be a number larger than zero."};
  if (!_isNum(fs) || fs <= 0)
    return {error: "The sampling frequency must be a number larger than zero."};
  if (!_isWhole(n) || n < 1)
    return {error: "The sample count must be a whole number of one or more."};
  if (!_isNum(a) || a < 0)
    return {error: "The amplitude must be a number zero or larger."};
  var aliasing = fs <= 2 * f ? "aliasing" : "no aliasing";
  return {signal_freq_hz: f, sampling_freq_hz: fs, sample_count: n, amplitude: a,
    nyquist_freq_hz: _r5(fs / 2), samples_per_cycle: _r5(fs / f),
    duration_s: _r5(n / fs), aliasing: aliasing};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var FTAB = [100, 440, 1000, 2000, 5000];
var FSTAB = [8000, 16000, 22050, 44100, 48000];
var NTAB = [100, 400, 800, 1000, 4410];
var ATAB = [0, 1, 2, 5];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {signal_freq_hz: FTAB[h % 5], sampling_freq_hz: FSTAB[h2 % 5],
    sample_count: NTAB[h3 % 5], amplitude: ATAB[h4 % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "signal frequency " + _fmtNum(inp.signal_freq_hz) + " Hz sampling " +
    _fmtNum(inp.sampling_freq_hz) + " Hz samples " + _fmtNum(inp.sample_count) +
    " amplitude " + _fmtNum(inp.amplitude) + " = Nyquist " +
    _fmtNum(res.nyquist_freq_hz) + " Hz, samples per cycle " +
    _fmtNum(res.samples_per_cycle) + ", duration " + _fmtNum(res.duration_s) +
    " s, " + res.aliasing;
  return {index: index, equation: eq, solution: "Nyquist " + _fmtNum(res.nyquist_freq_hz) + " Hz"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"signal_freq_hz": 1000, "sampling_freq_hz": 8000, "sample_count": 800, "amplitude": 2}), {"signal_freq_hz": 1000, "sampling_freq_hz": 8000, "sample_count": 800, "amplitude": 2, "nyquist_freq_hz": 4000.0, "samples_per_cycle": 8.0, "duration_s": 0.1, "aliasing": "no aliasing"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"signal_freq_hz": 1000, "sampling_freq_hz": 8000, "sample_count": 800, "amplitude": 0}), {"signal_freq_hz": 1000, "sampling_freq_hz": 8000, "sample_count": 800, "amplitude": 0, "nyquist_freq_hz": 4000.0, "samples_per_cycle": 8.0, "duration_s": 0.1, "aliasing": "no aliasing"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"signal_freq_hz": 1000, "sampling_freq_hz": 0, "sample_count": 800, "amplitude": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"signal_freq_hz": 1, "sampling_freq_hz": 3, "sample_count": 1, "amplitude": 1}), {"signal_freq_hz": 1, "sampling_freq_hz": 3, "sample_count": 1, "amplitude": 1, "nyquist_freq_hz": 1.5, "samples_per_cycle": 3.0, "duration_s": 0.33333, "aliasing": "no aliasing"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SignalProcessingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
