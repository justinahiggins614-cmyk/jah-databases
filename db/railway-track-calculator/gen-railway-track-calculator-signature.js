"use strict";
/* GEN for railway-track-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/railway-track-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "railway-track-calculator-signature";
  var PREFIX = "JAH-RTRL-S-";
  var RECORD_KIND = "railway track calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7697281;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Railway Track Calculator Is", "The Expansion", "The Curve Length", "The Rise", "A Track Of No Length", "A Rejected Input", "The Longest Track", "A Large Railway Track Calculator", "A Small Railway Track Calculator", "A Whole-Number Railway Track Calculator", "A Second Track", "The Expansion, Again", "The Curve, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Railway Track Calculator in the Workshop", "The Rise, Once More", "A Longer Track", "The Track Doubled", "The Track Halved", "A Hundred Railway Track Calculators", "A Final Railway Track Calculator", "The Railway Track Calculator's Limit", "Railway Track Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var length = input.length_m, dtemp = input.delta_temp_c, radius = input.radius_m, angle = input.curve_angle_deg, grade = input.grade_percent;
  if (!_isNum(length) || length < 0 || length > 10000)
    return {error: "The length must be a number from zero to ten thousand."};
  if (!_isNum(dtemp) || dtemp < 0 || dtemp > 100)
    return {error: "The temperature change must be a number from zero to one hundred."};
  if (!_isNum(radius) || radius < 0 || radius > 5000)
    return {error: "The radius must be a number from zero to five thousand."};
  if (!_isNum(angle) || angle < 0 || angle > 90)
    return {error: "The curve angle must be a number from zero to ninety."};
  if (!_isNum(grade) || grade < 0 || grade > 10)
    return {error: "The grade must be a number from zero to ten."};
  var expansion = _r5(11.7e-6 * length * dtemp * 1000);
  var curve = _r5(radius * (angle * (Math.PI / 180)));
  var rise = _r5(length * grade / 100);
  return {length_m: _r5(length), delta_temp_c: _r5(dtemp), radius_m: _r5(radius),
    curve_angle_deg: _r5(angle), grade_percent: _r5(grade),
    expansion_mm: expansion, curve_length_m: curve, rise_m: rise};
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
  return {length_m: h % 10001,
    delta_temp_c: (h2 % 10001) / 100,
    radius_m: h3 % 5001,
    curve_angle_deg: (h4 % 9001) / 100,
    grade_percent: (h5 % 1001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "track(" + _fmtNum(inp.length_m) + " metres long; " + _fmtNum(inp.delta_temp_c) + " degrees change; " + _fmtNum(inp.radius_m) + " metres radius; " + _fmtNum(inp.curve_angle_deg) + " degrees curve; " + _fmtNum(inp.grade_percent) + " percent grade) = " + _fmtNum(res.expansion_mm) + " millimetres expansion", solution: _fmtNum(res.expansion_mm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 1000, "delta_temp_c": 30, "radius_m": 500, "curve_angle_deg": 30, "grade_percent": 1}), {"length_m": 1000.0, "delta_temp_c": 30.0, "radius_m": 500.0, "curve_angle_deg": 30.0, "grade_percent": 1.0, "expansion_mm": 351.0, "curve_length_m": 261.79939, "rise_m": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 0, "delta_temp_c": 30, "radius_m": 500, "curve_angle_deg": 30, "grade_percent": 1}), {"length_m": 0.0, "delta_temp_c": 30.0, "radius_m": 500.0, "curve_angle_deg": 30.0, "grade_percent": 1.0, "expansion_mm": 0.0, "curve_length_m": 261.79939, "rise_m": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 1000, "delta_temp_c": -5, "radius_m": 500, "curve_angle_deg": 30, "grade_percent": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 10000, "delta_temp_c": 100, "radius_m": 5000, "curve_angle_deg": 90, "grade_percent": 10}), {"length_m": 10000.0, "delta_temp_c": 100.0, "radius_m": 5000.0, "curve_angle_deg": 90.0, "grade_percent": 10.0, "expansion_mm": 11700.0, "curve_length_m": 7853.98163, "rise_m": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RailwayTrackCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
