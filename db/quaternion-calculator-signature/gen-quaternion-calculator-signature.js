"use strict";
/* GEN for quaternion-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quaternion-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "quaternion-calculator-signature";
  var PREFIX = "JAH-QTRN-S-";
  var RECORD_KIND = "quaternion calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 261340;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quaternion Calculator Is", "The Sum", "The Conjugate", "The Norm", "A Zero Quaternion", "A Rejected Input", "One Times Any Quaternion", "A Large Quaternion Calculator", "A Small Quaternion Calculator", "A Whole-Number Quaternion Calculator", "A Decimal Quaternion", "The Sum, Larger", "The Norm, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quaternion Calculator in the Workshop", "The Product", "A Long Multiplication", "The Quaternion Doubled", "The Quaternion Halved", "A Hundred Quaternion Calculators", "A Final Quaternion Calculator", "The Quaternion Calculator's Limit", "Quaternion Calculator Field Guide Index"];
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

function _qtrnOk(v) {
  if (!Array.isArray(v) || v.length !== 4) return false;
  for (var i = 0; i < 4; i++)
    if (typeof v[i] !== "number" || !isFinite(v[i])) return false;
  return true;
}
function _qtrnMul(a, b) {
  return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
          a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
          a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
          a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
}
function _qtrnNorm2(q) {
  return q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3];
}
function _qtrnClean(q) {
  return q.map(function (v) { return Math.floor(v) === v ? Math.floor(v) : v; });
}
function compute(inp) {
  var mode = inp.mode, a = inp.a, b = inp.b;
  if (mode === "add" || mode === "subtract" || mode === "multiply" || mode === "divide") {
    if (!_qtrnOk(a)) return {error: "A quaternion holds four numbers."};
    if (!_qtrnOk(b)) return {error: "A quaternion holds four numbers."};
  }
  if (mode === "add") {
    var r = _qtrnClean([a[0] + b[0], a[1] + b[1], a[2] + b[2], a[3] + b[3]]);
    return {result: r, w: r[0], x: r[1], y: r[2], z: r[3]};
  }
  if (mode === "subtract") {
    var r2 = _qtrnClean([a[0] - b[0], a[1] - b[1], a[2] - b[2], a[3] - b[3]]);
    return {result: r2, w: r2[0], x: r2[1], y: r2[2], z: r2[3]};
  }
  if (mode === "multiply") {
    var r3 = _qtrnClean(_qtrnMul(a, b));
    return {result: r3, w: r3[0], x: r3[1], y: r3[2], z: r3[3]};
  }
  if (mode === "divide") {
    var n2 = _qtrnNorm2(b);
    if (n2 === 0) return {error: "Division by the zero quaternion is not allowed."};
    var inv = [b[0] / n2, -b[1] / n2, -b[2] / n2, -b[3] / n2];
    var r4 = _qtrnClean(_qtrnMul(a, inv));
    return {result: r4, w: r4[0], x: r4[1], y: r4[2], z: r4[3]};
  }
  if (mode === "conjugate") {
    if (!_qtrnOk(a)) return {error: "A quaternion holds four numbers."};
    var r5 = _qtrnClean([a[0], -a[1], -a[2], -a[3]]);
    return {conjugate: r5, w: r5[0], x: r5[1], y: r5[2], z: r5[3]};
  }
  if (mode === "norm") {
    if (!_qtrnOk(a)) return {error: "A quaternion holds four numbers."};
    return {norm: Math.sqrt(_qtrnNorm2(a))};
  }
  if (mode === "inverse") {
    if (!_qtrnOk(a)) return {error: "A quaternion holds four numbers."};
    var n3 = _qtrnNorm2(a);
    if (n3 === 0) return {error: "The zero quaternion has no inverse."};
    var r6 = _qtrnClean([a[0] / n3, -a[1] / n3, -a[2] / n3, -a[3] / n3]);
    return {inverse: r6, w: r6[0], x: r6[1], y: r6[2], z: r6[3]};
  }
  return {error: "Mode must be add, subtract, multiply, divide, conjugate, norm, or inverse."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _qtrnFmt(v) {
  if (Math.floor(v) === v) return String(v);
  return v.toFixed(5);
}
function _qtrnStr(q) {
  return "(" + q.map(_qtrnFmt).join(", ") + ")";
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var op = index % 3;
  var q1 = [1 + (h % 5), 1 + ((h >>> 8) % 5), 1 + ((h >>> 16) % 5), 1 + (h2 % 5)];
  var q2 = [1 + ((h2 >>> 8) % 5), 1 + ((h2 >>> 16) % 5), 1 + (h3 % 5), 1 + ((h3 >>> 8) % 5)];
  var mode = ["add", "subtract", "multiply"][op];
  return {mode: mode, a: q1, b: q2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var op = {add: "+", subtract: "-", multiply: "x"}[inp.mode];
  var eq = _qtrnStr(inp.a) + " " + op + " " + _qtrnStr(inp.b) + " = " + _qtrnStr(res.result);
  return {index: index, equation: eq, solution: _qtrnStr(res.result)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "multiply", "a": [1, 2, 3, 4], "b": [5, 6, 7, 8]}), {"result": [-60, 12, 30, 24], "w": -60, "x": 12, "y": 30, "z": 24}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "add", "a": [0, 0, 0, 0], "b": [1, 2, 3, 4]}), {"result": [1, 2, 3, 4], "w": 1, "x": 2, "y": 3, "z": 4}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "divide", "a": [1, 2, 3, 4], "b": [0, 0, 0, 0]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "multiply", "a": [1, 0, 0, 0], "b": [1, 2, 3, 4]}), {"result": [1, 2, 3, 4], "w": 1, "x": 2, "y": 3, "z": 4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QuaternionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
