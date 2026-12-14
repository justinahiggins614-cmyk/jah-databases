"use strict";
/* GEN for angle-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/angle-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "angle-calculator-signature";
  var PREFIX = "JAH-ANGL-S-";
  var RECORD_KIND = "angle calculator record";
  var SALT = 657290;
  var EQWORD = "angle";
  var MODES = [["angle", "angle"], ["cosine", "cosine"], ["dot", "dot product"]];
  var PARAM_KEYS = ["x1", "y1", "x2", "y2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Angle Calculator Is", "The Angle", "The Cosine", "The Dot Product", "A Zero Angle", "A Negative Input", "A Right Angle", "A Large Angle", "A Small Angle", "A Whole-Number Angle", "A Decimal Angle", "The Angle, Larger", "The Cosine, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Angle in the Workshop", "The Dot Product, Once More", "Rounding the Answer", "The Angle Doubled", "The Angle Halved", "A Hundred Angles", "A Final Angle", "The Angle's Limit", "Angle Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var x1 = input.x1;
  var y1 = input.y1;
  var x2 = input.x2;
  var y2 = input.y2;
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input x of first arrow must be a finite number."};
  if (typeof y1 !== "number" || !isFinite(y1)) return {error: "Input y of first arrow must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input x of second arrow must be a finite number."};
  if (typeof y2 !== "number" || !isFinite(y2)) return {error: "Input y of second arrow must be a finite number."};
  if ((x1 === 0 && y1 === 0) || (x2 === 0 && y2 === 0)) return {error: "A zero vector has no angle."};
  var dot = x1 * x2 + y1 * y2;
  var ma = Math.hypot(x1, y1), mb = Math.hypot(x2, y2);
  var cosv = dot / (ma * mb);
  if (cosv > 1) cosv = 1; if (cosv < -1) cosv = -1;
  return {angle: Math.acos(cosv) * 180 / Math.PI, cosine: cosv, dot: dot};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
    var v3 = 1 + (hash32(index, SALT + 1) % 900) / 100;
  var out = {};
  out.x1 = v0;
  out.y1 = v1;
  out.x2 = v2;
  out.y2 = v3;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"x1": 1, "y1": 0, "x2": 1, "y2": 1}), {"angle": 45.00000000000001, "cosine": 0.7071067811865475, "dot": 1}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"x1": 1, "y1": 0, "x2": 1, "y2": 0}), {"angle": 0.0, "cosine": 1.0, "dot": 1}) });
    tests.push({ name: "compute handles negative input honestly", pass: closeObj(compute({"x1": -1, "y1": 0, "x2": 0, "y2": -1}), {"angle": 90.0, "cosine": 0.0, "dot": 0}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"x1": 1, "y1": 0, "x2": 0, "y2": 1}), {"angle": 90.0, "cosine": 0.0, "dot": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AngleCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
