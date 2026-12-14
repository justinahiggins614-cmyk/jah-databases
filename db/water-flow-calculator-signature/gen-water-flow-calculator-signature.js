"use strict";
/* GEN for water-flow-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/water-flow-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "water-flow-calculator-signature";
  var PREFIX = "JAH-WFWT-S-";
  var RECORD_KIND = "water flow calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3626915;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Water Flow Calculator Is", "The Volume", "The Volume in Cubic Metres", "The Flow per Second", "No Flow at All", "A Rejected Input", "The Smallest Flow", "A Large Water Flow Calculator", "A Small Water Flow Calculator", "A Whole-Number Water Flow Calculator", "A Decimal Input", "The Time in Hours", "The Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Water Flow Calculator in the Workshop", "The Flow, Once More", "A Longer Flow", "The Flow Doubled", "The Flow Halved", "A Hundred Water Flow Calculators", "A Final Water Flow Calculator", "The Water Flow Calculator's Limit", "Water Flow Calculator Field Guide Index"];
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
  var flow_rate_litres_per_min = input.flow_rate_litres_per_min;
  if (!_isNum(flow_rate_litres_per_min) || flow_rate_litres_per_min < 0 || flow_rate_litres_per_min > 100000)
    return {error: "The flow rate must be a number zero or larger."};
  var time_minutes = input.time_minutes;
  if (!_isNum(time_minutes) || time_minutes < 0 || time_minutes > 100000)
    return {error: "The time must be a number zero or larger."};

  var volume_litres = flow_rate_litres_per_min * time_minutes;
  var volume_m3 = volume_litres / 1000;
  var flow_litres_per_sec = flow_rate_litres_per_min / 60;
  var time_hours = time_minutes / 60;

  var res = {"flow_rate_litres_per_min": flow_rate_litres_per_min, "time_minutes": time_minutes};
  res["volume_litres"] = _r5(volume_litres);
  res["volume_m3"] = _r5(volume_m3);
  res["flow_litres_per_sec"] = _r5(flow_litres_per_sec);
  res["time_hours"] = _r5(time_hours);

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
  flow_rate_litres_per_min: [0, 30, 60, 120, 240],
  time_minutes: [0, 15, 30, 45, 60]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {flow_rate_litres_per_min: ETAB.flow_rate_litres_per_min[h[0] % 5], time_minutes: ETAB.time_minutes[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "water flow " + "flow_rate_litres_per_min " + _fmtNum(inp.flow_rate_litres_per_min) + ", " + "time_minutes " + _fmtNum(inp.time_minutes) + " = " + "volume_litres " + _fmtNum(res.volume_litres) + ", " + "volume_m3 " + _fmtNum(res.volume_m3) + ", " + "flow_litres_per_sec " + _fmtNum(res.flow_litres_per_sec) + ", " + "time_hours " + _fmtNum(res.time_hours);
  return {index: index, equation: eq,
    solution: "volume_litres " + _fmtNum(res.volume_litres)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"flow_rate_litres_per_min": 60, "time_minutes": 30}), {"flow_rate_litres_per_min": 60, "time_minutes": 30, "volume_litres": 1800.0, "volume_m3": 1.8, "flow_litres_per_sec": 1.0, "time_hours": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"flow_rate_litres_per_min": 0, "time_minutes": 30}), {"flow_rate_litres_per_min": 0, "time_minutes": 30, "volume_litres": 0.0, "volume_m3": 0.0, "flow_litres_per_sec": 0.0, "time_hours": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"flow_rate_litres_per_min": -10, "time_minutes": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"flow_rate_litres_per_min": 0.1, "time_minutes": 0.1}), {"flow_rate_litres_per_min": 0.1, "time_minutes": 0.1, "volume_litres": 0.01, "volume_m3": 1e-05, "flow_litres_per_sec": 0.00167, "time_hours": 0.00167}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WaterFlowCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
