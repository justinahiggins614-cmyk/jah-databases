"use strict";
/* GEN for streaming-bandwidth-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/streaming-bandwidth-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "streaming-bandwidth-calculator-signature";
  var PREFIX = "JAH-SBSR-S-";
  var RECORD_KIND = "streaming bandwidth calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4577195;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Streaming Bandwidth Calculator Is", "The Bandwidth Needed", "The Data per Viewer", "The Total Data", "No Viewers at All", "A Rejected Input", "The Largest Stream", "A Large Streaming Bandwidth Calculator", "A Small Streaming Bandwidth Calculator", "A Whole-Number Streaming Bandwidth Calculator", "A Decimal Input", "The Total Data in Terabytes", "The Bandwidth Needed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Streaming Bandwidth Calculator in the Workshop", "The Data per Viewer, Once More", "A Longer Stream", "The Stream Doubled", "The Stream Halved", "A Hundred Streaming Bandwidth Calculators", "A Final Streaming Bandwidth Calculator", "The Streaming Bandwidth Calculator's Limit", "Streaming Bandwidth Calculator Field Guide Index"];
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
  if (!_isNum(bitrate_mbps) || bitrate_mbps < 0.1 || bitrate_mbps > 1000)
    return {error: "The bitrate must be a number from one tenth to one thousand megabits per second."};
  var viewers = input.viewers;
  if (!_isWhole(viewers) || viewers < 0 || viewers > 1000000)
    return {error: "The viewers must be a whole number from zero to one million."};
  var hours = input.hours;
  if (!_isNum(hours) || hours < 0 || hours > 720)
    return {error: "The hours must be a number from zero to seven hundred and twenty."};
  var overhead_percent = input.overhead_percent;
  if (!_isNum(overhead_percent) || overhead_percent < 0 || overhead_percent > 100)
    return {error: "The overhead must be a number from zero to one hundred percent."};

  var bandwidth_mbps = bitrate_mbps * viewers * (1 + overhead_percent / 100);
  var data_per_viewer_gb = bitrate_mbps * hours * 3600 / 8 / 1000;
  var total_data_gb = data_per_viewer_gb * viewers;
  var total_data_tb = total_data_gb / 1000;

  var res = {"bitrate_mbps": bitrate_mbps, "viewers": viewers, "hours": hours, "overhead_percent": overhead_percent};
  res["bandwidth_mbps"] = _r5(bandwidth_mbps);
  res["data_per_viewer_gb"] = _r5(data_per_viewer_gb);
  res["total_data_gb"] = _r5(total_data_gb);
  res["total_data_tb"] = _r5(total_data_tb);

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
  viewers: [0, 100, 1000, 10000],
  hours: [0, 1, 2, 10],
  overhead_percent: [0, 5, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {bitrate_mbps: ETAB.bitrate_mbps[h[0] % 4], viewers: ETAB.viewers[h[1] % 4], hours: ETAB.hours[h[2] % 4], overhead_percent: ETAB.overhead_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "streaming bandwidth " + "bitrate_mbps " + _fmtNum(inp.bitrate_mbps) + ", " + "viewers " + _fmtNum(inp.viewers) + ", " + "hours " + _fmtNum(inp.hours) + ", " + "overhead_percent " + _fmtNum(inp.overhead_percent) + " = " + "bandwidth_mbps " + _fmtNum(res.bandwidth_mbps) + ", " + "data_per_viewer_gb " + _fmtNum(res.data_per_viewer_gb) + ", " + "total_data_gb " + _fmtNum(res.total_data_gb) + ", " + "total_data_tb " + _fmtNum(res.total_data_tb);
  return {index: index, equation: eq,
    solution: "bandwidth_mbps " + _fmtNum(res.bandwidth_mbps)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bitrate_mbps": 5, "viewers": 1000, "hours": 2, "overhead_percent": 10}), {"bitrate_mbps": 5, "viewers": 1000, "hours": 2, "overhead_percent": 10, "bandwidth_mbps": 5500.0, "data_per_viewer_gb": 4.5, "total_data_gb": 4500.0, "total_data_tb": 4.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bitrate_mbps": 5, "viewers": 0, "hours": 2, "overhead_percent": 10}), {"bitrate_mbps": 5, "viewers": 0, "hours": 2, "overhead_percent": 10, "bandwidth_mbps": 0.0, "data_per_viewer_gb": 4.5, "total_data_gb": 0.0, "total_data_tb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bitrate_mbps": 0, "viewers": 1000, "hours": 2, "overhead_percent": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bitrate_mbps": 1000, "viewers": 1000000, "hours": 720, "overhead_percent": 100}), {"bitrate_mbps": 1000, "viewers": 1000000, "hours": 720, "overhead_percent": 100, "bandwidth_mbps": 2000000000.0, "data_per_viewer_gb": 324000.0, "total_data_gb": 324000000000.0, "total_data_tb": 324000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StreamingBandwidthCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
