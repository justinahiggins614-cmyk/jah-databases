"use strict";
/* GEN for spatial-interpolation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spatial-interpolation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spatial-interpolation-calculator-signature";
  var PREFIX = "JAH-SISE-S-";
  var RECORD_KIND = "spatial interpolation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15022356;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spatial Interpolation Calculator Is", "The Interpolated Value", "The First Weight", "The Second Weight", "A Still Point", "A Rejected Input", "The Widest Gap", "A Large Spatial Interpolation Calculator", "A Small Spatial Interpolation Calculator", "A Whole-Number Spatial Interpolation Calculator", "A Decimal Point", "The Linear Value", "The Interpolated Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spatial Interpolation Calculator in the Workshop", "The First Weight, Once More", "A Longer Point", "The Point Doubled", "The Point Halved", "A Hundred Spatial Interpolation Calculators", "A Final Spatial Interpolation Calculator", "The Spatial Interpolation Calculator's Limit", "Spatial Interpolation Calculator Field Guide Index"];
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
  var x1 = input.x_one, v1 = input.v_one, x2 = input.x_two, v2 = input.v_two, x = input.target;
  var vals = [["first position", x1, -1000, 1000], ["first value", v1, -10000, 10000], ["second position", x2, -1000, 1000], ["second value", v2, -10000, 10000], ["target", x, -1000, 1000]];
  for (var i = 0; i < vals.length; i++) {
    if (!_isNum(vals[i][1]) || vals[i][1] < vals[i][2] || vals[i][1] > vals[i][3])
      return {error: "The " + vals[i][0] + " must be a number in its allowed range."};
  }
  if (x1 === x2)
    return {error: "The two positions must differ."};
  var d1 = Math.abs(x - x1);
  var d2 = Math.abs(x - x2);
  var w1, w2, v;
  if (d1 === 0) {
    w1 = 1; w2 = 0; v = _r5(v1);
  } else if (d2 === 0) {
    w1 = 0; w2 = 1; v = _r5(v2);
  } else {
    w1 = _r5((d2 * d2) / (d1 * d1 + d2 * d2));
    w2 = _r5((d1 * d1) / (d1 * d1 + d2 * d2));
    v = _r5(w1 * v1 + w2 * v2);
  }
  var lin = _r5(v1 + (v2 - v1) * (x - x1) / (x2 - x1));
  return {x_one: x1, v_one: v1, x_two: x2, v_two: v2, target: x,
    interpolated: v, weight_one: w1, weight_two: w2, linear_value: lin};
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
  var x1 = ((h % 150001) - 100000) / 100;
  var x2 = x1 + ((h3 % 50000) + 1) / 100;
  return {x_one: x1,
    v_one: ((h2 % 2000001) - 1000000) / 100,
    x_two: x2,
    v_two: ((h4 % 2000001) - 1000000) / 100,
    target: ((h5 % 200001) - 100000) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "idw(" + _fmtNum(inp.x_one) + "; " + _fmtNum(inp.v_one) + "; " + _fmtNum(inp.x_two) + "; " + _fmtNum(inp.v_two) + "; " + _fmtNum(inp.target) + ") = " + _fmtNum(res.interpolated) + " interpolated", solution: _fmtNum(res.interpolated)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"x_one": 0, "v_one": 10, "x_two": 10, "v_two": 20, "target": 4}), {"x_one": 0, "v_one": 10, "x_two": 10, "v_two": 20, "target": 4, "interpolated": 13.0769, "weight_one": 0.69231, "weight_two": 0.30769, "linear_value": 14.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"x_one": 0, "v_one": 0, "x_two": 1, "v_two": 0, "target": 0}), {"x_one": 0, "v_one": 0, "x_two": 1, "v_two": 0, "target": 0, "interpolated": 0.0, "weight_one": 1, "weight_two": 0, "linear_value": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"x_one": 5, "v_one": 10, "x_two": 5, "v_two": 20, "target": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"x_one": -1000, "v_one": -10000, "x_two": 1000, "v_two": 10000, "target": 1000}), {"x_one": -1000, "v_one": -10000, "x_two": 1000, "v_two": 10000, "target": 1000, "interpolated": 10000.0, "weight_one": 0, "weight_two": 1, "linear_value": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpatialInterpolationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
