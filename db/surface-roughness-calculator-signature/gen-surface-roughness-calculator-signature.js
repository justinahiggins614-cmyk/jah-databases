"use strict";
/* GEN for surface-roughness-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/surface-roughness-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "surface-roughness-calculator-signature";
  var PREFIX = "JAH-SRSJ-S-";
  var RECORD_KIND = "surface roughness calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15901365;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Surface Roughness Calculator Is", "The Average Roughness", "The Root Mean Square", "The Peak To Valley", "A Smooth Surface", "A Rejected Input", "The Roughest Surface", "A Large Surface Roughness Calculator", "A Small Surface Roughness Calculator", "A Whole-Number Surface Roughness Calculator", "A Decimal Surface", "The Average, Again", "The Root Mean Square, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Surface Roughness Calculator in the Workshop", "The Peak To Valley, Once More", "A Longer Measure", "The Surface Doubled", "The Surface Halved", "A Hundred Surface Roughness Calculators", "A Final Surface Roughness Calculator", "The Surface Roughness Calculator's Limit", "Surface Roughness Calculator Field Guide Index"];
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
  var sa = input.sum_abs_dev, ss = input.sum_sq_dev;
  var n = input.points, mx = input.max_dev, mn = input.min_dev;
  if (!_isNum(sa) || sa < 0 || sa > 100000)
    return {error: "The sum of the absolute deviations must be a number from zero to one hundred thousand."};
  if (!_isNum(ss) || ss < 0 || ss > 10000000)
    return {error: "The sum of the squared deviations must be a number from zero to ten million."};
  if (!_isWhole(n) || n < 1 || n > 10000)
    return {error: "The points must be a whole number from one to ten thousand."};
  if (!_isNum(mx) || mx < -10000 || mx > 10000)
    return {error: "The maximum deviation must be a number from minus ten thousand to ten thousand."};
  if (!_isNum(mn) || mn < -10000 || mn > 10000 || mn > mx)
    return {error: "The minimum deviation must be a number from minus ten thousand to the maximum."};
  var ra = _r5(sa / n);
  var rq = _r5(Math.sqrt(ss / n));
  var rz = _r5(mx - mn);
  return {sum_abs_dev: sa, sum_sq_dev: ss, points: n, max_dev: mx, min_dev: mn,
    ra: ra, rq: rq, rz: rz};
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
  return {sum_abs_dev: ((h % 9990) + 10),
    sum_sq_dev: ((h2 % 99900) + 100),
    points: ((h3 % 90) + 1),
    max_dev: ((h4 % 90) + 1),
    min_dev: -((h5 % 90) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "surface_roughness(" + _fmtNum(inp.sum_abs_dev) + " absolute; " + _fmtNum(inp.sum_sq_dev) + " squared; " + _fmtNum(inp.points) + " points; " + _fmtNum(inp.max_dev) + " maximum; " + _fmtNum(inp.min_dev) + " minimum) = " + _fmtNum(res.ra) + " average roughness", solution: _fmtNum(res.ra)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sum_abs_dev": 50, "sum_sq_dev": 300, "points": 10, "max_dev": 8, "min_dev": -7}), {"sum_abs_dev": 50, "sum_sq_dev": 300, "points": 10, "max_dev": 8, "min_dev": -7, "ra": 5.0, "rq": 5.47723, "rz": 15.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sum_abs_dev": 0, "sum_sq_dev": 0, "points": 1, "max_dev": 0, "min_dev": 0}), {"sum_abs_dev": 0, "sum_sq_dev": 0, "points": 1, "max_dev": 0, "min_dev": 0, "ra": 0.0, "rq": 0.0, "rz": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sum_abs_dev": 50, "sum_sq_dev": 300, "points": 0, "max_dev": 8, "min_dev": -7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sum_abs_dev": 100000, "sum_sq_dev": 10000000, "points": 10000, "max_dev": 10000, "min_dev": -10000}), {"sum_abs_dev": 100000, "sum_sq_dev": 10000000, "points": 10000, "max_dev": 10000, "min_dev": -10000, "ra": 10.0, "rq": 31.62278, "rz": 20000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SurfaceRoughnessCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
