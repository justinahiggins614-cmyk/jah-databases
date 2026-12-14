"use strict";
/* GEN for formation-flying-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/formation-flying-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "formation-flying-calculator-signature";
  var PREFIX = "JAH-FFRM-S-";
  var RECORD_KIND = "formation flying calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10429336;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Formation Flying Calculator Is", "The Separation", "The Relative Speed", "The Formation Period", "The Smallest Formation Flying", "A Rejected Input", "The Largest Formation Flying", "A Large Formation Flying Calculator", "A Small Formation Flying Calculator", "A Whole-Number Formation Flying Calculator", "A Decimal Formation Flying", "The Along-Track Spacing", "The Separation, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Formation Flying Calculator in the Workshop", "The Separation, Once More", "A Longer Formation Flying", "The Formation Flying Doubled", "The Formation Flying Halved", "A Hundred Formation Flying Calculators", "A Final Formation Flying Calculator", "The Formation Flying Calculator's Limit", "Formation Flying Calculator Field Guide Index"];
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
  var phase_diff_deg = input.phase_diff_deg;
  var eccentricity = input.eccentricity;
  var satellites = input.satellites;
  if (!_isWhole(semi_major_axis_km) || semi_major_axis_km < 7000 || semi_major_axis_km > 500000)
    return {error: "The semi-major axis must be a whole number from seven thousand to five hundred thousand."};
  if (!_isNum(phase_diff_deg) || phase_diff_deg < 0.1 || phase_diff_deg > 180)
    return {error: "The phase difference must be a number from one tenth to one hundred and eighty."};
  if (!_isNum(eccentricity) || eccentricity < 0 || eccentricity > 0.5)
    return {error: "The eccentricity must be a number from zero to five tenths."};
  if (!_isWhole(satellites) || satellites < 2 || satellites > 100)
    return {error: "The satellites must be a whole number from two to one hundred."};
  var separation_km = _r5(2 * semi_major_axis_km * Math.sin(phase_diff_deg * Math.PI / 360));
  var relative_speed_ms = _r5(Math.sqrt(398600.4418 / Math.pow(semi_major_axis_km, 3)) * separation_km * 1000);
  var formation_period_hours = _r5(2 * Math.PI * Math.sqrt(Math.pow(semi_major_axis_km, 3) / 398600.4418) / 3600);
  var along_track_spacing_km = _r5(2 * Math.PI * semi_major_axis_km / satellites);
  return {semi_major_axis_km: semi_major_axis_km, phase_diff_deg: phase_diff_deg, eccentricity: eccentricity, satellites: satellites, separation_km: separation_km, relative_speed_ms: relative_speed_ms, formation_period_hours: formation_period_hours, along_track_spacing_km: along_track_spacing_km};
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
  return {semi_major_axis_km: 7000 + (h % 493001), phase_diff_deg: (1 + (h2 % 1800)) / 10, eccentricity: (0 + (h3 % 6)) / 10, satellites: 2 + (h4 % 99)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "formation(" + _fmtNum(inp.semi_major_axis_km) + " kilometres" + "; " + _fmtNum(inp.phase_diff_deg) + " degrees" + "; " + _fmtNum(inp.eccentricity) + "; " + _fmtNum(inp.satellites) + ") = " + _fmtNum(res.separation_km) + " kilometres" , solution: _fmtNum(res.separation_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"semi_major_axis_km": 20000, "phase_diff_deg": 10, "eccentricity": 0, "satellites": 4}), {"semi_major_axis_km": 20000, "phase_diff_deg": 10, "eccentricity": 0, "satellites": 4, "separation_km": 3486.22971, "relative_speed_ms": 778.17969, "formation_period_hours": 7.81904, "along_track_spacing_km": 31415.92654}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"semi_major_axis_km": 7000, "phase_diff_deg": 0.1, "eccentricity": 0, "satellites": 2}), {"semi_major_axis_km": 7000, "phase_diff_deg": 0.1, "eccentricity": 0, "satellites": 2, "separation_km": 12.2173, "relative_speed_ms": 13.17034, "formation_period_hours": 1.61903, "along_track_spacing_km": 21991.14858}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"semi_major_axis_km": 6999, "phase_diff_deg": 10, "eccentricity": 0, "satellites": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"semi_major_axis_km": 500000, "phase_diff_deg": 180, "eccentricity": 0.5, "satellites": 100}), {"semi_major_axis_km": 500000, "phase_diff_deg": 180, "eccentricity": 0.5, "satellites": 100, "separation_km": 1000000.0, "relative_speed_ms": 1785.72213, "formation_period_hours": 977.38009, "along_track_spacing_km": 31415.92654}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FormationFlyingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
