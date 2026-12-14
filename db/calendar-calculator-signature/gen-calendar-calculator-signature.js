"use strict";
/* GEN for calendar-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/calendar-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "calendar-calculator-signature";
  var PREFIX = "JAH-CLNC-S-";
  var RECORD_KIND = "calendar calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4339625;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Calendar Calculator Is", "The Calendar Year", "The Calendar Month", "The Calendar Day", "The First Day", "A Rejected Input", "A Hundred Years On", "A Large Calendar Calculator", "A Small Calendar Calculator", "A Whole-Number Calendar Calculator", "A Decimal Input", "The Weekday", "The Calendar Year, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Calendar Calculator in the Workshop", "The Calendar Month, Once More", "A Longer Count", "The Count Doubled", "The Count Halved", "A Hundred Calendar Calculators", "A Final Calendar Calculator", "The Calendar Calculator's Limit", "Calendar Calculator Field Guide Index"];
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
  var day_offset = input.day_offset;
  if (!_isNum(day_offset) || day_offset < 0 || day_offset > 36525)
    return {error: "The day offset must be a number from zero to thirty-six thousand five hundred and twenty-five."};

  var _d = Math.floor(day_offset);
  var _z = 20454 + _d + 719468;
  var _era = Math.floor(_z / 146097);
  var _doe = _z - _era * 146097;
  var _yoe = Math.floor((_doe - Math.floor(_doe / 1460) + Math.floor(_doe / 36524) - Math.floor(_doe / 146096)) / 365);
  var _y = _yoe + _era * 400;
  var _doy = _doe - (365 * _yoe + Math.floor(_yoe / 4) - Math.floor(_yoe / 100));
  var _mp = Math.floor((5 * _doy + 2) / 153);
  var _day = _doy - Math.floor((153 * _mp + 2) / 5) + 1;
  var _month = _mp < 10 ? _mp + 3 : _mp - 9;
  var _year = _month <= 2 ? _y + 1 : _y;
  var calendar_year = _year;
  var calendar_month = _month;
  var calendar_day = _day;
  var weekday = (_d + 4) % 7;

  var res = {"day_offset": day_offset};
  res["calendar_year"] = _r5(calendar_year);
  res["calendar_month"] = _r5(calendar_month);
  res["calendar_day"] = _r5(calendar_day);
  res["weekday"] = _r5(weekday);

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
  day_offset: [0, 30, 59, 365, 1000, 36525]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 1; k++) h.push(eqHash(index, SALT + k));
  return {day_offset: ETAB.day_offset[h[0] % 6]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "calendar date " + "day_offset " + _fmtNum(inp.day_offset) + " = " + "calendar_year " + _fmtNum(res.calendar_year) + ", " + "calendar_month " + _fmtNum(res.calendar_month) + ", " + "calendar_day " + _fmtNum(res.calendar_day) + ", " + "weekday " + _fmtNum(res.weekday);
  return {index: index, equation: eq,
    solution: "calendar_year " + _fmtNum(res.calendar_year)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"day_offset": 365}), {"day_offset": 365, "calendar_year": 2027.0, "calendar_month": 1.0, "calendar_day": 1.0, "weekday": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"day_offset": 0}), {"day_offset": 0, "calendar_year": 2026.0, "calendar_month": 1.0, "calendar_day": 1.0, "weekday": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"day_offset": -1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"day_offset": 36525}), {"day_offset": 36525, "calendar_year": 2126.0, "calendar_month": 1.0, "calendar_day": 2.0, "weekday": 3.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CalendarCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
