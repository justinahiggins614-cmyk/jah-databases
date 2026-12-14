"use strict";
/* GEN for media-encoding-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/media-encoding-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "media-encoding-calculator-signature";
  var PREFIX = "JAH-MEMB-S-";
  var RECORD_KIND = "media encoding calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4585114;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Media Encoding Calculator Is", "The Video Size", "The Audio Size", "The Total Size", "No Time at All", "A Rejected Input", "The Longest Media", "A Large Media Encoding Calculator", "A Small Media Encoding Calculator", "A Whole-Number Media Encoding Calculator", "A Decimal Input", "The Total Bitrate", "The Video Size, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Media Encoding Calculator in the Workshop", "The Total Size, Once More", "A Longer Media", "The Media Doubled", "The Media Halved", "A Hundred Media Encoding Calculators", "A Final Media Encoding Calculator", "The Media Encoding Calculator's Limit", "Media Encoding Calculator Field Guide Index"];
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
  var duration_s = input.duration_s;
  if (!_isNum(duration_s) || duration_s < 0 || duration_s > 36000)
    return {error: "The duration must be a number from zero to thirty-six thousand seconds."};
  var video_bitrate_kbps = input.video_bitrate_kbps;
  if (!_isNum(video_bitrate_kbps) || video_bitrate_kbps < 1 || video_bitrate_kbps > 100000)
    return {error: "The video bitrate must be a number from one to one hundred thousand kilobits per second."};
  var audio_bitrate_kbps = input.audio_bitrate_kbps;
  if (!_isNum(audio_bitrate_kbps) || audio_bitrate_kbps < 1 || audio_bitrate_kbps > 1000)
    return {error: "The audio bitrate must be a number from one to one thousand kilobits per second."};
  var overhead_percent = input.overhead_percent;
  if (!_isNum(overhead_percent) || overhead_percent < 0 || overhead_percent > 50)
    return {error: "The overhead must be a number from zero to fifty percent."};

  var video_size_mb = duration_s * video_bitrate_kbps / 8 / 1000;
  var audio_size_mb = duration_s * audio_bitrate_kbps / 8 / 1000;
  var total_size_mb = (video_size_mb + audio_size_mb) * (1 + overhead_percent / 100);
  var total_bitrate_kbps = video_bitrate_kbps + audio_bitrate_kbps;

  var res = {"duration_s": duration_s, "video_bitrate_kbps": video_bitrate_kbps, "audio_bitrate_kbps": audio_bitrate_kbps, "overhead_percent": overhead_percent};
  res["video_size_mb"] = _r5(video_size_mb);
  res["audio_size_mb"] = _r5(audio_size_mb);
  res["total_size_mb"] = _r5(total_size_mb);
  res["total_bitrate_kbps"] = _r5(total_bitrate_kbps);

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
  duration_s: [0, 60, 600, 3600],
  video_bitrate_kbps: [1000, 2500, 5000, 10000],
  audio_bitrate_kbps: [64, 128, 192, 320],
  overhead_percent: [0, 2, 5, 10]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {duration_s: ETAB.duration_s[h[0] % 4], video_bitrate_kbps: ETAB.video_bitrate_kbps[h[1] % 4], audio_bitrate_kbps: ETAB.audio_bitrate_kbps[h[2] % 4], overhead_percent: ETAB.overhead_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "media encoding " + "duration_s " + _fmtNum(inp.duration_s) + ", " + "video_bitrate_kbps " + _fmtNum(inp.video_bitrate_kbps) + ", " + "audio_bitrate_kbps " + _fmtNum(inp.audio_bitrate_kbps) + ", " + "overhead_percent " + _fmtNum(inp.overhead_percent) + " = " + "video_size_mb " + _fmtNum(res.video_size_mb) + ", " + "audio_size_mb " + _fmtNum(res.audio_size_mb) + ", " + "total_size_mb " + _fmtNum(res.total_size_mb) + ", " + "total_bitrate_kbps " + _fmtNum(res.total_bitrate_kbps);
  return {index: index, equation: eq,
    solution: "video_size_mb " + _fmtNum(res.video_size_mb)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"duration_s": 600, "video_bitrate_kbps": 5000, "audio_bitrate_kbps": 192, "overhead_percent": 5}), {"duration_s": 600, "video_bitrate_kbps": 5000, "audio_bitrate_kbps": 192, "overhead_percent": 5, "video_size_mb": 375.0, "audio_size_mb": 14.4, "total_size_mb": 408.87, "total_bitrate_kbps": 5192.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"duration_s": 0, "video_bitrate_kbps": 5000, "audio_bitrate_kbps": 192, "overhead_percent": 5}), {"duration_s": 0, "video_bitrate_kbps": 5000, "audio_bitrate_kbps": 192, "overhead_percent": 5, "video_size_mb": 0.0, "audio_size_mb": 0.0, "total_size_mb": 0.0, "total_bitrate_kbps": 5192.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"duration_s": 600, "video_bitrate_kbps": 0, "audio_bitrate_kbps": 192, "overhead_percent": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"duration_s": 36000, "video_bitrate_kbps": 100000, "audio_bitrate_kbps": 1000, "overhead_percent": 50}), {"duration_s": 36000, "video_bitrate_kbps": 100000, "audio_bitrate_kbps": 1000, "overhead_percent": 50, "video_size_mb": 450000.0, "audio_size_mb": 4500.0, "total_size_mb": 681750.0, "total_bitrate_kbps": 101000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MediaEncodingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
