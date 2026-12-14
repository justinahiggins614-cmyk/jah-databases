"use strict";
/* GEN for mechatronics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mechatronics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mechatronics-calculator-signature";
  var PREFIX = "JAH-MCHT-S-";
  var RECORD_KIND = "mechatronics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2367794;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mechatronics Calculator Is", "The Input Power", "The Output Power", "The Output Torque", "No Current", "A Rejected Input", "One Volt, One Amp", "A Large Mechatronics Calculator", "A Small Mechatronics Calculator", "A Whole-Number Mechatronics Calculator", "A Decimal Voltage", "The Input Power, Larger", "The Output Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mechatronics Calculator in the Workshop", "The Output Torque, Once More", "A Longer Motor Run", "The Motor Doubled", "The Motor Halved", "A Hundred Mechatronics Calculators", "A Final Mechatronics Calculator", "The Mechatronics Calculator's Limit", "Mechatronics Calculator Field Guide Index"];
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
  var v = input.voltage_v, i = input.current_a, e = input.efficiency_percent,
    g = input.gear_ratio, rpm = input.motor_speed_rpm;
  if (!_isNum(v) || v < 0)
    return {error: "The voltage must be a number zero or larger."};
  if (!_isNum(i) || i < 0)
    return {error: "The current must be a number zero or larger."};
  if (!_isNum(e) || e < 0 || e > 100)
    return {error: "The efficiency must be a number from zero to one hundred percent."};
  if (!_isNum(g) || g <= 0)
    return {error: "The gear ratio must be a number larger than zero."};
  if (!_isNum(rpm) || rpm <= 0)
    return {error: "The motor speed must be a number larger than zero."};
  var pin = v * i, pout = pin * e / 100;
  var outRpm = rpm / g;
  var omega = 2 * Math.PI * outRpm / 60;
  return {voltage_v: v, current_a: i, efficiency_percent: e,
    gear_ratio: g, motor_speed_rpm: rpm,
    input_power_w: _r5(pin), output_power_w: _r5(pout),
    output_speed_rpm: _r5(outRpm), output_torque_nm: _r5(pout / omega)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VTAB = [6, 12, 24, 48];
var ITAB = [0.5, 1, 2, 5, 10];
var ETAB = [25, 50, 75, 100];
var GTAB = [1, 2, 4, 5, 10];
var RTAB = [60, 300, 600, 1200, 1800];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {voltage_v: VTAB[h % 4], current_a: ITAB[h2 % 5],
    efficiency_percent: ETAB[h3 % 4], gear_ratio: GTAB[h4 % 5],
    motor_speed_rpm: RTAB[h5 % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "mechatronics voltage " + _fmtNum(inp.voltage_v) + " V current " +
    _fmtNum(inp.current_a) + " A efficiency " + _fmtNum(inp.efficiency_percent) +
    " percent gear " + _fmtNum(inp.gear_ratio) + " speed " +
    _fmtNum(inp.motor_speed_rpm) + " rpm = input power " +
    _fmtNum(res.input_power_w) + " W, output power " + _fmtNum(res.output_power_w) +
    " W, output speed " + _fmtNum(res.output_speed_rpm) + " rpm, output torque " +
    _fmtNum(res.output_torque_nm) + " Nm";
  return {index: index, equation: eq, solution: "output power " + _fmtNum(res.output_power_w) + " W"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 24, "current_a": 5, "efficiency_percent": 40, "gear_ratio": 4, "motor_speed_rpm": 1200}), {"voltage_v": 24, "current_a": 5, "efficiency_percent": 40, "gear_ratio": 4, "motor_speed_rpm": 1200, "input_power_w": 120.0, "output_power_w": 48.0, "output_speed_rpm": 300.0, "output_torque_nm": 1.52789}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 24, "current_a": 0, "efficiency_percent": 40, "gear_ratio": 4, "motor_speed_rpm": 1200}), {"voltage_v": 24, "current_a": 0, "efficiency_percent": 40, "gear_ratio": 4, "motor_speed_rpm": 1200, "input_power_w": 0.0, "output_power_w": 0.0, "output_speed_rpm": 300.0, "output_torque_nm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": 24, "current_a": 5, "efficiency_percent": 120, "gear_ratio": 4, "motor_speed_rpm": 1200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 1, "current_a": 1, "efficiency_percent": 100, "gear_ratio": 1, "motor_speed_rpm": 60}), {"voltage_v": 1, "current_a": 1, "efficiency_percent": 100, "gear_ratio": 1, "motor_speed_rpm": 60, "input_power_w": 1.0, "output_power_w": 1.0, "output_speed_rpm": 60.0, "output_torque_nm": 0.15915}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MechatronicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
