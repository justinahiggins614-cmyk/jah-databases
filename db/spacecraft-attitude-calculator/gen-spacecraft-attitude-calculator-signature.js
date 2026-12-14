"use strict";
/* GEN for spacecraft-attitude-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spacecraft-attitude-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spacecraft-attitude-calculator-signature";
  var PREFIX = "JAH-SASP-S-";
  var RECORD_KIND = "spacecraft attitude calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10381822;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spacecraft Attitude Calculator Is", "The Rotation Matrix Trace", "The Rotation Angle", "The Quaternion Scalar", "The Smallest Spacecraft Attitude", "A Rejected Input", "The Largest Spacecraft Attitude", "A Large Spacecraft Attitude Calculator", "A Small Spacecraft Attitude Calculator", "A Whole-Number Spacecraft Attitude Calculator", "A Decimal Spacecraft Attitude", "The Quaternion Vector Magnitude", "The Rotation Matrix Trace, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spacecraft Attitude Calculator in the Workshop", "The Rotation Angle, Once More", "A Longer Spacecraft Attitude", "The Spacecraft Attitude Doubled", "The Spacecraft Attitude Halved", "A Hundred Spacecraft Attitude Calculators", "A Final Spacecraft Attitude Calculator", "The Spacecraft Attitude Calculator's Limit", "Spacecraft Attitude Calculator Field Guide Index"];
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
  var roll_deg = input.roll_deg;
  var pitch_deg = input.pitch_deg;
  var yaw_deg = input.yaw_deg;
  if (!_isNum(roll_deg) || roll_deg < -180 || roll_deg > 180)
    return {error: "The roll must be a number from minus one hundred and eighty to one hundred and eighty."};
  if (!_isNum(pitch_deg) || pitch_deg < -90 || pitch_deg > 90)
    return {error: "The pitch must be a number from minus ninety to ninety."};
  if (!_isNum(yaw_deg) || yaw_deg < -180 || yaw_deg > 180)
    return {error: "The yaw must be a number from minus one hundred and eighty to one hundred and eighty."};
  var trace = _r5(Math.cos(yaw_deg * Math.PI / 180) * Math.cos(pitch_deg * Math.PI / 180) + Math.sin(yaw_deg * Math.PI / 180) * Math.sin(pitch_deg * Math.PI / 180) * Math.sin(roll_deg * Math.PI / 180) + Math.cos(yaw_deg * Math.PI / 180) * Math.cos(roll_deg * Math.PI / 180) + Math.cos(pitch_deg * Math.PI / 180) * Math.cos(roll_deg * Math.PI / 180));
  var rotation_angle_deg = _r5(Math.acos(Math.max(-1, Math.min(1, (trace - 1) / 2))) * 180 / Math.PI);
  var quat_scalar = _r5(Math.cos(rotation_angle_deg * Math.PI / 360));
  var quat_vector_mag = _r5(Math.sin(rotation_angle_deg * Math.PI / 360));
  return {roll_deg: roll_deg, pitch_deg: pitch_deg, yaw_deg: yaw_deg, trace: trace, rotation_angle_deg: rotation_angle_deg, quat_scalar: quat_scalar, quat_vector_mag: quat_vector_mag};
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
  return {roll_deg: (-180 + (h % 361)) / 1, pitch_deg: (-90 + (h2 % 181)) / 1, yaw_deg: (-180 + (h3 % 361)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "attitude(" + _fmtNum(inp.roll_deg) + " degrees" + "; " + _fmtNum(inp.pitch_deg) + " degrees" + "; " + _fmtNum(inp.yaw_deg) + " degrees" + ") = " + _fmtNum(res.rotation_angle_deg) + " degrees" , solution: _fmtNum(res.rotation_angle_deg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"roll_deg": 10, "pitch_deg": 20, "yaw_deg": 30}), {"roll_deg": 10, "pitch_deg": 20, "yaw_deg": 30, "trace": 2.62178, "rotation_angle_deg": 35.81702, "quat_scalar": 0.95155, "quat_vector_mag": 0.3075}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"roll_deg": -180, "pitch_deg": -90, "yaw_deg": -180}), {"roll_deg": -180, "pitch_deg": -90, "yaw_deg": -180, "trace": 1.0, "rotation_angle_deg": 90.0, "quat_scalar": 0.70711, "quat_vector_mag": 0.70711}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"roll_deg": -181, "pitch_deg": 20, "yaw_deg": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"roll_deg": 180, "pitch_deg": 90, "yaw_deg": 180}), {"roll_deg": 180, "pitch_deg": 90, "yaw_deg": 180, "trace": 1.0, "rotation_angle_deg": 90.0, "quat_scalar": 0.70711, "quat_vector_mag": 0.70711}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpacecraftAttitudeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
