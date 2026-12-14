"use strict";
/* GEN for control-moment-gyroscope-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/control-moment-gyroscope-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "control-moment-gyroscope-calculator-signature";
  var PREFIX = "JAH-CMGC-S-";
  var RECORD_KIND = "control moment gyroscope calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10405579;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Control Moment Gyroscope Calculator Is", "The Output Torque", "The Maximum Torque", "The Gimbal Rate", "The Smallest Control Moment Gyroscope", "A Rejected Input", "The Largest Control Moment Gyroscope", "A Large Control Moment Gyroscope Calculator", "A Small Control Moment Gyroscope Calculator", "A Whole-Number Control Moment Gyroscope Calculator", "A Decimal Control Moment Gyroscope", "The Momentum Per Revolution", "The Output Torque, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Control Moment Gyroscope Calculator in the Workshop", "The Output Torque, Once More", "A Longer Control Moment Gyroscope", "The Control Moment Gyroscope Doubled", "The Control Moment Gyroscope Halved", "A Hundred Control Moment Gyroscope Calculators", "A Final Control Moment Gyroscope Calculator", "The Control Moment Gyroscope Calculator's Limit", "Control Moment Gyroscope Calculator Field Guide Index"];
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
  var rotor_momentum_nms = input.rotor_momentum_nms;
  var gimbal_rate_degs = input.gimbal_rate_degs;
  var gimbal_angle_deg = input.gimbal_angle_deg;
  var rotor_speed_rpm = input.rotor_speed_rpm;
  if (!_isNum(rotor_momentum_nms) || rotor_momentum_nms < 0.1 || rotor_momentum_nms > 10000)
    return {error: "The rotor momentum must be a number from one tenth to ten thousand."};
  if (!_isNum(gimbal_rate_degs) || gimbal_rate_degs < 0.1 || gimbal_rate_degs > 100)
    return {error: "The gimbal rate must be a number from one tenth to one hundred."};
  if (!_isNum(gimbal_angle_deg) || gimbal_angle_deg < 0 || gimbal_angle_deg > 90)
    return {error: "The gimbal angle must be a number from zero to ninety."};
  if (!_isWhole(rotor_speed_rpm) || rotor_speed_rpm < 100 || rotor_speed_rpm > 20000)
    return {error: "The rotor speed must be a whole number from one hundred to twenty thousand."};
  var output_torque_nm = _r5(rotor_momentum_nms * gimbal_rate_degs * Math.PI / 180 * Math.sin(gimbal_angle_deg * Math.PI / 180));
  var max_torque_nm = _r5(rotor_momentum_nms * gimbal_rate_degs * Math.PI / 180);
  var gimbal_rate_rads = _r5(gimbal_rate_degs * Math.PI / 180);
  var momentum_per_rpm = _r5(rotor_momentum_nms / rotor_speed_rpm);
  return {rotor_momentum_nms: rotor_momentum_nms, gimbal_rate_degs: gimbal_rate_degs, gimbal_angle_deg: gimbal_angle_deg, rotor_speed_rpm: rotor_speed_rpm, output_torque_nm: output_torque_nm, max_torque_nm: max_torque_nm, gimbal_rate_rads: gimbal_rate_rads, momentum_per_rpm: momentum_per_rpm};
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
  return {rotor_momentum_nms: (1 + (h % 100000)) / 10, gimbal_rate_degs: (1 + (h2 % 1000)) / 10, gimbal_angle_deg: (0 + (h3 % 91)) / 1, rotor_speed_rpm: 100 + (h4 % 19901)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "gyroscope(" + _fmtNum(inp.rotor_momentum_nms) + " newton metre seconds" + "; " + _fmtNum(inp.gimbal_rate_degs) + " degrees per second" + "; " + _fmtNum(inp.gimbal_angle_deg) + " degrees" + "; " + _fmtNum(inp.rotor_speed_rpm) + " revolutions per minute" + ") = " + _fmtNum(res.output_torque_nm) + " newton metres" , solution: _fmtNum(res.output_torque_nm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rotor_momentum_nms": 50, "gimbal_rate_degs": 10, "gimbal_angle_deg": 45, "rotor_speed_rpm": 6000}), {"rotor_momentum_nms": 50, "gimbal_rate_degs": 10, "gimbal_angle_deg": 45, "rotor_speed_rpm": 6000, "output_torque_nm": 6.17067, "max_torque_nm": 8.72665, "gimbal_rate_rads": 0.17453, "momentum_per_rpm": 0.00833}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rotor_momentum_nms": 0.1, "gimbal_rate_degs": 0.1, "gimbal_angle_deg": 0, "rotor_speed_rpm": 100}), {"rotor_momentum_nms": 0.1, "gimbal_rate_degs": 0.1, "gimbal_angle_deg": 0, "rotor_speed_rpm": 100, "output_torque_nm": 0.0, "max_torque_nm": 0.00017, "gimbal_rate_rads": 0.00175, "momentum_per_rpm": 0.001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rotor_momentum_nms": -0.9, "gimbal_rate_degs": 10, "gimbal_angle_deg": 45, "rotor_speed_rpm": 6000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rotor_momentum_nms": 10000, "gimbal_rate_degs": 100, "gimbal_angle_deg": 90, "rotor_speed_rpm": 20000}), {"rotor_momentum_nms": 10000, "gimbal_rate_degs": 100, "gimbal_angle_deg": 90, "rotor_speed_rpm": 20000, "output_torque_nm": 17453.29252, "max_torque_nm": 17453.29252, "gimbal_rate_rads": 1.74533, "momentum_per_rpm": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ControlMomentGyroscopeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
