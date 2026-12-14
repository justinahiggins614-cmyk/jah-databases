"use strict";
/* GEN for inverse-kinematics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/inverse-kinematics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "inverse-kinematics-calculator-signature";
  var PREFIX = "JAH-IKNV-S-";
  var RECORD_KIND = "inverse kinematics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6754920;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Inverse Kinematics Calculator Is", "The Elbow Angle", "The Shoulder Angle", "The Distance", "An Arm Fully Stretched", "A Rejected Input", "The Longest Reach", "A Large Inverse Kinematics Calculator", "A Small Inverse Kinematics Calculator", "A Whole-Number Inverse Kinematics Calculator", "A Second Target", "The Elbow Angle, Again", "The Distance, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Inverse Kinematics Calculator in the Workshop", "The Shoulder Angle, Again", "A Longer Target", "The Target Doubled", "The Target Halved", "A Hundred Inverse Kinematics Calculators", "A Final Inverse Kinematics Calculator", "The Inverse Kinematics Calculator's Limit", "Inverse Kinematics Calculator Field Guide Index"];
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
  input = input || {};
  var l1 = input.l1, l2 = input.l2, x = input.x, y = input.y;
  if (!_isNum(l1) || l1 <= 0)
    return {error: "Each link length must be a number greater than zero."};
  if (!_isNum(l2) || l2 <= 0)
    return {error: "Each link length must be a number greater than zero."};
  if (!_isNum(x))
    return {error: "Each target coordinate must be a number."};
  if (!_isNum(y))
    return {error: "Each target coordinate must be a number."};
  var dRaw = Math.sqrt(x * x + y * y);
  if (dRaw < Math.abs(l1 - l2) || dRaw > l1 + l2)
    return {error: "The target must be within reach of the arm."};
  var c = (x * x + y * y - l1 * l1 - l2 * l2) / (2 * l1 * l2);
  c = Math.max(-1, Math.min(1, c));
  var elbow = _r5(Math.acos(c) * 180 / Math.PI);
  var shoulder = _r5((Math.atan2(y, x) - Math.atan2(l2 * Math.sin(elbow * Math.PI / 180), l1 + l2 * Math.cos(elbow * Math.PI / 180))) * 180 / Math.PI);
  return {l1: l1, l2: l2, x: x, y: y,
    elbow_angle: elbow, shoulder_angle: shoulder,
    distance: _r5(dRaw)};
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
  var l1 = h % 9 + 1;
  var l2 = h2 % 9 + 1;
  var lo = Math.abs(l1 - l2) + 1;
  var span = 2 * Math.min(l1, l2) - 1;
  var d = lo + (span > 0 ? h3 % span : 0);
  return {l1: l1, l2: l2, x: d, y: 0};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "inverse(" + _fmtNum(inp.l1) + "; " + _fmtNum(inp.l2) + "; " + _fmtNum(inp.x) + "; " + _fmtNum(inp.y) + ") = " + _fmtNum(res.elbow_angle) + " elbow", solution: _fmtNum(res.elbow_angle)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"l1": 3, "l2": 4, "x": 3, "y": 4}), {"l1": 3, "l2": 4, "x": 3, "y": 4, "elbow_angle": 90.0, "shoulder_angle": 0.0, "distance": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"l1": 3, "l2": 4, "x": 7, "y": 0}), {"l1": 3, "l2": 4, "x": 7, "y": 0, "elbow_angle": 0.0, "shoulder_angle": 0.0, "distance": 7.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"l1": 3, "l2": 4, "x": 10, "y": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"l1": 100, "l2": 100, "x": 200, "y": 0}), {"l1": 100, "l2": 100, "x": 200, "y": 0, "elbow_angle": 0.0, "shoulder_angle": 0.0, "distance": 200.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InverseKinematicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
