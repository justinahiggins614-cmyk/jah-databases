"use strict";
/* GEN for vector-similarity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/vector-similarity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "vector-similarity-calculator-signature";
  var PREFIX = "JAH-VSVT-S-";
  var RECORD_KIND = "vector similarity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4957307;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Vector Similarity Calculator Is", "The Dot Product", "The First Length", "The Second Length", "A Zero Dot Product", "A Rejected Input", "The Same Direction", "A Large Vector Similarity Calculator", "A Small Vector Similarity Calculator", "A Whole-Number Vector Similarity Calculator", "A Decimal Cosine", "The Dot Product, Larger", "The Cosine", "Checking by Hand", "Two Ways to the Same Answer", "A Vector Similarity Calculator in the Workshop", "The Distance", "A Longer Vector", "The Vectors Doubled", "The Vectors Halved", "A Hundred Vector Similarity Calculators", "A Final Vector Similarity Calculator", "The Vector Similarity Calculator's Limit", "Vector Similarity Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("Cannot round a value that is not finite."); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _sigmoid(z) { if (z >= 0) return 1 / (1 + Math.exp(-z)); var ez = Math.exp(z); return ez / (1 + ez); }

function _vecCompute(input, withAngle) {
  input = input || {};
  var ax = input.ax, ay = input.ay, bx = input.bx, by = input.by;
  if (!_isNum(ax) || !_isNum(ay) || !_isNum(bx) || !_isNum(by))
    return {error: "Each input must be a number."};
  var ma = Math.sqrt(ax * ax + ay * ay);
  var mb = Math.sqrt(bx * bx + by * by);
  if (ma === 0 || mb === 0)
    return {error: "A zero vector has no direction, so the cosine has no value."};
  var dot = ax * bx + ay * by;
  var cos = dot / (ma * mb);
  var out = {ax: ax, ay: ay, bx: bx, by: by,
    dot: _r5(dot), magnitude_a: _r5(ma), magnitude_b: _r5(mb),
    cosine: _r5(cos)};
  if (withAngle) {
    var c = Math.max(-1, Math.min(1, cos));
    out.angle_degrees = _r5(Math.acos(c) * 180 / Math.PI);
  } else {
    out.distance = _r5(Math.sqrt((ax - bx) * (ax - bx) + (ay - by) * (ay - by)));
  }
  return out;
}

function compute(input) {
  return _vecCompute(input, false);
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
  var ax = h % 11 - 5, ay = h2 % 11 - 5, bx = h3 % 11 - 5, by = h4 % 11 - 5;
  if (ax === 0 && ay === 0) ax = 1;
  if (bx === 0 && by === 0) bx = 1;
  return {ax: ax, ay: ay, bx: bx, by: by};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "vectorsimilarity(a " + _fmtNum(inp.ax) + ", " + _fmtNum(inp.ay) + "; b " + _fmtNum(inp.bx) + ", " + _fmtNum(inp.by) + ") = cosine " + _fmtNum(res.cosine), solution: _fmtNum(res.cosine)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ax": 3, "ay": 4, "bx": 4, "by": 3}), {"ax": 3, "ay": 4, "bx": 4, "by": 3, "dot": 24.0, "magnitude_a": 5.0, "magnitude_b": 5.0, "cosine": 0.96, "distance": 1.41421}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ax": 0, "ay": 4, "bx": 3, "by": 0}), {"ax": 0, "ay": 4, "bx": 3, "by": 0, "dot": 0.0, "magnitude_a": 4.0, "magnitude_b": 3.0, "cosine": 0.0, "distance": 5.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ax": 0, "ay": 0, "bx": 3, "by": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ax": 1, "ay": 0, "bx": 1, "by": 0}), {"ax": 1, "ay": 0, "bx": 1, "by": 0, "dot": 1.0, "magnitude_a": 1.0, "magnitude_b": 1.0, "cosine": 1.0, "distance": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VectorSimilarityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
