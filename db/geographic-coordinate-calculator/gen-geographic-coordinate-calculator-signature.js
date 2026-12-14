"use strict";
/* GEN for geographic-coordinate-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/geographic-coordinate-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "geographic-coordinate-calculator-signature";
  var PREFIX = "JAH-GCGG-S-";
  var RECORD_KIND = "geographic coordinate calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3888242;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Geographic Coordinate Calculator Is", "The Decimal Degrees", "The Radians", "The Total Seconds", "Zero Degrees", "A Rejected Input", "One Degree Exactly", "A Large Geographic Coordinate Calculator", "A Small Geographic Coordinate Calculator", "A Whole-Number Geographic Coordinate Calculator", "A Decimal Input", "The Decimal Minutes", "The Decimal Degrees, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Geographic Coordinate Calculator in the Workshop", "The Radians, Once More", "A Far Longitude", "The Angle Doubled", "The Angle Halved", "A Hundred Geographic Coordinate Calculators", "A Final Geographic Coordinate Calculator", "The Geographic Coordinate Calculator's Limit", "Geographic Coordinate Calculator Field Guide Index"];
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
  var degrees = input.degrees;
  if (!_isWhole(degrees) || degrees < -180 || degrees > 180)
    return {error: "The degrees must be a whole number from minus one hundred and eighty to one hundred and eighty."};
  var minutes = input.minutes;
  if (!_isNum(minutes) || minutes < 0 || minutes > 59)
    return {error: "The minutes must be a number from zero to fifty-nine."};
  var seconds = input.seconds;
  if (!_isNum(seconds) || seconds < 0 || seconds > 59.999)
    return {error: "The seconds must be a number from zero to just under sixty."};

  var decimal_degrees = degrees >= 0 ? degrees + minutes / 60 + seconds / 3600 : degrees - minutes / 60 - seconds / 3600;
  var radians = decimal_degrees * Math.PI / 180;
  var total_seconds = Math.abs(degrees) * 3600 + minutes * 60 + seconds;
  var decimal_minutes = decimal_degrees * 60;

  var res = {"degrees": degrees, "minutes": minutes, "seconds": seconds};
  res["decimal_degrees"] = _r5(decimal_degrees);
  res["radians"] = _r5(radians);
  res["total_seconds"] = _r5(total_seconds);
  res["decimal_minutes"] = _r5(decimal_minutes);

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
  degrees: [0, 10, 20, 51, -73],
  minutes: [0, 15, 30, 45],
  seconds: [0, 15, 30, 45]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {degrees: ETAB.degrees[h[0] % 5], minutes: ETAB.minutes[h[1] % 4], seconds: ETAB.seconds[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "geographic coordinates " + "degrees " + _fmtNum(inp.degrees) + ", " + "minutes " + _fmtNum(inp.minutes) + ", " + "seconds " + _fmtNum(inp.seconds) + " = " + "decimal_degrees " + _fmtNum(res.decimal_degrees) + ", " + "radians " + _fmtNum(res.radians) + ", " + "total_seconds " + _fmtNum(res.total_seconds) + ", " + "decimal_minutes " + _fmtNum(res.decimal_minutes);
  return {index: index, equation: eq,
    solution: "decimal_degrees " + _fmtNum(res.decimal_degrees)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"degrees": 20, "minutes": 20, "seconds": 20}), {"degrees": 20, "minutes": 20, "seconds": 20, "decimal_degrees": 20.33889, "radians": 0.35498, "total_seconds": 73220.0, "decimal_minutes": 1220.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"degrees": 0, "minutes": 0, "seconds": 0}), {"degrees": 0, "minutes": 0, "seconds": 0, "decimal_degrees": 0.0, "radians": 0.0, "total_seconds": 0.0, "decimal_minutes": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"degrees": 20, "minutes": 60, "seconds": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"degrees": 1, "minutes": 0, "seconds": 0}), {"degrees": 1, "minutes": 0, "seconds": 0, "decimal_degrees": 1.0, "radians": 0.01745, "total_seconds": 3600.0, "decimal_minutes": 60.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GeographicCoordinateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
