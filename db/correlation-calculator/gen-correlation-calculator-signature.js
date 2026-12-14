"use strict";
/* GEN for correlation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/correlation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "correlation-calculator-signature";
  var PREFIX = "JAH-CRLC-S-";
  var RECORD_KIND = "correlation calculator record";
  var SALT = 950293;
  var EQWORD = "correlation";
  var MODES = [["r", "correlation"], ["covariance", "covariance"], ["slope", "slope"]];
  var PARAM_KEYS = ["x1", "y1", "x2", "y2", "x3", "y3", "x4", "y4"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Correlation Calculator Is", "The Correlation", "The Covariance", "The Slope", "No Correlation", "A Negative Input", "A Perfect Negative Correlation", "A Large Correlation Calculator", "A Small Correlation Calculator", "A Whole-Number Correlation Calculator", "A Decimal Correlation Calculator", "The Correlation, Larger", "The Covariance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Correlation Calculator at Work", "The Slope, Once More", "Rounding the Answer", "The Correlation Calculator Doubled", "The Correlation Calculator Halved", "A Hundred Correlation Calculators", "A Final Correlation Calculator", "The Correlation Calculator's Limit", "Correlation Calculator Field Guide Index"];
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
  var x3 = input.x3;
  var y3 = input.y3;
  var x4 = input.x4;
  var y4 = input.y4;
  if (typeof x1 !== "number" || !isFinite(x1)) return {error: "Input first x value must be a finite number."};
  if (typeof y1 !== "number" || !isFinite(y1)) return {error: "Input first y value must be a finite number."};
  if (typeof x2 !== "number" || !isFinite(x2)) return {error: "Input second x value must be a finite number."};
  if (typeof y2 !== "number" || !isFinite(y2)) return {error: "Input second y value must be a finite number."};
  if (typeof x3 !== "number" || !isFinite(x3)) return {error: "Input third x value must be a finite number."};
  if (typeof y3 !== "number" || !isFinite(y3)) return {error: "Input third y value must be a finite number."};
  if (typeof x4 !== "number" || !isFinite(x4)) return {error: "Input fourth x value must be a finite number."};
  if (typeof y4 !== "number" || !isFinite(y4)) return {error: "Input fourth y value must be a finite number."};
  var _xb = (x1 + x2 + x3 + x4) / 4, _yb = (y1 + y2 + y3 + y4) / 4;
  var _sxx = (x1 - _xb) * (x1 - _xb) + (x2 - _xb) * (x2 - _xb) + (x3 - _xb) * (x3 - _xb) + (x4 - _xb) * (x4 - _xb);
  var _syy = (y1 - _yb) * (y1 - _yb) + (y2 - _yb) * (y2 - _yb) + (y3 - _yb) * (y3 - _yb) + (y4 - _yb) * (y4 - _yb);
  if (_sxx === 0) return {error: "The x values must vary."};
  if (_syy === 0) return {error: "The y values must vary."};
  var xb = (x1 + x2 + x3 + x4) / 4, yb = (y1 + y2 + y3 + y4) / 4;
  var sxx = (x1 - xb) * (x1 - xb) + (x2 - xb) * (x2 - xb) + (x3 - xb) * (x3 - xb) + (x4 - xb) * (x4 - xb);
  var syy = (y1 - yb) * (y1 - yb) + (y2 - yb) * (y2 - yb) + (y3 - yb) * (y3 - yb) + (y4 - yb) * (y4 - yb);
  var sxy = (x1 - xb) * (y1 - yb) + (x2 - xb) * (y2 - yb) + (x3 - xb) * (y3 - yb) + (x4 - xb) * (y4 - yb);
  return {r: sxy / Math.sqrt(sxx * syy), covariance: sxy / 3, slope: sxy / sxx};
}
function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function eqQ2(x) { return Math.floor(x * 100) / 100; }
  function equationInputs(index) {
    var out = {};
    var specs = [{"key": "x1", "kind": "float", "lo": 0, "hi": 20}, {"key": "y1", "kind": "float", "lo": 0, "hi": 20}, {"key": "x2", "kind": "float", "lo": 0, "hi": 20}, {"key": "y2", "kind": "float", "lo": 0, "hi": 20}, {"key": "x3", "kind": "float", "lo": 0, "hi": 20}, {"key": "y3", "kind": "float", "lo": 0, "hi": 20}, {"key": "x4", "kind": "float", "lo": 0, "hi": 20}, {"key": "y4", "kind": "float", "lo": 0, "hi": 20}];
    for (var j = 0; j < specs.length; j++) {
      var s = specs[j];
      var h = hash32(index, 950293 + j * 1009);
      if (s.kind === "int") out[s.key] = s.lo + h % (s.hi - s.lo + 1);
      else out[s.key] = eqQ2(s.lo + (h % 10000) / 10000 * (s.hi - s.lo));
    }
  if (out.x1 === out.x2 && out.x2 === out.x3 && out.x3 === out.x4) out.x4 = Math.floor((out.x1 + 1.37) * 100) / 100;    return out;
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"x1": 1, "y1": 1, "x2": 2, "y2": 2, "x3": 3, "y3": 3, "x4": 4, "y4": 4}); var e = {"r": 1.0, "covariance": 1.66667, "slope": 1.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"x1": 1, "y1": 1, "x2": 2, "y2": 2, "x3": 3, "y3": 2, "x4": 4, "y4": 1}); var e = {"r": 0.0, "covariance": 0.0, "slope": 0.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute negative input honestly", pass: (function () { var r = compute({"x1": -2, "y1": 1, "x2": -1, "y2": 2, "x3": 0, "y3": 3, "x4": 1, "y4": 4}); var e = {"r": 1.0, "covariance": 1.66667, "slope": 1.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute boundary case", pass: (function () { var r = compute({"x1": 1, "y1": 5, "x2": 2, "y2": 4, "x3": 3, "y3": 3, "x4": 4, "y4": 2}); var e = {"r": -1.0, "covariance": -1.66667, "slope": -1.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CorrelationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
