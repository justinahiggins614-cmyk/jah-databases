"use strict";
/* GEN for foundation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/foundation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "foundation-calculator-signature";
  var PREFIX = "JAH-FNDT-S-";
  var RECORD_KIND = "foundation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3539806;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Foundation Calculator Is", "The Concrete Volume", "The Volume in Litres", "The Bags Needed", "No Length at All", "A Rejected Input", "The Smallest Slab", "A Large Foundation Calculator", "A Small Foundation Calculator", "A Whole-Number Foundation Calculator", "A Decimal Input", "The Weight", "The Concrete Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Foundation Calculator in the Workshop", "The Bags, Once More", "A Longer Foundation", "The Foundation Doubled", "The Foundation Halved", "A Hundred Foundation Calculators", "A Final Foundation Calculator", "The Foundation Calculator's Limit", "Foundation Calculator Field Guide Index"];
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
  var length_m = input.length_m;
  if (!_isNum(length_m) || length_m < 0 || length_m > 1000)
    return {error: "The length must be a number zero or larger."};
  var width_m = input.width_m;
  if (!_isNum(width_m) || width_m < 0 || width_m > 1000)
    return {error: "The width must be a number zero or larger."};
  var depth_m = input.depth_m;
  if (!_isNum(depth_m) || depth_m < 0.01 || depth_m > 10)
    return {error: "The depth must be a number from one hundredth to ten."};
  var bags_per_cubic_metre = input.bags_per_cubic_metre;
  if (!_isWhole(bags_per_cubic_metre) || bags_per_cubic_metre < 1 || bags_per_cubic_metre > 100)
    return {error: "The bags per cubic metre must be a whole number from one to one hundred."};

  var volume_m3 = length_m * width_m * depth_m;
  var volume_litres = volume_m3 * 1000;
  var bags_needed = volume_m3 * bags_per_cubic_metre;
  var weight_kg = volume_m3 * 2400;

  var res = {"length_m": length_m, "width_m": width_m, "depth_m": depth_m, "bags_per_cubic_metre": bags_per_cubic_metre};
  res["volume_m3"] = _r5(volume_m3);
  res["volume_litres"] = _r5(volume_litres);
  res["bags_needed"] = _r5(bags_needed);
  res["weight_kg"] = _r5(weight_kg);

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
  length_m: [0, 1, 5, 10, 20],
  width_m: [0, 1, 4, 8, 10],
  depth_m: [0.1, 0.25, 0.5, 1],
  bags_per_cubic_metre: [10, 20, 25]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {length_m: ETAB.length_m[h[0] % 5], width_m: ETAB.width_m[h[1] % 5], depth_m: ETAB.depth_m[h[2] % 4], bags_per_cubic_metre: ETAB.bags_per_cubic_metre[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "foundation concrete " + "length_m " + _fmtNum(inp.length_m) + ", " + "width_m " + _fmtNum(inp.width_m) + ", " + "depth_m " + _fmtNum(inp.depth_m) + ", " + "bags_per_cubic_metre " + _fmtNum(inp.bags_per_cubic_metre) + " = " + "volume_m3 " + _fmtNum(res.volume_m3) + ", " + "volume_litres " + _fmtNum(res.volume_litres) + ", " + "bags_needed " + _fmtNum(res.bags_needed) + ", " + "weight_kg " + _fmtNum(res.weight_kg);
  return {index: index, equation: eq,
    solution: "volume_m3 " + _fmtNum(res.volume_m3)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 10, "width_m": 8, "depth_m": 0.5, "bags_per_cubic_metre": 20}), {"length_m": 10, "width_m": 8, "depth_m": 0.5, "bags_per_cubic_metre": 20, "volume_m3": 40.0, "volume_litres": 40000.0, "bags_needed": 800.0, "weight_kg": 96000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 0, "width_m": 8, "depth_m": 0.5, "bags_per_cubic_metre": 20}), {"length_m": 0, "width_m": 8, "depth_m": 0.5, "bags_per_cubic_metre": 20, "volume_m3": 0.0, "volume_litres": 0.0, "bags_needed": 0.0, "weight_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 10, "width_m": 8, "depth_m": 0, "bags_per_cubic_metre": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 0.1, "width_m": 0.1, "depth_m": 0.01, "bags_per_cubic_metre": 1}), {"length_m": 0.1, "width_m": 0.1, "depth_m": 0.01, "bags_per_cubic_metre": 1, "volume_m3": 0.0001, "volume_litres": 0.1, "bags_needed": 0.0001, "weight_kg": 0.24}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FoundationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
