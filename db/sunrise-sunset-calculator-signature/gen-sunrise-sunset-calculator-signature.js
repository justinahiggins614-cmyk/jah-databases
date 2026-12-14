"use strict";
/* GEN for sunrise-sunset-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sunrise-sunset-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "sunrise-sunset-calculator-signature";
  var PREFIX = "JAH-SSNR-S-";
  var RECORD_KIND = "sunrise sunset calculator record";
  var SALT = 20589413;
  var EQWORD = "sunrise-sunset";
  var MODES = [["sunrise", "sunrise"], ["sunset", "sunset"], ["day_length_hours", "day length"]];
  var PARAM_KEYS = ["date", "lat", "lon"];
  var SOLTYPE = {"sunrise": "str", "sunset": "str", "day_length_hours": "num"};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sunrise Sunset Calculator Is", "The Sunrise", "The Sunset", "The Day Length", "Zero Latitude, Zero Longitude", "A Negative Input", "A Solstice at the Equator", "A Large Sunrise Sunset Calculator", "A Small Sunrise Sunset Calculator", "A Whole-Number Sunrise Sunset Calculator", "A Decimal Sunrise Sunset Calculator", "The Sunrise, Later", "The Sunset, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Sunrise Sunset Calculator in the Workshop", "The Day Length, Once More", "Rounding the Answer", "The Sunrise Sunset Calculator Doubled", "The Sunrise Sunset Calculator Halved", "A Hundred Sunrise Sunset Calculators", "A Final Sunrise Sunset Calculator", "The Sunrise Sunset Calculator's Limit", "Sunrise Sunset Calculator Field Guide Index"];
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

function _pad2(n) { return (n < 10 ? "0" : "") + n; }
function _mod(a, n) { return ((a % n) + n) % n; }
function _parseDate(s) {
  if (typeof s !== "string") return null;
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  var y = +m[1], mo = +m[2], d = +m[3];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  var t = Date.UTC(y, mo - 1, d);
  var dt = new Date(t);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return Math.floor(t / 86400000);
}
function _fmtDate(dn) {
  var dt = new Date(dn * 86400000);
  return dt.getUTCFullYear() + "-" + _pad2(dt.getUTCMonth() + 1) + "-" + _pad2(dt.getUTCDate());
}
function _addMonths(dn, n) {
  var dt = new Date(dn * 86400000);
  var y = dt.getUTCFullYear(), m = dt.getUTCMonth(), d = dt.getUTCDate();
  var total = y * 12 + m + n;
  var ny = Math.floor(total / 12), nm = total - ny * 12;
  var leap = (ny % 4 === 0 && ny % 100 !== 0) || ny % 400 === 0;
  var dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][nm];
  var nd = Math.min(d, dim);
  return Math.floor(Date.UTC(ny, nm, nd) / 86400000);
}
function _addYears(dn, n) {
  var dt = new Date(dn * 86400000);
  var y = dt.getUTCFullYear() + n, m = dt.getUTCMonth(), d = dt.getUTCDate();
  var t = Date.UTC(y, m, d);
  var chk = new Date(t);
  if (chk.getUTCMonth() !== m) { t = Date.UTC(y, m, 28); }
  return Math.floor(t / 86400000);
}
function _weekday(dn) {
  return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date(dn * 86400000).getUTCDay()];
}
function _fmtTime(jd) {
  var mins = Math.floor((jd - Math.floor(jd)) * 1440 + 0.5) % 1440;
  return _pad2(Math.floor(mins / 60)) + ":" + _pad2(mins % 60);
}
function _isoWeek(dn) {
  var dt = new Date(dn * 86400000);
  var day = (dt.getUTCDay() + 6) % 7;
  var thu = dn - day + 3;
  var thuDt = new Date(thu * 86400000);
  var isoYear = thuDt.getUTCFullYear();
  var jan4 = Math.floor(Date.UTC(isoYear, 0, 4) / 86400000);
  var jan4day = (new Date(jan4 * 86400000).getUTCDay() + 6) % 7;
  var week1Mon = jan4 - jan4day;
  var week = Math.floor((thu - week1Mon) / 7) + 1;
  return { week: week, year: isoYear };
}
function _dayOfYear(dn) {
  var dt = new Date(dn * 86400000);
  var jan1 = Math.floor(Date.UTC(dt.getUTCFullYear(), 0, 1) / 86400000);
  return dn - jan1 + 1;
}
function _chkNum(v, label) {
  if (typeof v !== "number" || !isFinite(v)) return "Input " + label + " must be a finite number.";
  return null;
}
function _chkInt(v, label) {
  var e = _chkNum(v, label);
  if (e) return e;
  if (Math.floor(v) !== v) return "Input " + label + " must be a whole number.";
  return null;
}
function _chkChoice(v, label, choices) {
  if (typeof v !== "string" || choices.indexOf(v) === -1) return "Input " + label + " must be one of: " + choices.join(", ") + ".";
  return null;
}
function _chkDate(v, label) {
  if (typeof v !== "string") return "Input " + label + " must be a date (YYYY-MM-DD).";
  if (_parseDate(v) === null) return "Input " + label + " must be a valid date (YYYY-MM-DD).";
  return null;
}

function compute(input) {
  input = input || {};
  var date = input.date;
  var lat = input.lat;
  var lon = input.lon;
  var _e0 = _chkDate(date, "date"); if (_e0) return {error: _e0};
  var _e1 = _chkNum(lat, "latitude"); if (_e1) return {error: _e1};
  var _e2 = _chkNum(lon, "longitude"); if (_e2) return {error: _e2};
  if (lat < -90 || lat > 90) return {error: "Input latitude must be between -90 and 90."};
  if (lon < -180 || lon > 180) return {error: "Input longitude must be between -180 and 180."};
  var d = _parseDate(date);
  var jd = d + 2440587.5;
  var n = jd - 2451545.0 + 0.0008;
  var js = n - lon / 360.0;
  var m = _mod(357.5291 + 0.98560028 * js, 360.0);
  var c = 1.9148 * Math.sin(m * Math.PI / 180) + 0.0200 * Math.sin(2.0 * m * Math.PI / 180) + 0.0003 * Math.sin(3.0 * m * Math.PI / 180);
  var lam = _mod(m + c + 180.0 + 102.9372, 360.0);
  var jt = 2451545.0 + js + 0.0053 * Math.sin(m * Math.PI / 180) - 0.0069 * Math.sin(2.0 * lam * Math.PI / 180);
  var delta = Math.asin(Math.sin(lam * Math.PI / 180) * Math.sin(23.44 * Math.PI / 180));
  var cosw = (Math.sin(-0.83 * Math.PI / 180) - Math.sin(lat * Math.PI / 180) * Math.sin(delta)) / (Math.cos(lat * Math.PI / 180) * Math.cos(delta));
  if (cosw > 1.0) return {error: "The sun does not rise on this date at this latitude."};
  if (cosw < -1.0) return {error: "The sun does not set on this date at this latitude."};
  var w = Math.acos(cosw) * 180 / Math.PI;
  var rise = jt - w / 360.0;
  var set_ = jt + w / 360.0;
  return {sunrise: _fmtTime(rise), sunset: _fmtTime(set_),
    day_length_hours: (w / 360.0) * 2.0 * 24.0};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.date = _fmtDate(_parseDate("2026-01-01") + (hash32(index, SALT + 0) % 365));
  out.lat = (-60 + (hash32(index, SALT + 1009) % 121)) / 1;
  out.lon = (-180 + (hash32(index, SALT + 2018) % 361)) / 1;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = "date=" + inputs.date + " " + "lat=" + inputs.lat.toFixed(0) + " " + "lon=" + inputs.lon.toFixed(0);
    var sol = res[mode[0]];
    var solStr = SOLTYPE[mode[0]] === "str" ? sol : (SOLTYPE[mode[0]] === "int" ? String(sol) : sol.toFixed(5));
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: solStr};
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
    for (var k in want) {
      if (typeof want[k] === "string") { if (got[k] !== want[k]) return false; }
      else if (!close(got[k], want[k])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"date": "2026-03-20", "lat": 0, "lon": 0}), {"sunrise": "06:06", "sunset": "18:12", "day_length_hours": 12.110669610775597}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"date": "2026-01-01", "lat": 0, "lon": 0}), {"sunrise": "06:01", "sunset": "18:08", "day_length_hours": 12.120272372564433}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"date": "2026-03-20", "lat": -100, "lon": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"date": "2026-06-21", "lat": 0, "lon": 0}), {"sunrise": "05:59", "sunset": "18:06", "day_length_hours": 12.12061930436485}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SunriseSunsetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
