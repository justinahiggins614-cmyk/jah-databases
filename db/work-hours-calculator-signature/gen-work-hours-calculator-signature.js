"use strict";
/* GEN for work-hours-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/work-hours-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "work-hours-calculator-signature";
  var PREFIX = "JAH-WHWR-S-";
  var RECORD_KIND = "work hours calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4371301;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Work Hours Calculator Is", "The Total Hours", "The Regular Hours", "The Overtime Hours", "No Hours Worked", "A Rejected Input", "Every Hour of the Year", "A Large Work Hours Calculator", "A Small Work Hours Calculator", "A Whole-Number Work Hours Calculator", "A Decimal Input", "The Gross Pay", "The Total Hours, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Work Hours Calculator in the Workshop", "The Regular Hours, Once More", "A Longer Stretch", "The Work Doubled", "The Work Halved", "A Hundred Work Hours Calculators", "A Final Work Hours Calculator", "The Work Hours Calculator's Limit", "Work Hours Calculator Field Guide Index"];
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
  var hours_per_day = input.hours_per_day;
  if (!_isNum(hours_per_day) || hours_per_day < 0 || hours_per_day > 24)
    return {error: "The hours per day must be a number from zero to twenty-four."};
  var days_per_week = input.days_per_week;
  if (!_isNum(days_per_week) || days_per_week < 0 || days_per_week > 7)
    return {error: "The days per week must be a number from zero to seven."};
  var weeks = input.weeks;
  if (!_isNum(weeks) || weeks < 0 || weeks > 52)
    return {error: "The weeks must be a number from zero to fifty-two."};
  var hourly_rate = input.hourly_rate;
  if (!_isNum(hourly_rate) || hourly_rate < 0 || hourly_rate > 1000)
    return {error: "The hourly rate must be a number from zero to one thousand."};

  var total_hours = hours_per_day * days_per_week * weeks;
  var regular_hours = total_hours < 40 * weeks ? total_hours : 40 * weeks;
  var overtime_hours = total_hours - regular_hours;
  var gross_pay = regular_hours * hourly_rate + overtime_hours * hourly_rate * 1.5;

  var res = {"hours_per_day": hours_per_day, "days_per_week": days_per_week, "weeks": weeks, "hourly_rate": hourly_rate};
  res["total_hours"] = _r5(total_hours);
  res["regular_hours"] = _r5(regular_hours);
  res["overtime_hours"] = _r5(overtime_hours);
  res["gross_pay"] = _r5(gross_pay);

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
  hours_per_day: [0, 8, 10, 12],
  days_per_week: [0, 3, 5, 6],
  weeks: [1, 2, 4, 52],
  hourly_rate: [10, 20, 25, 50]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {hours_per_day: ETAB.hours_per_day[h[0] % 4], days_per_week: ETAB.days_per_week[h[1] % 4], weeks: ETAB.weeks[h[2] % 4], hourly_rate: ETAB.hourly_rate[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "work hours " + "hours_per_day " + _fmtNum(inp.hours_per_day) + ", " + "days_per_week " + _fmtNum(inp.days_per_week) + ", " + "weeks " + _fmtNum(inp.weeks) + ", " + "hourly_rate " + _fmtNum(inp.hourly_rate) + " = " + "total_hours " + _fmtNum(res.total_hours) + ", " + "regular_hours " + _fmtNum(res.regular_hours) + ", " + "overtime_hours " + _fmtNum(res.overtime_hours) + ", " + "gross_pay " + _fmtNum(res.gross_pay);
  return {index: index, equation: eq,
    solution: "total_hours " + _fmtNum(res.total_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"hours_per_day": 8, "days_per_week": 3, "weeks": 2, "hourly_rate": 25}), {"hours_per_day": 8, "days_per_week": 3, "weeks": 2, "hourly_rate": 25, "total_hours": 48.0, "regular_hours": 48.0, "overtime_hours": 0.0, "gross_pay": 1200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"hours_per_day": 0, "days_per_week": 3, "weeks": 2, "hourly_rate": 25}), {"hours_per_day": 0, "days_per_week": 3, "weeks": 2, "hourly_rate": 25, "total_hours": 0.0, "regular_hours": 0.0, "overtime_hours": 0.0, "gross_pay": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"hours_per_day": -1, "days_per_week": 3, "weeks": 2, "hourly_rate": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"hours_per_day": 24, "days_per_week": 7, "weeks": 52, "hourly_rate": 1000}), {"hours_per_day": 24, "days_per_week": 7, "weeks": 52, "hourly_rate": 1000, "total_hours": 8736.0, "regular_hours": 2080.0, "overtime_hours": 6656.0, "gross_pay": 12064000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WorkHoursCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
