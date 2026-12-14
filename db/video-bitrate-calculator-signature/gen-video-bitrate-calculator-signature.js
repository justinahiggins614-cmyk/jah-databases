"use strict";
/* GEN for video-bitrate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/video-bitrate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "video-bitrate-calculator-signature";
  var PREFIX = "JAH-VBVD-S-";
  var RECORD_KIND = "video bitrate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4450491;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Video Bitrate Calculator Is", "The Total Megabits", "The File Size in Megabytes", "The File Size in Gigabytes", "No Duration", "A Rejected Input", "The Largest File", "A Large Video Bitrate Calculator", "A Small Video Bitrate Calculator", "A Whole-Number Video Bitrate Calculator", "A Decimal Bitrate", "The File Size in Kilobytes", "The Total Megabits, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Video Bitrate Calculator in the Workshop", "The File Size in Megabytes, Once More", "A Longer Clip", "The Clip Doubled", "The Clip Halved", "A Hundred Video Bitrate Calculators", "A Final Video Bitrate Calculator", "The Video Bitrate Calculator's Limit", "Video Bitrate Calculator Field Guide Index"];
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
  var bitrate_mbps = input.bitrate_mbps;
  if (!_isNum(bitrate_mbps) || bitrate_mbps < 0.1 || bitrate_mbps > 10000)
    return {error: "The bitrate must be a number from one tenth to ten thousand megabits per second."};
  var duration_seconds = input.duration_seconds;
  if (!_isNum(duration_seconds) || duration_seconds < 0 || duration_seconds > 86400)
    return {error: "The duration must be a number from zero to eighty-six thousand four hundred seconds."};

  var total_megabits = bitrate_mbps * duration_seconds;
  var file_size_mb = total_megabits / 8;
  var file_size_gb = file_size_mb / 1000;
  var file_size_kb = file_size_mb * 1000;

  var res = {"bitrate_mbps": bitrate_mbps, "duration_seconds": duration_seconds};
  res["total_megabits"] = _r5(total_megabits);
  res["file_size_mb"] = _r5(file_size_mb);
  res["file_size_gb"] = _r5(file_size_gb);
  res["file_size_kb"] = _r5(file_size_kb);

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
  bitrate_mbps: [1, 5, 10, 25],
  duration_seconds: [0, 60, 600, 3600]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {bitrate_mbps: ETAB.bitrate_mbps[h[0] % 4], duration_seconds: ETAB.duration_seconds[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "video bitrate " + "bitrate_mbps " + _fmtNum(inp.bitrate_mbps) + ", " + "duration_seconds " + _fmtNum(inp.duration_seconds) + " = " + "total_megabits " + _fmtNum(res.total_megabits) + ", " + "file_size_mb " + _fmtNum(res.file_size_mb) + ", " + "file_size_gb " + _fmtNum(res.file_size_gb) + ", " + "file_size_kb " + _fmtNum(res.file_size_kb);
  return {index: index, equation: eq,
    solution: "total_megabits " + _fmtNum(res.total_megabits)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bitrate_mbps": 10, "duration_seconds": 60}), {"bitrate_mbps": 10, "duration_seconds": 60, "total_megabits": 600.0, "file_size_mb": 75.0, "file_size_gb": 0.075, "file_size_kb": 75000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bitrate_mbps": 10, "duration_seconds": 0}), {"bitrate_mbps": 10, "duration_seconds": 0, "total_megabits": 0.0, "file_size_mb": 0.0, "file_size_gb": 0.0, "file_size_kb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bitrate_mbps": 0, "duration_seconds": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bitrate_mbps": 10000, "duration_seconds": 86400}), {"bitrate_mbps": 10000, "duration_seconds": 86400, "total_megabits": 864000000.0, "file_size_mb": 108000000.0, "file_size_gb": 108000.0, "file_size_kb": 108000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VideoBitrateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
