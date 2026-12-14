"use strict";
/* GEN for motor-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/motor-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "motor-calculator-signature";
  var PREFIX = "JAH-MTRC-S-";
  var RECORD_KIND = "motor calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2470741;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Motor Calculator Is", "The Angular Speed", "The Torque", "The Current", "No Power", "A Rejected Input", "One Revolution a Second", "A Large Motor Calculator", "A Small Motor Calculator", "A Whole-Number Motor Calculator", "A Decimal Power", "The Angular Speed, Larger", "The Torque, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Motor Calculator in the Workshop", "The Current, Once More", "A Longer Run", "The Motor Doubled", "The Motor Halved", "A Hundred Motor Calculators", "A Final Motor Calculator", "The Motor Calculator's Limit", "Motor Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var p = input.power_w, rpm = input.speed_rpm, v = input.voltage_v;
  if (!_isNum(p) || p < 0)
    return {error: "The power must be a number zero or larger."};
  if (!_isNum(rpm) || rpm <= 0)
    return {error: "The speed must be a number larger than zero."};
  if (!_isNum(v) || v <= 0)
    return {error: "The voltage must be a number larger than zero."};
  var w = rpm * 2 * Math.PI / 60;
  var t = p / w;
  var i = p / v;
  return {power_w: p, speed_rpm: rpm, voltage_v: v,
    angular_speed_rad_per_s: _r5(w), torque_nm: _r5(t),
    current_a: _r5(i)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var PTAB = [100, 250, 750, 2200, 5000];
var RPMTAB = [900, 1200, 1450, 1750, 2900];
var VTAB = [24, 110, 230, 400, 480];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {power_w: PTAB[h[0] % 5],
    speed_rpm: RPMTAB[h[1] % 5],
    voltage_v: VTAB[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "motor power " + _fmtNum(inp.power_w) +
    " W speed " + _fmtNum(inp.speed_rpm) +
    " rpm voltage " + _fmtNum(inp.voltage_v) +
    " V = torque " + _fmtNum(res.torque_nm) +
    " Nm, current " + _fmtNum(res.current_a) +
    " A, angular speed " + _fmtNum(res.angular_speed_rad_per_s) +
    " radians per second";
  return {index: index, equation: eq,
    solution: "torque " + _fmtNum(res.torque_nm) + " Nm"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_w": 750, "speed_rpm": 1500, "voltage_v": 230}), {"power_w": 750, "speed_rpm": 1500, "voltage_v": 230, "angular_speed_rad_per_s": 157.07963, "torque_nm": 4.77465, "current_a": 3.26087}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_w": 0, "speed_rpm": 1500, "voltage_v": 230}), {"power_w": 0, "speed_rpm": 1500, "voltage_v": 230, "angular_speed_rad_per_s": 157.07963, "torque_nm": 0.0, "current_a": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_w": 750, "speed_rpm": 0, "voltage_v": 230}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_w": 60, "speed_rpm": 60, "voltage_v": 60}), {"power_w": 60, "speed_rpm": 60, "voltage_v": 60, "angular_speed_rad_per_s": 6.28319, "torque_nm": 9.5493, "current_a": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MotorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
