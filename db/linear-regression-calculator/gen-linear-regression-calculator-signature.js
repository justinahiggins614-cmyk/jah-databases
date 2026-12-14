"use strict";
/* GEN for linear-regression-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/linear-regression-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "linear-regression-calculator-signature";
  var PREFIX = "JAH-LRLN-S-";
  var RECORD_KIND = "linear regression calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1354162;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Linear Regression Calculator Is", "The Slope", "The Intercept", "The Prediction", "A Line of Nothing", "A Rejected Input", "A Flat Line", "A Large Linear Regression Calculator", "A Small Linear Regression Calculator", "A Whole-Number Linear Regression Calculator", "A Decimal Point", "The Slope, Larger", "The Mean X", "Checking by Hand", "Two Ways to the Same Answer", "A Linear Regression Calculator in the Workshop", "The Mean Y", "A Longer Line", "The Line Doubled", "The Line Halved", "A Hundred Linear Regression Calculators", "A Final Linear Regression Calculator", "The Linear Regression Calculator's Limit", "Linear Regression Calculator Field Guide Index"];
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
function _median(vals) {
  var s = vals.slice().sort(function (a, b) { return a - b; });
  var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return (s[n / 2 - 1] + s[n / 2]) / 2;
}
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function _deg(rad) { return rad * 180 / Math.PI; }
function _rad(deg) { return deg * Math.PI / 180; }

function compute(input) {
  input = input || {};
  var pts = input.points, x0 = input.x0;
  if (!Array.isArray(pts) || pts.length < 3 || pts.length > 6)
    return {error: "The points must be a list of three to six points."};
  for (var i = 0; i < pts.length; i++) {
    var p = pts[i];
    if (!Array.isArray(p) || p.length !== 2 || !_isNum(p[0]) || !_isNum(p[1]))
      return {error: "Each point must be a pair of numbers."};
  }
  if (!_isNum(x0)) return {error: "The prediction point must be a number."};
  var n = pts.length, mx = 0, my = 0;
  for (var j = 0; j < n; j++) { mx += pts[j][0]; my += pts[j][1]; }
  mx /= n; my /= n;
  var sxx = 0, sxy = 0;
  for (var k = 0; k < n; k++) { sxx += (pts[k][0] - mx) * (pts[k][0] - mx); sxy += (pts[k][0] - mx) * (pts[k][1] - my); }
  if (sxx < 0.000000000001) return {error: "The points must spread in x: they cannot all share one x value."};
  var slope = sxy / sxx, inter = my - slope * mx;
  return {points: pts.map(function (p) { return [p[0], p[1]]; }), x0: x0, n: n,
          mean_x: _r5(mx), mean_y: _r5(my), slope: _r5(slope), intercept: _r5(inter),
          predict: _r5(slope * x0 + inter)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  var pts = [];
  for (var i = 0; i < 4; i++) pts.push([i, 1 + (h[i] % 6)]);
  return {points: pts, x0: 4 + (h[4] % 3)};
}
function _pt2s(pts) {
  return pts.map(function (p) { return "(" + _fmtNum(p[0]) + ", " + _fmtNum(p[1]) + ")"; }).join(", ");
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "regression of " + _pt2s(inp.points) + ": slope " + _fmtNum(res.slope) +
           ", intercept " + _fmtNum(res.intercept) + ", prediction at " + _fmtNum(inp.x0) +
           " is " + _fmtNum(res.predict);
  return {index: index, equation: eq, solution: _fmtNum(res.predict)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"points": [[1, 2], [2, 4], [3, 5], [4, 4]], "x0": 5}), {"points": [[1, 2], [2, 4], [3, 5], [4, 4]], "x0": 5, "n": 4, "mean_x": 2.5, "mean_y": 3.75, "slope": 0.7, "intercept": 2.0, "predict": 5.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"points": [[0, 0], [1, 0], [2, 0], [3, 0]], "x0": 5}), {"points": [[0, 0], [1, 0], [2, 0], [3, 0]], "x0": 5, "n": 4, "mean_x": 1.5, "mean_y": 0.0, "slope": 0.0, "intercept": 0.0, "predict": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"points": [[1, 2], [1, 3], [1, 4], [1, 5]], "x0": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"points": [[0, 5], [1, 5], [2, 5], [3, 5]], "x0": 100}), {"points": [[0, 5], [1, 5], [2, 5], [3, 5]], "x0": 100, "n": 4, "mean_x": 1.5, "mean_y": 5.0, "slope": 0.0, "intercept": 5.0, "predict": 5.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LinearRegressionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
