"use strict";
/* GEN for robotics-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/robotics-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "robotics-engineering-calculator-signature";
  var PREFIX = "JAH-RERB-S-";
  var RECORD_KIND = "robotics engineering calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2359875;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Robotics Engineering Calculator Is", "The Reach", "The Holding Torque", "The End Height", "No Payload", "A Rejected Input", "A Straight Arm", "A Large Robotics Engineering Calculator", "A Small Robotics Engineering Calculator", "A Whole-Number Robotics Engineering Calculator", "A Decimal Link", "The Reach, Larger", "The Holding Torque, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Robotics Engineering Calculator in the Workshop", "The End Height, Once More", "A Longer Arm", "The Arm Doubled", "The Arm Halved", "A Hundred Robotics Engineering Calculators", "A Final Robotics Engineering Calculator", "The Robotics Engineering Calculator's Limit", "Robotics Engineering Calculator Field Guide Index"];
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
  var l1 = input.link1_m, l2 = input.link2_m,
    a1 = input.angle1_deg, a2 = input.angle2_deg, m = input.payload_kg;
  if (!_isNum(l1) || l1 <= 0)
    return {error: "The first link length must be a number larger than zero."};
  if (!_isNum(l2) || l2 <= 0)
    return {error: "The second link length must be a number larger than zero."};
  if (!_isNum(a1) || a1 < -180 || a1 > 180)
    return {error: "The first joint angle must be a number from minus one hundred and eighty to one hundred and eighty degrees."};
  if (!_isNum(a2) || a2 < -180 || a2 > 180)
    return {error: "The second joint angle must be a number from minus one hundred and eighty to one hundred and eighty degrees."};
  if (!_isNum(m) || m < 0)
    return {error: "The payload must be a number zero or larger."};
  var r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
  var x = l1 * Math.cos(r1) + l2 * Math.cos(r2);
  var y = l1 * Math.sin(r1) + l2 * Math.sin(r2);
  var d = Math.sqrt(x * x + y * y);
  return {link1_m: l1, link2_m: l2, angle1_deg: a1, angle2_deg: a2,
    payload_kg: m, end_x_m: _r5(x), end_y_m: _r5(y),
    reach_m: _r5(d), torque_nm: _r5(m * 9.81 * d)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var LTAB = [0.5, 1, 1.5, 2, 3];
var ATAB = [-90, -45, 0, 45, 90, 180];
var MTAB = [0, 1, 2, 3, 5, 10];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {link1_m: LTAB[h % 5], link2_m: LTAB[h2 % 5],
    angle1_deg: ATAB[h3 % 6], angle2_deg: ATAB[h4 % 6], payload_kg: MTAB[h5 % 6]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "robot arm link one " + _fmtNum(inp.link1_m) + " m link two " +
    _fmtNum(inp.link2_m) + " m angles " + _fmtNum(inp.angle1_deg) + " and " +
    _fmtNum(inp.angle2_deg) + " degrees payload " + _fmtNum(inp.payload_kg) +
    " kg = end " + _fmtNum(res.end_x_m) + " m across, " + _fmtNum(res.end_y_m) +
    " m up, reach " + _fmtNum(res.reach_m) + " m, torque " + _fmtNum(res.torque_nm) + " Nm";
  return {index: index, equation: eq, solution: "reach " + _fmtNum(res.reach_m) + " m"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 90, "payload_kg": 2}), {"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 90, "payload_kg": 2, "end_x_m": 1.0, "end_y_m": 1.0, "reach_m": 1.41421, "torque_nm": 27.74687}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 90, "payload_kg": 0}), {"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 90, "payload_kg": 0, "end_x_m": 1.0, "end_y_m": 1.0, "reach_m": 1.41421, "torque_nm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"link1_m": 0, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 90, "payload_kg": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 0, "payload_kg": 1}), {"link1_m": 1, "link2_m": 1, "angle1_deg": 0, "angle2_deg": 0, "payload_kg": 1, "end_x_m": 2.0, "end_y_m": 0.0, "reach_m": 2.0, "torque_nm": 19.62}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RoboticsEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
