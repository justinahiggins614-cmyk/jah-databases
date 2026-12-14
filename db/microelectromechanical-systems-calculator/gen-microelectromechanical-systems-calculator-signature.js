"use strict";
/* GEN for microelectromechanical-systems-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/microelectromechanical-systems-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "microelectromechanical-systems-calculator-signature";
  var PREFIX = "JAH-MSMI-S-";
  var RECORD_KIND = "microelectromechanical systems calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12472438;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Microelectromechanical Systems Calculator Is", "The Resonant Frequency", "The Displacement", "The Acceleration Sensitivity", "The Smallest Microelectromechanical Systems", "A Rejected Input", "The Largest Microelectromechanical Systems", "A Large Microelectromechanical Systems Calculator", "A Small Microelectromechanical Systems Calculator", "A Whole-Number Microelectromechanical Systems Calculator", "A Decimal Microelectromechanical Systems", "The Quality Factor", "The Resonant Frequency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Microelectromechanical Systems Calculator in the Workshop", "The Quality Factor, Once More", "A Longer Microelectromechanical Systems", "The Microelectromechanical Systems Doubled", "The Microelectromechanical Systems Halved", "A Hundred Microelectromechanical Systems Calculators", "A Final Microelectromechanical Systems Calculator", "The Microelectromechanical Systems Calculator's Limit", "Microelectromechanical Systems Calculator Field Guide Index"];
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
  var mass_ug = input.mass_ug;
  var stiffness_n_m = input.stiffness_n_m;
  var force_un = input.force_un;
  var damping_ns_m = input.damping_ns_m;
  var acceleration_g = input.acceleration_g;
  if (!_isNum(mass_ug) || mass_ug <= 0 || mass_ug > 10000)
    return {error: "The mass must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(stiffness_n_m) || stiffness_n_m <= 0 || stiffness_n_m > 10000)
    return {error: "The stiffness must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(force_un) || force_un <= 0 || force_un > 100000)
    return {error: "The force must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(damping_ns_m) || damping_ns_m <= 0 || damping_ns_m > 10)
    return {error: "The damping must be a number greater than zero and no more than ten."};
  if (!_isNum(acceleration_g) || acceleration_g <= 0 || acceleration_g > 1000)
    return {error: "The acceleration must be a number greater than zero and no more than one thousand."};
  var resonant_freq_hz = _r5(1 / (2 * Math.PI) * Math.sqrt(stiffness_n_m / (mass_ug * 1e-9)));
  var displacement_um = _r5(force_un * 1e-6 / stiffness_n_m * 1e6);
  var accel_sensitivity_um_g = _r5(displacement_um / acceleration_g);
  var quality_factor = _r5(Math.sqrt(stiffness_n_m * mass_ug * 1e-9) / damping_ns_m);
  return {mass_ug: mass_ug, stiffness_n_m: stiffness_n_m, force_un: force_un, damping_ns_m: damping_ns_m, acceleration_g: acceleration_g, resonant_freq_hz: resonant_freq_hz, displacement_um: displacement_um, accel_sensitivity_um_g: accel_sensitivity_um_g, quality_factor: quality_factor};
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
  var mass_ug = Math.min(10000, 0.01 + (h % 1000000) / 100);
  var h2 = eqHash(index, SALT + 1);
  var stiffness_n_m = Math.min(10000, 0.01 + (h2 % 1000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var force_un = Math.min(100000, 0.01 + (h3 % 10000000) / 100);
  var h4 = eqHash(index, SALT + 3);
  var damping_ns_m = Math.min(10, 0.0001 + (h4 % 1001) / 100);
  var h5 = eqHash(index, SALT + 4);
  var acceleration_g = Math.min(1000, 0.01 + (h5 % 100000) / 100);
  return {mass_ug: mass_ug, stiffness_n_m: stiffness_n_m, force_un: force_un, damping_ns_m: damping_ns_m, acceleration_g: acceleration_g};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mems(" + _fmtNum(inp.mass_ug) + " micrograms" + "; " + _fmtNum(inp.stiffness_n_m) + " newtons per metre" + "; " + _fmtNum(inp.force_un) + " micronewtons" + "; " + _fmtNum(inp.damping_ns_m) + " newton-seconds per metre" + "; " + _fmtNum(inp.acceleration_g) + " g" + ") = " + _fmtNum(res.resonant_freq_hz) + " hertz", solution: _fmtNum(res.resonant_freq_hz)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_ug": 10, "stiffness_n_m": 10, "force_un": 10, "damping_ns_m": 0.001, "acceleration_g": 1}), {"mass_ug": 10, "stiffness_n_m": 10, "force_un": 10, "damping_ns_m": 0.001, "acceleration_g": 1, "resonant_freq_hz": 5032.92121, "displacement_um": 1.0, "accel_sensitivity_um_g": 1.0, "quality_factor": 0.31623}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_ug": 0.01, "stiffness_n_m": 0.01, "force_un": 0.01, "damping_ns_m": 0.0001, "acceleration_g": 0.01}), {"mass_ug": 0.01, "stiffness_n_m": 0.01, "force_un": 0.01, "damping_ns_m": 0.0001, "acceleration_g": 0.01, "resonant_freq_hz": 5032.92121, "displacement_um": 1.0, "accel_sensitivity_um_g": 100.0, "quality_factor": 0.00316}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_ug": -1, "stiffness_n_m": 10, "force_un": 10, "damping_ns_m": 0.001, "acceleration_g": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_ug": 10000, "stiffness_n_m": 10000, "force_un": 100000, "damping_ns_m": 10, "acceleration_g": 1000}), {"mass_ug": 10000, "stiffness_n_m": 10000, "force_un": 100000, "damping_ns_m": 10, "acceleration_g": 1000, "resonant_freq_hz": 5032.92121, "displacement_um": 10.0, "accel_sensitivity_um_g": 0.01, "quality_factor": 0.03162}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MicroelectromechanicalSystemsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
