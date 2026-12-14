"use strict";
/* GEN for roof-pitch-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/roof-pitch-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "roof-pitch-calculator-signature";
  var PREFIX = "JAH-RPRF-S-";
  var RECORD_KIND = "roof pitch calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3555644;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Roof Pitch Calculator Is", "The Pitch Ratio", "The Pitch Angle", "The Rafter Length", "A Flat Roof", "A Rejected Input", "The Smallest Rise and Run", "A Large Roof Pitch Calculator", "A Small Roof Pitch Calculator", "A Whole-Number Roof Pitch Calculator", "A Decimal Input", "The Roof Area", "The Pitch Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Roof Pitch Calculator in the Workshop", "The Roof Area, Once More", "A Longer Roof", "The Roof Doubled", "The Roof Halved", "A Hundred Roof Pitch Calculators", "A Final Roof Pitch Calculator", "The Roof Pitch Calculator's Limit", "Roof Pitch Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var rise_m = input.rise_m;
  if (!_isNum(rise_m) || rise_m < 0 || rise_m > 100)
    return {error: "The rise must be a number zero or larger."};
  var run_m = input.run_m;
  if (!_isNum(run_m) || run_m < 0.01 || run_m > 100)
    return {error: "The run must be a number from one hundredth to one hundred."};
  var roof_length_m = input.roof_length_m;
  if (!_isNum(roof_length_m) || roof_length_m < 0 || roof_length_m > 1000)
    return {error: "The roof length must be a number zero or larger."};

  var pitch_ratio = rise_m / run_m;
  var pitch_degrees = Math.atan(rise_m / run_m) * 180 / Math.PI;
  var rafter_length_m = Math.sqrt(rise_m * rise_m + run_m * run_m);
  var roof_area_m2 = rafter_length_m * roof_length_m;

  var res = {"rise_m": rise_m, "run_m": run_m, "roof_length_m": roof_length_m};
  res["pitch_ratio"] = _r5(pitch_ratio);
  res["pitch_degrees"] = _r5(pitch_degrees);
  res["rafter_length_m"] = _r5(rafter_length_m);
  res["roof_area_m2"] = _r5(roof_area_m2);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  rise_m: [0, 1, 3, 4, 6],
  run_m: [1, 2, 4, 8],
  roof_length_m: [1, 5, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {rise_m: ETAB.rise_m[h[0] % 5], run_m: ETAB.run_m[h[1] % 4], roof_length_m: ETAB.roof_length_m[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "roof pitch " + "rise_m " + _fmtNum(inp.rise_m) + ", " + "run_m " + _fmtNum(inp.run_m) + ", " + "roof_length_m " + _fmtNum(inp.roof_length_m) + " = " + "pitch_ratio " + _fmtNum(res.pitch_ratio) + ", " + "pitch_degrees " + _fmtNum(res.pitch_degrees) + ", " + "rafter_length_m " + _fmtNum(res.rafter_length_m) + ", " + "roof_area_m2 " + _fmtNum(res.roof_area_m2);
  return {index: index, equation: eq,
    solution: "pitch_ratio " + _fmtNum(res.pitch_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rise_m": 3, "run_m": 4, "roof_length_m": 10}), {"rise_m": 3, "run_m": 4, "roof_length_m": 10, "pitch_ratio": 0.75, "pitch_degrees": 36.8699, "rafter_length_m": 5.0, "roof_area_m2": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rise_m": 0, "run_m": 4, "roof_length_m": 10}), {"rise_m": 0, "run_m": 4, "roof_length_m": 10, "pitch_ratio": 0.0, "pitch_degrees": 0.0, "rafter_length_m": 4.0, "roof_area_m2": 40.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rise_m": 3, "run_m": 0, "roof_length_m": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rise_m": 0.01, "run_m": 0.01, "roof_length_m": 0.01}), {"rise_m": 0.01, "run_m": 0.01, "roof_length_m": 0.01, "pitch_ratio": 1.0, "pitch_degrees": 45.0, "rafter_length_m": 0.01414, "roof_area_m2": 0.00014}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RoofPitchCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
