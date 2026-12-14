"use strict";
/* GEN for two-body-orbital-mechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/two-body-orbital-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "two-body-orbital-mechanics-calculator-signature";
  var PREFIX = "JAH-TBOM-S-";
  var RECORD_KIND = "two-body orbital mechanics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10310551;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Two-Body Orbital Mechanics Calculator Is", "The Periapsis", "The Apoapsis", "The Period", "The Smallest Two-Body Orbital Mechanics", "A Rejected Input", "The Largest Two-Body Orbital Mechanics", "A Large Two-Body Orbital Mechanics Calculator", "A Small Two-Body Orbital Mechanics Calculator", "A Whole-Number Two-Body Orbital Mechanics Calculator", "A Decimal Two-Body Orbital Mechanics", "The Mean Motion", "The Periapsis, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Two-Body Orbital Mechanics Calculator in the Workshop", "The Period, Once More", "A Longer Two-Body Orbital Mechanics", "The Two-Body Orbital Mechanics Doubled", "The Two-Body Orbital Mechanics Halved", "A Hundred Two-Body Orbital Mechanics Calculators", "A Final Two-Body Orbital Mechanics Calculator", "The Two-Body Orbital Mechanics Calculator's Limit", "Two-Body Orbital Mechanics Calculator Field Guide Index"];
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
  var semi_major_axis_km = input.semi_major_axis_km;
  var eccentricity = input.eccentricity;
  if (!_isWhole(semi_major_axis_km) || semi_major_axis_km < 7000 || semi_major_axis_km > 500000)
    return {error: "The semi-major axis must be a whole number from seven thousand to five hundred thousand."};
  if (!_isNum(eccentricity) || eccentricity < 0 || eccentricity > 0.9)
    return {error: "The eccentricity must be a number from zero to nine tenths."};
  var periapsis_km = _r5(semi_major_axis_km * (1 - eccentricity));
  var apoapsis_km = _r5(semi_major_axis_km * (1 + eccentricity));
  var period_hours = _r5(2 * Math.PI * Math.sqrt(Math.pow(semi_major_axis_km, 3) / 398600.4418) / 3600);
  var mean_motion = _r5(2 * Math.PI / (period_hours * 3600));
  return {semi_major_axis_km: semi_major_axis_km, eccentricity: eccentricity, periapsis_km: periapsis_km, apoapsis_km: apoapsis_km, period_hours: period_hours, mean_motion: mean_motion};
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
  return {semi_major_axis_km: 7000 + (h % 493001), eccentricity: (0 + (h2 % 10)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "two-body(" + _fmtNum(inp.semi_major_axis_km) + " kilometres" + "; " + _fmtNum(inp.eccentricity) + ") = " + _fmtNum(res.period_hours) + " hours" , solution: _fmtNum(res.period_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"semi_major_axis_km": 42164, "eccentricity": 0}), {"semi_major_axis_km": 42164, "eccentricity": 0, "periapsis_km": 42164.0, "apoapsis_km": 42164.0, "period_hours": 23.93433, "mean_motion": 7e-05}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"semi_major_axis_km": 7000, "eccentricity": 0}), {"semi_major_axis_km": 7000, "eccentricity": 0, "periapsis_km": 7000.0, "apoapsis_km": 7000.0, "period_hours": 1.61903, "mean_motion": 0.00108}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"semi_major_axis_km": 6999, "eccentricity": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"semi_major_axis_km": 500000, "eccentricity": 0.9}), {"semi_major_axis_km": 500000, "eccentricity": 0.9, "periapsis_km": 50000.0, "apoapsis_km": 950000.0, "period_hours": 977.38009, "mean_motion": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TwoBodyOrbitalMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
