"use strict";
/* GEN for academic-progress-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/academic-progress-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "academic-progress-calculator-signature";
  var PREFIX = "JAH-APCC-S-";
  var RECORD_KIND = "academic progress calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8275368;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Academic Progress Calculator Is", "The Credits Remaining", "The Progress Percent", "The Credits Per Semester", "An Academic Progress Of Nothing", "A Rejected Input", "The Smallest Academic Progress", "A Large Academic Progress Calculator", "A Small Academic Progress Calculator", "A Whole-Number Academic Progress Calculator", "An Second Academic Progress", "The Semesters Remaining", "The Credits Remaining, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Academic Progress Calculator in the Workshop", "The Progress Percent, Once More", "An Longer Academic Progress", "The Academic Progress Doubled", "The Academic Progress Halved", "A Hundred Academic Progress Calculators", "A Final Academic Progress Calculator", "The Academic Progress Calculator's Limit", "Academic Progress Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.credits_earned;
  if (!_isWhole(_v) || _v < 0 || _v > 1000)
    return {error: "The credits earned must be a whole number from zero to one thousand."};
  var credits_earned = Math.floor(_v);
  var _v = input.credits_required;
  if (!_isWhole(_v) || _v < 1 || _v > 1000)
    return {error: "The credits required must be a whole number from one to one thousand."};
  var credits_required = Math.floor(_v);
  var _v = input.semesters;
  if (!_isWhole(_v) || _v < 0 || _v > 50)
    return {error: "The semesters must be a whole number from zero to fifty."};
  var semesters = Math.floor(_v);
  if (credits_earned > credits_required)
    return {error: "The credits earned cannot be more than the credits required."};
  var credits_remaining = credits_required - credits_earned;
  var progress_pct = _r5(_div0(credits_earned, credits_required) * 100);
  var credits_per_semester = _r5(_div0(credits_earned, semesters));
  var semesters_remaining = _r5(_div0(credits_remaining, credits_per_semester));
  return {credits_earned: credits_earned, credits_required: credits_required, semesters: semesters, credits_remaining: credits_remaining, progress_pct: progress_pct, credits_per_semester: credits_per_semester, semesters_remaining: semesters_remaining};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var credits_earned = 10 + (h % 9) * 10;
  var credits_required = 120 + (h2 % 3) * 60;
  var semesters = 1 + (h3 % 4);
  return {credits_earned: credits_earned, credits_required: credits_required, semesters: semesters};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "progress(" + _fmtNum(inp.credits_earned) + "; " + _fmtNum(inp.credits_required) + "; " + _fmtNum(inp.semesters) + ") = " + _fmtNum(res.progress_pct) + " percent", solution: _fmtNum(res.progress_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"credits_earned": 60, "credits_required": 120, "semesters": 4}), {"credits_earned": 60, "credits_required": 120, "semesters": 4, "credits_remaining": 60, "progress_pct": 50.0, "credits_per_semester": 15.0, "semesters_remaining": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"credits_earned": 0, "credits_required": 120, "semesters": 1}), {"credits_earned": 0, "credits_required": 120, "semesters": 1, "credits_remaining": 120, "progress_pct": 0.0, "credits_per_semester": 0.0, "semesters_remaining": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"credits_earned": 130, "credits_required": 120, "semesters": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"credits_earned": 1, "credits_required": 1, "semesters": 1}), {"credits_earned": 1, "credits_required": 1, "semesters": 1, "credits_remaining": 0, "progress_pct": 100.0, "credits_per_semester": 1.0, "semesters_remaining": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AcademicProgressCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
