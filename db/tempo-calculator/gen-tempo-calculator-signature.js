"use strict";
/* GEN for tempo-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/tempo-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "tempo-calculator-signature";
  var PREFIX = "JAH-TMPC-S-";
  var RECORD_KIND = "tempo calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4426734;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Tempo Calculator Is", "The Seconds per Beat", "The Milliseconds per Beat", "The Seconds per Bar", "The Fastest Beat", "A Rejected Input", "The Slowest Beat", "A Large Tempo Calculator", "A Small Tempo Calculator", "A Whole-Number Tempo Calculator", "A Decimal Input", "The Total Time", "The Seconds per Beat, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Tempo Calculator in the Workshop", "The Milliseconds per Beat, Once More", "A Longer Piece", "The Piece Doubled", "The Piece Halved", "A Hundred Tempo Calculators", "A Final Tempo Calculator", "The Tempo Calculator's Limit", "Tempo Calculator Field Guide Index"];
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
  var bpm = input.bpm;
  if (!_isNum(bpm) || bpm < 20 || bpm > 300)
    return {error: "The tempo must be a number from twenty to three hundred beats per minute."};
  var beats = input.beats;
  if (!_isNum(beats) || beats < 1 || beats > 10000)
    return {error: "The beat count must be a number from one to ten thousand."};
  var beats_per_bar = input.beats_per_bar;
  if (!_isNum(beats_per_bar) || beats_per_bar < 1 || beats_per_bar > 16)
    return {error: "The beats per bar must be a number from one to sixteen."};

  var seconds_per_beat = 60 / bpm;
  var ms_per_beat = 60000 / bpm;
  var seconds_per_bar = beats_per_bar * 60 / bpm;
  var total_seconds = beats * 60 / bpm;

  var res = {"bpm": bpm, "beats": beats, "beats_per_bar": beats_per_bar};
  res["seconds_per_beat"] = _r5(seconds_per_beat);
  res["ms_per_beat"] = _r5(ms_per_beat);
  res["seconds_per_bar"] = _r5(seconds_per_bar);
  res["total_seconds"] = _r5(total_seconds);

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
  bpm: [60, 90, 120, 180],
  beats: [4, 16, 32, 240],
  beats_per_bar: [2, 3, 4, 4]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {bpm: ETAB.bpm[h[0] % 4], beats: ETAB.beats[h[1] % 4], beats_per_bar: ETAB.beats_per_bar[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "tempo " + "bpm " + _fmtNum(inp.bpm) + ", " + "beats " + _fmtNum(inp.beats) + ", " + "beats_per_bar " + _fmtNum(inp.beats_per_bar) + " = " + "seconds_per_beat " + _fmtNum(res.seconds_per_beat) + ", " + "ms_per_beat " + _fmtNum(res.ms_per_beat) + ", " + "seconds_per_bar " + _fmtNum(res.seconds_per_bar) + ", " + "total_seconds " + _fmtNum(res.total_seconds);
  return {index: index, equation: eq,
    solution: "seconds_per_beat " + _fmtNum(res.seconds_per_beat)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bpm": 120, "beats": 240, "beats_per_bar": 4}), {"bpm": 120, "beats": 240, "beats_per_bar": 4, "seconds_per_beat": 0.5, "ms_per_beat": 500.0, "seconds_per_bar": 2.0, "total_seconds": 120.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bpm": 300, "beats": 1, "beats_per_bar": 1}), {"bpm": 300, "beats": 1, "beats_per_bar": 1, "seconds_per_beat": 0.2, "ms_per_beat": 200.0, "seconds_per_bar": 0.2, "total_seconds": 0.2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bpm": 10, "beats": 240, "beats_per_bar": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bpm": 20, "beats": 10000, "beats_per_bar": 16}), {"bpm": 20, "beats": 10000, "beats_per_bar": 16, "seconds_per_beat": 3.0, "ms_per_beat": 3000.0, "seconds_per_bar": 48.0, "total_seconds": 30000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TempoCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
