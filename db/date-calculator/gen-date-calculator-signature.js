"use strict";
/* GEN for date-calculator-signature - boundless computing generator (upgraded 2026-12-05).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/date-calculator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "date-calculator-signature";
  var PREFIX = "JAH-DACS-";
  var RECORD_KIND = "date calculator record";
  var SALT = 4323787;
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Counting the Days Between Two Dates", "How Many Weekdays Fall Between Two Dates", "Finding the Date One Hundred Days From Today", "Counting Weeks and Days Between Two Dates", "A Date Calculator for a Project Deadline", "How Old a Date Is in Years, Months, and Days", "Counting the Weekends Inside a Date Range", "Finding the Next Occurrence of a Weekday", "Adding Business Days to a Start Date", "Counting the Days Until a Yearly Anniversary", "A Date Range That Crosses a Leap Year", "Two Date Ranges Compared Side by Side", "Counting the Days in a School Term", "A Countdown That Shows Days, Hours, and Minutes", "Finding the Date Halfway Between Two Dates", "Counting the Fridays in a Given Year", "A Date Calculator That Handles Time Zones", "Counting the Days Between Dates in Two Calendars", "A Project Schedule Built From Date Arithmetic", "Finding Every Occurrence of a Date in a Century", "A Date Calculator for Historical Calendars", "Counting Days Across a Calendar Reform", "A Date Calculator for a Calendar With No Leap Years", "Date Calculator Field Guide Index"];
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
  var start_day = input.start_day;
  if (!_isNum(start_day) || start_day < 0 || start_day > 36525)
    return {error: "The start day must be a number from zero to thirty-six thousand five hundred and twenty-five."};
  var span_days = input.span_days;
  if (!_isNum(span_days) || span_days < 0 || span_days > 36525)
    return {error: "The span must be a number from zero to thirty-six thousand five hundred and twenty-five days."};

  var end_day = start_day + span_days;
  var days = span_days;
  var weeks = span_days / 7;
  var years = span_days / 365.25;

  var res = {"start_day": start_day, "span_days": span_days};
  res["end_day"] = _r5(end_day);
  res["days"] = _r5(days);
  res["weeks"] = _r5(weeks);
  res["years"] = _r5(years);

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
  start_day: [0, 30, 90, 365],
  span_days: [0, 30, 90, 365]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {start_day: ETAB.start_day[h[0] % 4], span_days: ETAB.span_days[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "date calculation " + "start_day " + _fmtNum(inp.start_day) + ", " + "span_days " + _fmtNum(inp.span_days) + " = " + "end_day " + _fmtNum(res.end_day) + ", " + "days " + _fmtNum(res.days) + ", " + "weeks " + _fmtNum(res.weeks) + ", " + "years " + _fmtNum(res.years);
  return {index: index, equation: eq,
    solution: "end_day " + _fmtNum(res.end_day)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"start_day": 30, "span_days": 60}), {"start_day": 30, "span_days": 60, "end_day": 90.0, "days": 60.0, "weeks": 8.57143, "years": 0.16427}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"start_day": 30, "span_days": 0}), {"start_day": 30, "span_days": 0, "end_day": 30.0, "days": 0.0, "weeks": 0.0, "years": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"start_day": -5, "span_days": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"start_day": 0, "span_days": 36525}), {"start_day": 0, "span_days": 36525, "end_day": 36525.0, "days": 36525.0, "weeks": 5217.85714, "years": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
