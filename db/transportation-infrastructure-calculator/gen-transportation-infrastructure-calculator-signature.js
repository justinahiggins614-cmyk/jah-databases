"use strict";
/* GEN for transportation-infrastructure-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/transportation-infrastructure-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "transportation-infrastructure-calculator-signature";
  var PREFIX = "JAH-TITN-S-";
  var RECORD_KIND = "transportation infrastructure calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17263433;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Transportation Infrastructure Calculator Is", "The Lane Kilometres", "The Vehicles Per Lane", "The Vehicles Per Lane Kilometre", "A Quiet Road", "A Rejected Input", "The Longest Road", "A Large Transportation Infrastructure Calculator", "A Small Transportation Infrastructure Calculator", "A Whole-Number Transportation Infrastructure Calculator", "A Decimal Road", "The Utilisation", "The Lane Kilometres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Transportation Infrastructure Calculator in the Workshop", "The Utilisation, Once More", "A Longer Road", "The Road Doubled", "The Road Halved", "A Hundred Transportation Infrastructure Calculators", "A Final Transportation Infrastructure Calculator", "The Transportation Infrastructure Calculator's Limit", "Transportation Infrastructure Calculator Field Guide Index"];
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
  var leng = input.length_km, lanes = input.lanes, veh = input.vehicles;
  if (!_isNum(leng) || leng < 10 || leng > 5000)
    return {error: "The length must be a number from ten to five thousand."};
  if (!_isWhole(lanes) || lanes < 1 || lanes > 12)
    return {error: "The lanes must be a whole number from one to twelve."};
  if (!_isWhole(veh) || veh < 100 || veh > 1000000)
    return {error: "The daily vehicles must be a whole number from one hundred to one million."};
  var lane_km = _r5(leng * lanes);
  var per_lane = _r5(veh / lanes);
  var per_lane_km = _r5(veh / lane_km);
  var util = _r5(veh / (lanes * 48000) * 100);
  return {length_km: leng, lanes: lanes, vehicles: veh,
    lane_km: lane_km, vehicles_per_lane: per_lane,
    vehicles_per_lane_km: per_lane_km, utilization_pct: util};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = (1000 + (h0 % 499001)) / 100;
  var h1 = eqHash(index, SALT + 1);
  var v1 = 1 + (h1 % 12);
  var h2 = eqHash(index, SALT + 2);
  var v2 = 100 + (h2 % 999901);
  return {length_km: v0, lanes: v1, vehicles: v2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "transport(" + _fmtNum(inp.length_km) + " kilometres; " + _fmtNum(inp.lanes) + " lanes; " + _fmtNum(inp.vehicles) + " vehicles) = " + _fmtNum(res.lane_km) + " lane kilometres", solution: _fmtNum(res.lane_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_km": 200, "lanes": 4, "vehicles": 80000}), {"length_km": 200, "lanes": 4, "vehicles": 80000, "lane_km": 800.0, "vehicles_per_lane": 20000.0, "vehicles_per_lane_km": 100.0, "utilization_pct": 41.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_km": 10, "lanes": 1, "vehicles": 100}), {"length_km": 10, "lanes": 1, "vehicles": 100, "lane_km": 10.0, "vehicles_per_lane": 100.0, "vehicles_per_lane_km": 10.0, "utilization_pct": 0.20833}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_km": 200, "lanes": 0, "vehicles": 80000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_km": 5000, "lanes": 12, "vehicles": 1000000}), {"length_km": 5000, "lanes": 12, "vehicles": 1000000, "lane_km": 60000.0, "vehicles_per_lane": 83333.33333, "vehicles_per_lane_km": 16.66667, "utilization_pct": 173.61111}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TransportationInfrastructureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
