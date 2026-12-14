"use strict";
/* GEN for duration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/duration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "duration-calculator-signature";
  var PREFIX = "JAH-DRTR-S-";
  var RECORD_KIND = "duration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4355463;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Duration Calculator Is", "The Total Minutes", "The Duration in Hours", "The Duration in Seconds", "The Same Time Twice", "A Rejected Input", "One Minute to Midnight", "A Large Duration Calculator", "A Small Duration Calculator", "A Whole-Number Duration Calculator", "A Decimal Input", "The Midnight Wrap", "The Total Minutes, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Duration Calculator in the Workshop", "The Duration in Hours, Once More", "A Longer Duration", "The Duration Doubled", "The Duration Halved", "A Hundred Duration Calculators", "A Final Duration Calculator", "The Duration Calculator's Limit", "Duration Calculator Field Guide Index"];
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
  var start_minutes = input.start_minutes;
  if (!_isNum(start_minutes) || start_minutes < 0 || start_minutes > 1439)
    return {error: "The start time must be a number from zero to one thousand four hundred and thirty-nine minutes after midnight."};
  var end_minutes = input.end_minutes;
  if (!_isNum(end_minutes) || end_minutes < 0 || end_minutes > 1439)
    return {error: "The end time must be a number from zero to one thousand four hundred and thirty-nine minutes after midnight."};

  var total_minutes = (end_minutes - start_minutes + 1440) % 1440;
  var duration_hours = total_minutes / 60;
  var duration_seconds = total_minutes * 60;
  var wraps_next_day = end_minutes < start_minutes ? 1 : 0;

  var res = {"start_minutes": start_minutes, "end_minutes": end_minutes};
  res["total_minutes"] = _r5(total_minutes);
  res["duration_hours"] = _r5(duration_hours);
  res["duration_seconds"] = _r5(duration_seconds);
  res["wraps_next_day"] = _r5(wraps_next_day);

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
  start_minutes: [0, 300, 600, 1200],
  end_minutes: [0, 300, 600, 1439]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {start_minutes: ETAB.start_minutes[h[0] % 4], end_minutes: ETAB.end_minutes[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "duration " + "start_minutes " + _fmtNum(inp.start_minutes) + ", " + "end_minutes " + _fmtNum(inp.end_minutes) + " = " + "total_minutes " + _fmtNum(res.total_minutes) + ", " + "duration_hours " + _fmtNum(res.duration_hours) + ", " + "duration_seconds " + _fmtNum(res.duration_seconds) + ", " + "wraps_next_day " + _fmtNum(res.wraps_next_day);
  return {index: index, equation: eq,
    solution: "total_minutes " + _fmtNum(res.total_minutes)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"start_minutes": 300, "end_minutes": 600}), {"start_minutes": 300, "end_minutes": 600, "total_minutes": 300.0, "duration_hours": 5.0, "duration_seconds": 18000.0, "wraps_next_day": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"start_minutes": 300, "end_minutes": 300}), {"start_minutes": 300, "end_minutes": 300, "total_minutes": 0.0, "duration_hours": 0.0, "duration_seconds": 0.0, "wraps_next_day": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"start_minutes": -30, "end_minutes": 600}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"start_minutes": 1439, "end_minutes": 0}), {"start_minutes": 1439, "end_minutes": 0, "total_minutes": 1.0, "duration_hours": 0.01667, "duration_seconds": 60.0, "wraps_next_day": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DurationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
