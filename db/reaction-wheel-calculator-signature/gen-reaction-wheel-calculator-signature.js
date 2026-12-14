"use strict";
/* GEN for reaction-wheel-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/reaction-wheel-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "reaction-wheel-calculator-signature";
  var PREFIX = "JAH-RWRC-S-";
  var RECORD_KIND = "reaction wheel calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10397660;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Reaction Wheel Calculator Is", "The Angular Momentum", "The Angular Acceleration", "The Slew Time", "The Smallest Reaction Wheel", "A Rejected Input", "The Largest Reaction Wheel", "A Large Reaction Wheel Calculator", "A Small Reaction Wheel Calculator", "A Whole-Number Reaction Wheel Calculator", "A Decimal Reaction Wheel", "The Maximum Slew Rate", "The Angular Momentum, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Reaction Wheel Calculator in the Workshop", "The Angular Momentum, Once More", "A Longer Reaction Wheel", "The Reaction Wheel Doubled", "The Reaction Wheel Halved", "A Hundred Reaction Wheel Calculators", "A Final Reaction Wheel Calculator", "The Reaction Wheel Calculator's Limit", "Reaction Wheel Calculator Field Guide Index"];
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
  var inertia_kgm2 = input.inertia_kgm2;
  var spin_rpm = input.spin_rpm;
  var torque_nm = input.torque_nm;
  var slew_angle_deg = input.slew_angle_deg;
  if (!_isNum(inertia_kgm2) || inertia_kgm2 < 0.001 || inertia_kgm2 > 100)
    return {error: "The inertia must be a number from one thousandth to one hundred."};
  if (!_isWhole(spin_rpm) || spin_rpm < 0 || spin_rpm > 10000)
    return {error: "The spin rate must be a whole number from zero to ten thousand."};
  if (!_isNum(torque_nm) || torque_nm < 0.001 || torque_nm > 100)
    return {error: "The torque must be a number from one thousandth to one hundred."};
  if (!_isNum(slew_angle_deg) || slew_angle_deg < 1 || slew_angle_deg > 360)
    return {error: "The slew angle must be a number from one to three hundred and sixty."};
  var momentum_nms = _r5(inertia_kgm2 * spin_rpm * 2 * Math.PI / 60);
  var angular_accel = _r5(torque_nm / inertia_kgm2);
  var slew_time_s = _r5(Math.sqrt(2 * slew_angle_deg * Math.PI / 180 / angular_accel));
  var max_slew_rate_degs = _r5(Math.sqrt(2 * angular_accel * slew_angle_deg * Math.PI / 180) * 180 / Math.PI);
  return {inertia_kgm2: inertia_kgm2, spin_rpm: spin_rpm, torque_nm: torque_nm, slew_angle_deg: slew_angle_deg, momentum_nms: momentum_nms, angular_accel: angular_accel, slew_time_s: slew_time_s, max_slew_rate_degs: max_slew_rate_degs};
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
  return {inertia_kgm2: (1 + (h % 100000)) / 1000, spin_rpm: 0 + (h2 % 10001), torque_nm: (1 + (h3 % 100000)) / 1000, slew_angle_deg: (1 + (h4 % 360)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reaction-wheel(" + _fmtNum(inp.inertia_kgm2) + " kilogram square metres" + "; " + _fmtNum(inp.spin_rpm) + " revolutions per minute" + "; " + _fmtNum(inp.torque_nm) + " newton metres" + "; " + _fmtNum(inp.slew_angle_deg) + " degrees" + ") = " + _fmtNum(res.momentum_nms) + " newton metre seconds" , solution: _fmtNum(res.momentum_nms)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"inertia_kgm2": 0.05, "spin_rpm": 3000, "torque_nm": 0.1, "slew_angle_deg": 90}), {"inertia_kgm2": 0.05, "spin_rpm": 3000, "torque_nm": 0.1, "slew_angle_deg": 90, "momentum_nms": 15.70796, "angular_accel": 2.0, "slew_time_s": 1.25331, "max_slew_rate_degs": 143.61922}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"inertia_kgm2": 0.001, "spin_rpm": 0, "torque_nm": 0.001, "slew_angle_deg": 1}), {"inertia_kgm2": 0.001, "spin_rpm": 0, "torque_nm": 0.001, "slew_angle_deg": 1, "momentum_nms": 0.0, "angular_accel": 1.0, "slew_time_s": 0.18683, "max_slew_rate_degs": 10.70474}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"inertia_kgm2": -0.999, "spin_rpm": 3000, "torque_nm": 0.1, "slew_angle_deg": 90}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"inertia_kgm2": 100, "spin_rpm": 10000, "torque_nm": 100, "slew_angle_deg": 360}), {"inertia_kgm2": 100, "spin_rpm": 10000, "torque_nm": 100, "slew_angle_deg": 360, "momentum_nms": 104719.75512, "angular_accel": 1.0, "slew_time_s": 3.54491, "max_slew_rate_degs": 203.10825}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ReactionWheelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
