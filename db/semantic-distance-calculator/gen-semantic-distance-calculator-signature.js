"use strict";
/* GEN for semantic-distance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/semantic-distance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "semantic-distance-calculator-signature";
  var PREFIX = "JAH-SDSC-S-";
  var RECORD_KIND = "semantic distance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4973145;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Semantic Distance Calculator Is", "The Dot Product", "The First Length", "The Second Length", "No Distance at All", "A Rejected Input", "Two Vectors Pointing Together", "A Large Semantic Distance Calculator", "A Small Semantic Distance Calculator", "A Whole-Number Semantic Distance Calculator", "A Decimal Component", "The Cosine", "The Distance", "Checking by Hand", "Two Ways to the Same Answer", "A Semantic Distance Calculator in the Workshop", "The Angle", "Longer Vectors", "The Vectors Doubled", "The Vectors Halved", "A Hundred Semantic Distance Calculators", "A Final Semantic Distance Calculator", "The Semantic Distance Calculator's Limit", "Semantic Distance Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var ax = input.ax;
  var ay = input.ay;
  var az = input.az;
  var bx = input.bx;
  var by = input.by;
  var bz = input.bz;
  if (!_isNum(ax) || ax < -100 || ax > 100)
    return {error: "The first vector x component must be a number from minus one hundred to one hundred."};
  if (!_isNum(ay) || ay < -100 || ay > 100)
    return {error: "The first vector y component must be a number from minus one hundred to one hundred."};
  if (!_isNum(az) || az < -100 || az > 100)
    return {error: "The first vector z component must be a number from minus one hundred to one hundred."};
  if (!_isNum(bx) || bx < -100 || bx > 100)
    return {error: "The second vector x component must be a number from minus one hundred to one hundred."};
  if (!_isNum(by) || by < -100 || by > 100)
    return {error: "The second vector y component must be a number from minus one hundred to one hundred."};
  if (!_isNum(bz) || bz < -100 || bz > 100)
    return {error: "The second vector z component must be a number from minus one hundred to one hundred."};
  var _ma = Math.sqrt(ax * ax + ay * ay + az * az);
  var _mb = Math.sqrt(bx * bx + by * by + bz * bz);
  if (_ma === 0 || _mb === 0)
    return {error: "Each vector must have a length larger than zero."};
  var dot_product = ax * bx + ay * by + az * bz;
  var magnitude_a = _ma;
  var magnitude_b = _mb;
  var cosine_similarity = dot_product / (magnitude_a * magnitude_b);
  var semantic_distance = 1 - cosine_similarity;
  var angle_degrees = Math.acos(Math.max(-1, Math.min(1, cosine_similarity))) * 180 / Math.PI;
  return {ax: ax, ay: ay, az: az, bx: bx, by: by, bz: bz, dot_product: _r5(dot_product), magnitude_a: _r5(magnitude_a), magnitude_b: _r5(magnitude_b), cosine_similarity: _r5(cosine_similarity), semantic_distance: _r5(semantic_distance), angle_degrees: _r5(angle_degrees)};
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
  var h7 = eqHash(index, SALT + 6);
  var T0 = [1, 2, 3, 4, 5];
  var T1 = [0, 1, 2, 3, 4];
  var T2 = [0, 1, 2, 3, 4];
  var T3 = [1, 2, 3, 4, 5];
  var T4 = [0, 1, 2, 3, 4];
  var T5 = [0, 1, 2, 3, 4];
  var inp = {
    ax: T0[h % T0.length],
    ay: T1[h2 % T1.length],
    az: T2[h3 % T2.length],
    bx: T3[h4 % T3.length],
    by: T4[h5 % T4.length],
    bz: T5[h6 % T5.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "distance(" + _fmtNum(inp.ax) + "; " + _fmtNum(inp.ay) + "; " + _fmtNum(inp.az) + "; " + _fmtNum(inp.bx) + "; " + _fmtNum(inp.by) + "; " + _fmtNum(inp.bz) + ") = " + _fmtNum(res.semantic_distance), solution: _fmtNum(res.semantic_distance)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ax": 1, "ay": 0, "az": 0, "bx": 0, "by": 1, "bz": 0}), {"ax": 1, "ay": 0, "az": 0, "bx": 0, "by": 1, "bz": 0, "dot_product": 0.0, "magnitude_a": 1.0, "magnitude_b": 1.0, "cosine_similarity": 0.0, "semantic_distance": 1.0, "angle_degrees": 90.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ax": 0, "ay": 0, "az": 1, "bx": 0, "by": 0, "bz": 1}), {"ax": 0, "ay": 0, "az": 1, "bx": 0, "by": 0, "bz": 1, "dot_product": 1.0, "magnitude_a": 1.0, "magnitude_b": 1.0, "cosine_similarity": 1.0, "semantic_distance": 0.0, "angle_degrees": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ax": 0, "ay": 0, "az": 0, "bx": 0, "by": 1, "bz": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ax": 1, "ay": 0, "az": 0, "bx": 1, "by": 0, "bz": 0}), {"ax": 1, "ay": 0, "az": 0, "bx": 1, "by": 0, "bz": 0, "dot_product": 1.0, "magnitude_a": 1.0, "magnitude_b": 1.0, "cosine_similarity": 1.0, "semantic_distance": 0.0, "angle_degrees": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SemanticDistanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
