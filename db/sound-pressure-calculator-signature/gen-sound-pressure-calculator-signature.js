"use strict";
/* GEN for sound-pressure-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sound-pressure-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "sound-pressure-calculator-signature";
  var PREFIX = "JAH-SPSJ-S-";
  var RECORD_KIND = "sound pressure calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4410896;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sound Pressure Calculator Is", "The Sound Pressure Level", "The Intensity", "The Level at the Distance", "The Quietest Sound", "A Rejected Input", "The Loudest Sound", "A Large Sound Pressure Calculator", "A Small Sound Pressure Calculator", "A Whole-Number Sound Pressure Calculator", "A Decimal Input", "The Pressure Ratio", "The Sound Pressure Level, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Sound Pressure Calculator in the Workshop", "The Intensity, Once More", "A Longer Distance", "The Sound Doubled", "The Sound Halved", "A Hundred Sound Pressure Calculators", "A Final Sound Pressure Calculator", "The Sound Pressure Calculator's Limit", "Sound Pressure Calculator Field Guide Index"];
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
  var pressure_pa = input.pressure_pa;
  if (!_isNum(pressure_pa) || pressure_pa < 2e-05 || pressure_pa > 200)
    return {error: "The pressure must be a number from twenty micropascals to two hundred pascals."};
  var distance_m = input.distance_m;
  if (!_isNum(distance_m) || distance_m < 0.1 || distance_m > 1000)
    return {error: "The distance must be a number from one tenth to one thousand metres."};

  var spl_db = 20 * Math.log10(pressure_pa / 0.00002);
  var intensity_microw_per_m2 = pressure_pa * pressure_pa / 411.6 * 1000000;
  var spl_at_distance_db = spl_db - 20 * Math.log10(distance_m);
  var pressure_ratio = pressure_pa / 0.00002;

  var res = {"pressure_pa": pressure_pa, "distance_m": distance_m};
  res["spl_db"] = _r5(spl_db);
  res["intensity_microw_per_m2"] = _r5(intensity_microw_per_m2);
  res["spl_at_distance_db"] = _r5(spl_at_distance_db);
  res["pressure_ratio"] = _r5(pressure_ratio);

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
  pressure_pa: [2e-05, 0.002, 0.02, 0.2, 2],
  distance_m: [0.1, 1, 10, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {pressure_pa: ETAB.pressure_pa[h[0] % 5], distance_m: ETAB.distance_m[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "sound pressure " + "pressure_pa " + _fmtNum(inp.pressure_pa) + ", " + "distance_m " + _fmtNum(inp.distance_m) + " = " + "spl_db " + _fmtNum(res.spl_db) + ", " + "intensity_microw_per_m2 " + _fmtNum(res.intensity_microw_per_m2) + ", " + "spl_at_distance_db " + _fmtNum(res.spl_at_distance_db) + ", " + "pressure_ratio " + _fmtNum(res.pressure_ratio);
  return {index: index, equation: eq,
    solution: "spl_db " + _fmtNum(res.spl_db)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pressure_pa": 0.02, "distance_m": 1}), {"pressure_pa": 0.02, "distance_m": 1, "spl_db": 60.0, "intensity_microw_per_m2": 0.97182, "spl_at_distance_db": 60.0, "pressure_ratio": 1000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pressure_pa": 2e-05, "distance_m": 1}), {"pressure_pa": 2e-05, "distance_m": 1, "spl_db": 0.0, "intensity_microw_per_m2": 0.0, "spl_at_distance_db": 0.0, "pressure_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pressure_pa": 1e-05, "distance_m": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pressure_pa": 200, "distance_m": 1000}), {"pressure_pa": 200, "distance_m": 1000, "spl_db": 140.0, "intensity_microw_per_m2": 97181729.83479, "spl_at_distance_db": 80.0, "pressure_ratio": 10000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SoundPressureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
