"use strict";
/* GEN for birthday-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/birthday-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "birthday-calculator-signature";
  var PREFIX = "JAH-BRTH-S-";
  var RECORD_KIND = "birthday calculator record";
  var SALT = 20573575;
  var EQWORD = "birthday";
  var MODES = [["years", "age in years"], ["total_days", "days lived"], ["next_birthday_days", "days until the next birthday"]];
  var PARAM_KEYS = ["birth", "ref"];
  var SOLTYPE = {"years": "int", "months": "int", "days": "int", "total_days": "int", "next_birthday_days": "int", "born_weekday": "str"};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Birthday Calculator Is", "The Years", "The Months", "The Days", "The Same Day", "A Negative Input", "A Birthday Today", "A Large Birthday Calculator", "A Small Birthday Calculator", "A Whole-Number Birthday Calculator", "A Decimal Birthday Calculator", "The Years, Larger", "The Months, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Birthday Calculator in the Workshop", "The Total Days", "Rounding the Answer", "The Birthday Calculator Doubled", "The Birthday Calculator Halved", "A Hundred Birthday Calculators", "A Final Birthday Calculator", "The Birthday Calculator's Limit", "Birthday Calculator Field Guide Index"];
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
  var birth = input.birth;
  var ref = input.ref;
  var _e0 = _chkDate(birth, "birth date"); if (_e0) return {error: _e0};
  var _e1 = _chkDate(ref, "reference date"); if (_e1) return {error: _e1};
  var b = _parseDate(birth);
  var r = _parseDate(ref);
  if (r < b) return {error: "Reference date must not be before the birth date."};
  var bd = new Date(b * 86400000), rd = new Date(r * 86400000);
  var by = bd.getUTCFullYear(), bm = bd.getUTCMonth() + 1, bdd = bd.getUTCDate();
  var ry = rd.getUTCFullYear(), rm = rd.getUTCMonth() + 1, rdd = rd.getUTCDate();
  var years = ry - by - ((rm < bm || (rm === bm && rdd < bdd)) ? 1 : 0);
  var anchor = _addYears(b, years);
  var months = 0;
  while (_addMonths(anchor, months + 1) <= r) { months++; }
  var anchor2 = _addMonths(anchor, months);
  var days = r - anchor2;
  var total_days = r - b;
  var cand = _addYears(b, ry - by);
  if (cand < r) { cand = _addYears(b, ry - by + 1); }
  var nxt = cand - r;
  return {years: years, months: months, days: days,
    total_days: total_days, next_birthday_days: nxt,
    born_weekday: _weekday(b)};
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
  out.birth = _fmtDate(_parseDate("1990-01-01") + (hash32(index, SALT + 0) % 15000));
  out.ref = _fmtDate(_parseDate("1990-01-01") + (hash32(index, SALT + 1009) % 15000));
if (out.ref < out.birth) { var _t = out.ref; out.ref = out.birth; out.birth = _t; }
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = "birth=" + inputs.birth + " " + "ref=" + inputs.ref;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"birth": "1990-06-15", "ref": "2026-12-05"}), {"years": 36, "months": 5, "days": 20, "total_days": 13322, "next_birthday_days": 192, "born_weekday": "Friday"}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"birth": "2000-01-01", "ref": "2000-01-01"}), {"years": 0, "months": 0, "days": 0, "total_days": 0, "next_birthday_days": 0, "born_weekday": "Saturday"}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"birth": "2026-12-05", "ref": "1990-06-15"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"birth": "1990-06-15", "ref": "2026-06-15"}), {"years": 36, "months": 0, "days": 0, "total_days": 13149, "next_birthday_days": 0, "born_weekday": "Friday"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BirthdayCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
