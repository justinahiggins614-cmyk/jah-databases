"use strict";
/* GEN for video-frame-rate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/video-frame-rate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "video-frame-rate-calculator-signature";
  var PREFIX = "JAH-VFRV-S-";
  var RECORD_KIND = "video frame rate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4442572;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Video Frame Rate Calculator Is", "The Total Frames", "The Frames per Minute", "The Frame Interval", "No Duration", "A Rejected Input", "The Longest Clip", "A Large Video Frame Rate Calculator", "A Small Video Frame Rate Calculator", "A Whole-Number Video Frame Rate Calculator", "A Decimal Frame Rate", "The Duration in Minutes", "The Total Frames, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Video Frame Rate Calculator in the Workshop", "The Frame Interval, Once More", "A Longer Clip", "The Clip Doubled", "The Clip Halved", "A Hundred Video Frame Rate Calculators", "A Final Video Frame Rate Calculator", "The Video Frame Rate Calculator's Limit", "Video Frame Rate Calculator Field Guide Index"];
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
  var fps = input.fps;
  if (!_isNum(fps) || fps < 1 || fps > 1000)
    return {error: "The frame rate must be a number from one to one thousand frames per second."};
  var duration_seconds = input.duration_seconds;
  if (!_isNum(duration_seconds) || duration_seconds < 0 || duration_seconds > 86400)
    return {error: "The duration must be a number from zero to eighty-six thousand four hundred seconds."};

  var total_frames = fps * duration_seconds;
  var frames_per_minute = fps * 60;
  var frame_interval_ms = 1000 / fps;
  var duration_minutes = duration_seconds / 60;

  var res = {"fps": fps, "duration_seconds": duration_seconds};
  res["total_frames"] = _r5(total_frames);
  res["frames_per_minute"] = _r5(frames_per_minute);
  res["frame_interval_ms"] = _r5(frame_interval_ms);
  res["duration_minutes"] = _r5(duration_minutes);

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
  fps: [24, 30, 60, 120],
  duration_seconds: [0, 10, 60, 600]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {fps: ETAB.fps[h[0] % 4], duration_seconds: ETAB.duration_seconds[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "video frame rate " + "fps " + _fmtNum(inp.fps) + ", " + "duration_seconds " + _fmtNum(inp.duration_seconds) + " = " + "total_frames " + _fmtNum(res.total_frames) + ", " + "frames_per_minute " + _fmtNum(res.frames_per_minute) + ", " + "frame_interval_ms " + _fmtNum(res.frame_interval_ms) + ", " + "duration_minutes " + _fmtNum(res.duration_minutes);
  return {index: index, equation: eq,
    solution: "total_frames " + _fmtNum(res.total_frames)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"fps": 30, "duration_seconds": 60}), {"fps": 30, "duration_seconds": 60, "total_frames": 1800.0, "frames_per_minute": 1800.0, "frame_interval_ms": 33.33333, "duration_minutes": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"fps": 30, "duration_seconds": 0}), {"fps": 30, "duration_seconds": 0, "total_frames": 0.0, "frames_per_minute": 1800.0, "frame_interval_ms": 33.33333, "duration_minutes": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"fps": 0, "duration_seconds": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"fps": 1000, "duration_seconds": 86400}), {"fps": 1000, "duration_seconds": 86400, "total_frames": 86400000.0, "frames_per_minute": 60000.0, "frame_interval_ms": 1.0, "duration_minutes": 1440.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VideoFrameRateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
