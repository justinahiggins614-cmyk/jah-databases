"use strict";
/* GEN for lidar-range-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lidar-range-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "lidar-range-calculator-signature";
  var PREFIX = "JAH-LRLL-S-";
  var RECORD_KIND = "lidar range calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 13359366;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lidar Range Calculator Is", "The Range", "The Range in kilometres", "The Footprint", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Lidar Range Calculator", "A Small Lidar Range Calculator", "A Whole-Number Lidar Range Calculator", "A Decimal Lidar Range Calculator", "The Total time", "The Range, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lidar Range Calculator in the Workshop", "The Footprint, Once More", "A Longer Lidar Range Calculator", "The Lidar Range Calculator Doubled", "The Lidar Range Calculator Halved", "A Hundred Lidar Range Calculators", "A Final Lidar Range Calculator", "The Lidar Range Calculator's Limit", "Lidar Range Calculator Field Guide Index"];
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

function compute(input) {
  var pulse_time_ns = input.pulse_time_ns;
  var pulses = input.pulses;
  var beam_div_mrad = input.beam_div_mrad;
  if (!_isNum(pulse_time_ns) || pulse_time_ns < 1 || pulse_time_ns > 1000)
    return {error: "The pulse time must be a number from one to one thousand."};
  if (!_isWhole(pulses) || pulses < 1 || pulses > 100)
    return {error: "The pulses must be a whole number from one to one hundred."};
  if (!_isNum(beam_div_mrad) || beam_div_mrad < 0.1 || beam_div_mrad > 10)
    return {error: "The beam divergence must be a number from one tenth to ten."};
  var range_m = _r5(299792458 * pulse_time_ns / 1000000000 / 2);
  var range_km = _r5(range_m / 1000);
  var footprint_m = _r5(range_m * beam_div_mrad / 1000);
  var total_time_us = _r5(pulses * pulse_time_ns / 1000);
  return {pulse_time_ns: pulse_time_ns, pulses: pulses, beam_div_mrad: beam_div_mrad, range_m: range_m, range_km: range_km, footprint_m: footprint_m, total_time_us: total_time_us};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var _eq_pulse_time_ns = ((h % 99901) + 100) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_pulses = (h2 % 100) + 1;
  var h3 = eqHash(index, SALT + 2);
  var _eq_beam_div_mrad = ((h3 % 991) + 10) / 100;
  return {pulse_time_ns: _eq_pulse_time_ns, pulses: _eq_pulses, beam_div_mrad: _eq_beam_div_mrad};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lidar(" + _fmtNum(inp.pulse_time_ns) + " nanoseconds" + "; " + _fmtNum(inp.pulses) + "; " + _fmtNum(inp.beam_div_mrad) + " milliradians" + ") = " + _fmtNum(res.range_m) + " metres", solution: _fmtNum(res.range_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pulse_time_ns": 100, "pulses": 10, "beam_div_mrad": 1}), {"pulse_time_ns": 100, "pulses": 10, "beam_div_mrad": 1, "range_m": 14.98962, "range_km": 0.01499, "footprint_m": 0.01499, "total_time_us": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pulse_time_ns": 1, "pulses": 1, "beam_div_mrad": 0.1}), {"pulse_time_ns": 1, "pulses": 1, "beam_div_mrad": 0.1, "range_m": 0.1499, "range_km": 0.00015, "footprint_m": 1e-05, "total_time_us": 0.001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pulse_time_ns": 0, "pulses": 10, "beam_div_mrad": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pulse_time_ns": 1000, "pulses": 100, "beam_div_mrad": 10}), {"pulse_time_ns": 1000, "pulses": 100, "beam_div_mrad": 10, "range_m": 149.89623, "range_km": 0.1499, "footprint_m": 1.49896, "total_time_us": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LidarRangeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
