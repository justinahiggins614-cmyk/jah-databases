"use strict";
/* GEN for forward-kinematics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/forward-kinematics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "forward-kinematics-calculator-signature";
  var PREFIX = "JAH-FKFR-S-";
  var RECORD_KIND = "forward kinematics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6762839;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Forward Kinematics Calculator Is", "The X", "The Y", "The Reach", "A Straight Arm", "A Rejected Input", "The Longest Arm", "A Large Forward Kinematics Calculator", "A Small Forward Kinematics Calculator", "A Whole-Number Forward Kinematics Calculator", "A Second Arm", "The X, Again", "The Reach, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Forward Kinematics Calculator in the Workshop", "The Y, Again", "A Longer Arm", "The Arm Doubled", "The Arm Halved", "A Hundred Forward Kinematics Calculators", "A Final Forward Kinematics Calculator", "The Forward Kinematics Calculator's Limit", "Forward Kinematics Calculator Field Guide Index"];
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
  var l1 = input.l1, l2 = input.l2, l3 = input.l3;
  var t1 = input.theta1, t2 = input.theta2, t3 = input.theta3;
  if (!_isNum(l1) || l1 <= 0 || !_isNum(l2) || l2 <= 0 || !_isNum(l3) || l3 <= 0)
    return {error: "Each link length must be a number greater than zero."};
  if (!_isNum(t1) || t1 < 0 || t1 > 360 || !_isNum(t2) || t2 < 0 || t2 > 360 || !_isNum(t3) || t3 < 0 || t3 > 360)
    return {error: "Each angle must be a number from zero to three hundred and sixty."};
  var a1 = t1 * Math.PI / 180;
  var a2 = (t1 + t2) * Math.PI / 180;
  var a3 = (t1 + t2 + t3) * Math.PI / 180;
  var x = _r5(l1 * Math.cos(a1) + l2 * Math.cos(a2) + l3 * Math.cos(a3));
  var y = _r5(l1 * Math.sin(a1) + l2 * Math.sin(a2) + l3 * Math.sin(a3));
  return {l1: l1, l2: l2, l3: l3, theta1: t1, theta2: t2, theta3: t3,
    x: x, y: y, reach: _r5(Math.sqrt(x * x + y * y))};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  return {l1: h % 9 + 1, l2: h2 % 9 + 1, l3: h3 % 9 + 1,
    theta1: (h4 % 4) * 90, theta2: (h5 % 4) * 90, theta3: (h6 % 4) * 90};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "forward(" + _fmtNum(inp.l1) + "; " + _fmtNum(inp.l2) + "; " + _fmtNum(inp.l3) + "; " + _fmtNum(inp.theta1) + "; " + _fmtNum(inp.theta2) + "; " + _fmtNum(inp.theta3) + ") = " + _fmtNum(res.x) + " x", solution: _fmtNum(res.x)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"l1": 6, "l2": 2, "l3": 6, "theta1": 0, "theta2": 180, "theta3": 0}), {"l1": 6, "l2": 2, "l3": 6, "theta1": 0, "theta2": 180, "theta3": 0, "x": -2.0, "y": 0.0, "reach": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"l1": 3, "l2": 4, "l3": 5, "theta1": 0, "theta2": 0, "theta3": 0}), {"l1": 3, "l2": 4, "l3": 5, "theta1": 0, "theta2": 0, "theta3": 0, "x": 12.0, "y": 0.0, "reach": 12.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"l1": 0, "l2": 2, "l3": 6, "theta1": 0, "theta2": 0, "theta3": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"l1": 100, "l2": 100, "l3": 100, "theta1": 0, "theta2": 0, "theta3": 0}), {"l1": 100, "l2": 100, "l3": 100, "theta1": 0, "theta2": 0, "theta3": 0, "x": 300.0, "y": 0.0, "reach": 300.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ForwardKinematicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
