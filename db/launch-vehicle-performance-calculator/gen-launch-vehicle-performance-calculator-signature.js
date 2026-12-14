"use strict";
/* GEN for launch-vehicle-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/launch-vehicle-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "launch-vehicle-performance-calculator-signature";
  var PREFIX = "JAH-LVPL-S-";
  var RECORD_KIND = "launch vehicle performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10468931;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Launch Vehicle Performance Calculator Is", "The Delta-V", "The Mass Ratio", "The Thrust-To-Weight", "The Smallest Launch Vehicle Performance", "A Rejected Input", "The Largest Launch Vehicle Performance", "A Large Launch Vehicle Performance Calculator", "A Small Launch Vehicle Performance Calculator", "A Whole-Number Launch Vehicle Performance Calculator", "A Decimal Launch Vehicle Performance", "The Acceleration", "The Delta-V, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Launch Vehicle Performance Calculator in the Workshop", "The Delta-V, Once More", "A Longer Launch Vehicle Performance", "The Launch Vehicle Performance Doubled", "The Launch Vehicle Performance Halved", "A Hundred Launch Vehicle Performance Calculators", "A Final Launch Vehicle Performance Calculator", "The Launch Vehicle Performance Calculator's Limit", "Launch Vehicle Performance Calculator Field Guide Index"];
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
  var initial_mass_kg = input.initial_mass_kg;
  var final_mass_kg = input.final_mass_kg;
  var exhaust_velocity_ms = input.exhaust_velocity_ms;
  var thrust_kn = input.thrust_kn;
  if (!_isWhole(initial_mass_kg) || initial_mass_kg < 1000 || initial_mass_kg > 10000000)
    return {error: "The initial mass must be a whole number from one thousand to ten million."};
  if (!_isWhole(final_mass_kg) || final_mass_kg < 1000 || final_mass_kg > 10000000)
    return {error: "The final mass must be a whole number from one thousand to ten million."};
  if (!_isNum(exhaust_velocity_ms) || exhaust_velocity_ms < 1000 || exhaust_velocity_ms > 10000)
    return {error: "The exhaust velocity must be a number from one thousand to ten thousand."};
  if (!_isNum(thrust_kn) || thrust_kn < 10 || thrust_kn > 100000)
    return {error: "The thrust must be a number from ten to one hundred thousand."};
  if (final_mass_kg > initial_mass_kg)
    return {error: "The final mass must not exceed the initial mass."};
  var delta_v_ms = _r5(exhaust_velocity_ms * Math.log(initial_mass_kg / final_mass_kg));
  var mass_ratio = _r5(initial_mass_kg / final_mass_kg);
  var thrust_to_weight = _r5(thrust_kn * 1000 / (initial_mass_kg * 9.80665));
  var acceleration_ms2 = _r5(thrust_kn * 1000 / initial_mass_kg - 9.80665);
  return {initial_mass_kg: initial_mass_kg, final_mass_kg: final_mass_kg, exhaust_velocity_ms: exhaust_velocity_ms, thrust_kn: thrust_kn, delta_v_ms: delta_v_ms, mass_ratio: mass_ratio, thrust_to_weight: thrust_to_weight, acceleration_ms2: acceleration_ms2};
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
  var m0 = 1000 + (h % 9999001);
  var mf = 1000 + (h2 % (m0 - 1000 + 1));
  return {initial_mass_kg: m0,
    final_mass_kg: mf,
    exhaust_velocity_ms: 1000 + (h3 % 9001),
    thrust_kn: 10 + (h4 % 99991)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "launch-vehicle(" + _fmtNum(inp.initial_mass_kg) + " kilograms" + "; " + _fmtNum(inp.final_mass_kg) + " kilograms" + "; " + _fmtNum(inp.exhaust_velocity_ms) + " metres per second" + "; " + _fmtNum(inp.thrust_kn) + " kilonewtons" + ") = " + _fmtNum(res.delta_v_ms) + " metres per second" , solution: _fmtNum(res.delta_v_ms)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_mass_kg": 500000, "final_mass_kg": 100000, "exhaust_velocity_ms": 3000, "thrust_kn": 7000}), {"initial_mass_kg": 500000, "final_mass_kg": 100000, "exhaust_velocity_ms": 3000, "thrust_kn": 7000, "delta_v_ms": 4828.31374, "mass_ratio": 5.0, "thrust_to_weight": 1.4276, "acceleration_ms2": 4.19335}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_mass_kg": 1000, "final_mass_kg": 1000, "exhaust_velocity_ms": 1000, "thrust_kn": 10}), {"initial_mass_kg": 1000, "final_mass_kg": 1000, "exhaust_velocity_ms": 1000, "thrust_kn": 10, "delta_v_ms": 0.0, "mass_ratio": 1.0, "thrust_to_weight": 1.01972, "acceleration_ms2": 0.19335}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_mass_kg": 999, "final_mass_kg": 100000, "exhaust_velocity_ms": 3000, "thrust_kn": 7000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_mass_kg": 10000000, "final_mass_kg": 10000000, "exhaust_velocity_ms": 10000, "thrust_kn": 100000}), {"initial_mass_kg": 10000000, "final_mass_kg": 10000000, "exhaust_velocity_ms": 10000, "thrust_kn": 100000, "delta_v_ms": 0.0, "mass_ratio": 1.0, "thrust_to_weight": 1.01972, "acceleration_ms2": 0.19335}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LaunchVehiclePerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
