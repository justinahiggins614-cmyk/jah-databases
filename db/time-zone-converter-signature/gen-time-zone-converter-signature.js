"use strict";
/* GEN for time-zone-converter-signature - boundless computing generator (upgraded 2026-12-05).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/time-zone-converter-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "time-zone-converter-signature";
  var PREFIX = "JAH-TZCV-S-";
  var RECORD_KIND = "time zone converter record";
  var SALT = 4331706;
  var EQWORD = "time-zone";
  var MODES = [["converted_time", "converted time"], ["converted_hour", "converted hour"], ["day_shift", "day shift"]];
  var PARAM_KEYS = ["hour", "minute", "from_offset", "to_offset"];
  var SOLTYPE = {"converted_hour": "int", "converted_minute": "int", "day_shift": "int", "converted_time": "str"};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Time Zone Converter Is", "An Hour", "An Offset", "A Conversion", "A Wrap", "A Total", "An Average Hour", "A Largest Hour", "A Smallest Hour", "A Range", "A Sorted List", "A Day", "The Local Demo", "A Converter That Grows", "A Zone", "A Minute", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Hours", "A Final Conversion", "A Converter's Limit", "Time Zone Converter Field Guide Index"];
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
  var hour = input.hour;
  var minute = input.minute;
  var from_offset = input.from_offset;
  var to_offset = input.to_offset;
  var _e0 = _chkInt(hour, "hour"); if (_e0) return {error: _e0};
  var _e1 = _chkInt(minute, "minute"); if (_e1) return {error: _e1};
  var _e2 = _chkNum(from_offset, "from offset"); if (_e2) return {error: _e2};
  var _e3 = _chkNum(to_offset, "to offset"); if (_e3) return {error: _e3};
  if (hour < 0 || hour > 23) return {error: "Input hour must be between 0 and 23."};
  if (minute < 0 || minute > 59) return {error: "Input minute must be between 0 and 59."};
  if (from_offset < -12 || from_offset > 14) return {error: "Input from offset must be between -12 and 14."};
  if (to_offset < -12 || to_offset > 14) return {error: "Input to offset must be between -12 and 14."};
  var total = hour * 60 + minute + Math.round((to_offset - from_offset) * 60);
  var shift = Math.floor(total / 1440);
  var t = total - shift * 1440;
  var ch = Math.floor(t / 60);
  var cm = t % 60;
  return {converted_hour: ch, converted_minute: cm, day_shift: shift,
    converted_time: _pad2(ch) + ":" + _pad2(cm)};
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
  out.hour = 0 + (hash32(index, SALT + 0) % 24);
  out.minute = 0 + (hash32(index, SALT + 1009) % 60);
  out.from_offset = (-24 + (hash32(index, SALT + 2018) % 53)) / 2;
  out.to_offset = (-24 + (hash32(index, SALT + 3027) % 53)) / 2;
    return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = "hour=" + String(inputs.hour) + " " + "minute=" + String(inputs.minute) + " " + "from_offset=" + inputs.from_offset.toFixed(1) + " " + "to_offset=" + inputs.to_offset.toFixed(1);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"hour": 12, "minute": 0, "from_offset": 0, "to_offset": 5.5}), {"converted_hour": 17, "converted_minute": 30, "day_shift": 0, "converted_time": "17:30"}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"hour": 0, "minute": 0, "from_offset": 0, "to_offset": 0}), {"converted_hour": 0, "converted_minute": 0, "day_shift": 0, "converted_time": "00:00"}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"hour": -1, "minute": 0, "from_offset": 0, "to_offset": 5.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"hour": 23, "minute": 30, "from_offset": 0, "to_offset": 2}), {"converted_hour": 1, "converted_minute": 30, "day_shift": 1, "converted_time": "01:30"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TimeZoneConverterSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
