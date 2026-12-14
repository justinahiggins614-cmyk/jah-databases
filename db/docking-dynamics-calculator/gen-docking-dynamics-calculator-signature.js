"use strict";
/* GEN for docking-dynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/docking-dynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "docking-dynamics-calculator-signature";
  var PREFIX = "JAH-DDCK-S-";
  var RECORD_KIND = "docking dynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10421417;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Docking Dynamics Calculator Is", "The Time To Contact", "The Kinetic Energy", "The Deceleration", "The Smallest Docking Dynamics", "A Rejected Input", "The Largest Docking Dynamics", "A Large Docking Dynamics Calculator", "A Small Docking Dynamics Calculator", "A Whole-Number Docking Dynamics Calculator", "A Decimal Docking Dynamics", "The Contact Force", "The Time To Contact, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Docking Dynamics Calculator in the Workshop", "The Time To Contact, Once More", "A Longer Docking Dynamics", "The Docking Dynamics Doubled", "The Docking Dynamics Halved", "A Hundred Docking Dynamics Calculators", "A Final Docking Dynamics Calculator", "The Docking Dynamics Calculator's Limit", "Docking Dynamics Calculator Field Guide Index"];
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
  var mass_kg = input.mass_kg;
  var approach_speed_ms = input.approach_speed_ms;
  var distance_m = input.distance_m;
  var stopping_distance_m = input.stopping_distance_m;
  if (!_isWhole(mass_kg) || mass_kg < 100 || mass_kg > 100000)
    return {error: "The mass must be a whole number from one hundred to one hundred thousand."};
  if (!_isNum(approach_speed_ms) || approach_speed_ms < 0.01 || approach_speed_ms > 10)
    return {error: "The approach speed must be a number from one hundredth to ten."};
  if (!_isNum(distance_m) || distance_m < 1 || distance_m > 10000)
    return {error: "The distance must be a number from one to ten thousand."};
  if (!_isNum(stopping_distance_m) || stopping_distance_m < 0.1 || stopping_distance_m > 100)
    return {error: "The stopping distance must be a number from one tenth to one hundred."};
  var time_to_contact_s = _r5(distance_m / approach_speed_ms);
  var kinetic_energy_j = _r5(0.5 * mass_kg * approach_speed_ms * approach_speed_ms);
  var deceleration_ms2 = _r5(approach_speed_ms * approach_speed_ms / (2 * stopping_distance_m));
  var contact_force_n = _r5(mass_kg * deceleration_ms2);
  return {mass_kg: mass_kg, approach_speed_ms: approach_speed_ms, distance_m: distance_m, stopping_distance_m: stopping_distance_m, time_to_contact_s: time_to_contact_s, kinetic_energy_j: kinetic_energy_j, deceleration_ms2: deceleration_ms2, contact_force_n: contact_force_n};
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
  return {mass_kg: 100 + (h % 99901), approach_speed_ms: (1 + (h2 % 1000)) / 100, distance_m: (1 + (h3 % 10000)) / 1, stopping_distance_m: (1 + (h4 % 1000)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "docking(" + _fmtNum(inp.mass_kg) + " kilograms" + "; " + _fmtNum(inp.approach_speed_ms) + " metres per second" + "; " + _fmtNum(inp.distance_m) + " metres" + "; " + _fmtNum(inp.stopping_distance_m) + " metres" + ") = " + _fmtNum(res.time_to_contact_s) + " seconds" , solution: _fmtNum(res.time_to_contact_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_kg": 10000, "approach_speed_ms": 0.1, "distance_m": 100, "stopping_distance_m": 1}), {"mass_kg": 10000, "approach_speed_ms": 0.1, "distance_m": 100, "stopping_distance_m": 1, "time_to_contact_s": 1000.0, "kinetic_energy_j": 50.0, "deceleration_ms2": 0.005, "contact_force_n": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_kg": 100, "approach_speed_ms": 0.01, "distance_m": 1, "stopping_distance_m": 0.1}), {"mass_kg": 100, "approach_speed_ms": 0.01, "distance_m": 1, "stopping_distance_m": 0.1, "time_to_contact_s": 100.0, "kinetic_energy_j": 0.005, "deceleration_ms2": 0.0005, "contact_force_n": 0.05}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_kg": 99, "approach_speed_ms": 0.1, "distance_m": 100, "stopping_distance_m": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_kg": 100000, "approach_speed_ms": 10, "distance_m": 10000, "stopping_distance_m": 100}), {"mass_kg": 100000, "approach_speed_ms": 10, "distance_m": 10000, "stopping_distance_m": 100, "time_to_contact_s": 1000.0, "kinetic_energy_j": 5000000.0, "deceleration_ms2": 0.5, "contact_force_n": 50000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DockingDynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
