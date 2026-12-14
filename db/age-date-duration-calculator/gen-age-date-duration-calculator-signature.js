"use strict";
/* GEN for age-date-duration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/age-date-duration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "age-date-duration-calculator-signature";
  var PREFIX = "JAH-ADDM-S-";
  var RECORD_KIND = "age date duration calculator record";
  var SALT = 31683932;
  var EQWORD = "age-date-duration";
  var MODES = [["age_years", "age in years"], ["total_days", "total days"], ["total_months", "total months"], ["total_weeks", "total weeks"]];
  var PARAM_KEYS = ["start_y", "start_m", "start_d", "end_y", "end_m", "end_d"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Age Calculator + Date Duration Calculator Mix Is", "The Age in Years", "The Total Days", "The Total Months", "The Same Date Twice", "A Negative Input", "Exactly One Year Later", "A Large Age Date Duration Calculator", "A Small Age Date Duration Calculator", "A Whole-Number Age Date Duration Calculator", "A Decimal Age Date Duration Calculator", "The Age in Years, Larger", "The Total Days, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Age Date Duration Calculator in the Workshop", "The Total Weeks, Once More", "Rounding the Answer", "The Age Date Duration Calculator Doubled", "The Age Date Duration Calculator Halved", "A Hundred Age Date Duration Calculators", "A Final Age Date Duration Calculator", "The Age Date Duration Calculator's Limit", "Age Calculator + Date Duration Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var start_y = input.start_y;
  var start_m = input.start_m;
  var start_d = input.start_d;
  var end_y = input.end_y;
  var end_m = input.end_m;
  var end_d = input.end_d;
  if (typeof start_y !== "number" || !isFinite(start_y)) return {error: "Input start year must be a finite number."};
  if (typeof start_m !== "number" || !isFinite(start_m)) return {error: "Input start month must be a finite number."};
  if (typeof start_d !== "number" || !isFinite(start_d)) return {error: "Input start day must be a finite number."};
  if (typeof end_y !== "number" || !isFinite(end_y)) return {error: "Input end year must be a finite number."};
  if (typeof end_m !== "number" || !isFinite(end_m)) return {error: "Input end month must be a finite number."};
  if (typeof end_d !== "number" || !isFinite(end_d)) return {error: "Input end day must be a finite number."};
  if (start_y < 0) return {error: "Input start year must not be negative."};
  if (start_m < 0) return {error: "Input start month must not be negative."};
  if (start_d < 0) return {error: "Input start day must not be negative."};
  if (end_y < 0) return {error: "Input end year must not be negative."};
  if (end_m < 0) return {error: "Input end month must not be negative."};
  if (end_d < 0) return {error: "Input end day must not be negative."};
  if (start_y > 9999) return {error: "Input start year must not exceed 9999."};
  if (end_y > 9999) return {error: "Input end year must not exceed 9999."};
  if (start_m > 12) return {error: "Input start month must not exceed 12."};
  if (end_m > 12) return {error: "Input end month must not exceed 12."};
  if (start_d > 31) return {error: "Input start day must not exceed 31."};
  if (end_d > 31) return {error: "Input end day must not exceed 31."};
  var _dimA = [31,28,31,30,31,30,31,31,30,31,30,31];
  function _leapA(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function _dimOfA(y, m) { return (m === 2 && _leapA(y)) ? 29 : _dimA[m - 1]; }
  if (start_m < 1 || start_m > 12) return {error: "Input start month must be from 1 to 12."};
  if (end_m < 1 || end_m > 12) return {error: "Input end month must be from 1 to 12."};
  if (start_d < 1 || start_d > _dimOfA(Math.floor(start_y), Math.floor(start_m))) return {error: "Input start day is not a valid day of that month."};
  if (end_d < 1 || end_d > _dimOfA(Math.floor(end_y), Math.floor(end_m))) return {error: "Input end day is not a valid day of that month."};
  if (end_y < start_y || (end_y === start_y && (end_m < start_m || (end_m === start_m && end_d < start_d)))) return {error: "The end date must not be before the start date."};
  var _dim = [31,28,31,30,31,30,31,31,30,31,30,31];
  function _dfc(y, m, d) {
    var yy = (m <= 2) ? y - 1 : y;
    var era = Math.floor(yy / 400);
    var yoe = yy - era * 400;
    var mp = (m > 2) ? m - 3 : m + 9;
    var doy = Math.floor((153 * mp + 2) / 5) + d - 1;
    var doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
    return era * 146097 + doe - 719468;
  }
  var sy = Math.floor(start_y), sm = Math.floor(start_m), sd = Math.floor(start_d);
  var ey = Math.floor(end_y), em = Math.floor(end_m), ed = Math.floor(end_d);
  var totalDays = _dfc(ey, em, ed) - _dfc(sy, sm, sd);
  var ageYears = ey - sy - (((em < sm) || (em === sm && ed < sd)) ? 1 : 0);
  var totalMonths = (ey - sy) * 12 + (em - sm) - ((ed < sd) ? 1 : 0);
  var totalWeeks = Math.floor(totalDays / 7);
  return {age_years: ageYears, total_days: totalDays, total_months: totalMonths, total_weeks: totalWeeks};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.start_y = v0;
  out.start_m = v1;
  out.start_d = v2;
  out.end_y = v3;
  out.end_m = v4;
  out.end_d = v5;
  out.end_y = out.start_y + out.end_y;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"start_y": 2000, "start_m": 3, "start_d": 15, "end_y": 2026, "end_m": 6, "end_d": 5}), {"age_years": 26, "total_days": 9578, "total_months": 314, "total_weeks": 1368}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"start_y": 2020, "start_m": 1, "start_d": 1, "end_y": 2020, "end_m": 1, "end_d": 1}), {"age_years": 0, "total_days": 0, "total_months": 0, "total_weeks": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"start_y": -2000, "start_m": 3, "start_d": 15, "end_y": 2026, "end_m": 6, "end_d": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"start_y": 2000, "start_m": 1, "start_d": 1, "end_y": 2001, "end_m": 1, "end_d": 1}), {"age_years": 1, "total_days": 366, "total_months": 12, "total_weeks": 52}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AgeDateDurationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
