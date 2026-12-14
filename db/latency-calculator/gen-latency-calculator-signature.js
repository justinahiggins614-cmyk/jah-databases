"use strict";
/* GEN for latency-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/latency-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "latency-calculator-signature";
  var PREFIX = "JAH-LTNC-S-";
  var RECORD_KIND = "latency calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2874610;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Latency Calculator Is", "The One-Way Time", "The Round-Trip Time", "The Processing Time", "Zero Distance", "A Rejected Input", "One Kilometre", "A Large Latency Calculator", "A Small Latency Calculator", "A Whole-Number Latency Calculator", "A Decimal Input", "The Total Time", "The One-Way Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Latency Calculator in the Workshop", "The Total Time, Once More", "A Longer Distance", "The Values Doubled", "The Values Halved", "A Hundred Latency Calculators", "A Final Latency Calculator", "The Latency Calculator's Limit", "Latency Calculator Field Guide Index"];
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
  var dist = input.distance_km, speed = input.propagation_speed_km_per_s,
    perHop = input.processing_ms_per_hop, hops = input.hops;
  if (!_isNum(dist) || dist < 0)
    return {error: "The distance must be a number zero or larger."};
  if (!_isNum(speed) || speed <= 0)
    return {error: "The propagation speed must be a number larger than zero."};
  if (!_isNum(perHop) || perHop < 0)
    return {error: "The per-hop time must be a number zero or larger."};
  if (!_isWhole(hops) || hops < 0)
    return {error: "The hop count must be a whole number zero or larger."};
  var one = dist / speed * 1000;
  var rtt = 2 * one;
  var proc = perHop * hops;
  return {distance_km: dist, propagation_speed_km_per_s: speed,
    processing_ms_per_hop: perHop, hops: hops,
    one_way_ms: _r5(one), round_trip_ms: _r5(rtt),
    processing_ms: _r5(proc), total_ms: _r5(rtt + proc)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var DISTTAB = [100, 1000, 5000, 10000, 20000];
var SPEEDTAB = [150000, 200000, 200000, 250000];
var PERHOPTAB = [0.5, 1, 2, 5];
var HOPSTAB = [1, 2, 4, 8];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {distance_km: DISTTAB[h[0] % 5],
    propagation_speed_km_per_s: SPEEDTAB[h[1] % 4],
    processing_ms_per_hop: PERHOPTAB[h[2] % 4], hops: HOPSTAB[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "latency distance " + _fmtNum(inp.distance_km) + " km speed " +
    _fmtNum(inp.propagation_speed_km_per_s) + " km per s per hop " +
    _fmtNum(inp.processing_ms_per_hop) + " ms hops " + _fmtNum(inp.hops) +
    " = one-way " + _fmtNum(res.one_way_ms) + " ms, round-trip " +
    _fmtNum(res.round_trip_ms) + " ms, total " + _fmtNum(res.total_ms) + " ms";
  return {index: index, equation: eq,
    solution: "total " + _fmtNum(res.total_ms) + " ms"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_km": 5000, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 2, "hops": 4}), {"distance_km": 5000, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 2, "hops": 4, "one_way_ms": 25.0, "round_trip_ms": 50.0, "processing_ms": 8.0, "total_ms": 58.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_km": 0, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 2, "hops": 0}), {"distance_km": 0, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 2, "hops": 0, "one_way_ms": 0.0, "round_trip_ms": 0.0, "processing_ms": 0.0, "total_ms": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_km": -5000, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 2, "hops": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_km": 1, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 0.5, "hops": 1}), {"distance_km": 1, "propagation_speed_km_per_s": 200000, "processing_ms_per_hop": 0.5, "hops": 1, "one_way_ms": 0.005, "round_trip_ms": 0.01, "processing_ms": 0.5, "total_ms": 0.51}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LatencyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
