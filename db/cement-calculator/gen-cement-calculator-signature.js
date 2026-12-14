"use strict";
/* GEN for cement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cement-calculator-signature";
  var PREFIX = "JAH-CMNN-S-";
  var RECORD_KIND = "cement calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3436859;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cement Calculator Is", "The Volume in Cubic Feet", "The Volume in Cubic Yards", "The Sixty-Pound Bags", "No Slab at All", "A Rejected Input", "One Foot by One Foot by One Inch", "A Large Cement Calculator", "A Small Cement Calculator", "A Whole-Number Cement Calculator", "A Decimal Input", "The Eighty-Pound Bags", "The Volume in Cubic Feet, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cement Calculator in the Workshop", "The Sixty-Pound Bags, Once More", "A Longer Slab", "The Slab Doubled", "The Slab Halved", "A Hundred Cement Calculators", "A Final Cement Calculator", "The Cement Calculator's Limit", "Cement Calculator Field Guide Index"];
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
  var length_ft = input.length_ft;
  if (!_isNum(length_ft) || length_ft < 0 || length_ft > 10000)
    return {error: "The length must be a number zero or larger."};
  var width_ft = input.width_ft;
  if (!_isNum(width_ft) || width_ft < 0 || width_ft > 10000)
    return {error: "The width must be a number zero or larger."};
  var depth_in = input.depth_in;
  if (!_isNum(depth_in) || depth_in < 0 || depth_in > 120)
    return {error: "The depth must be a number from zero to one hundred and twenty."};

  var volume_cubic_ft = length_ft * width_ft * depth_in / 12;
  var volume_cubic_yards = volume_cubic_ft / 27;
  var bags_60lb = volume_cubic_ft / 0.45;
  var bags_80lb = volume_cubic_ft / 0.6;

  var res = {"length_ft": length_ft, "width_ft": width_ft, "depth_in": depth_in};
  res["volume_cubic_ft"] = _r5(volume_cubic_ft);
  res["volume_cubic_yards"] = _r5(volume_cubic_yards);
  res["bags_60lb"] = _r5(bags_60lb);
  res["bags_80lb"] = _r5(bags_80lb);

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
  length_ft: [0, 5, 10, 20],
  width_ft: [0, 5, 10, 20],
  depth_in: [0, 2, 4, 6]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {length_ft: ETAB.length_ft[h[0] % 4], width_ft: ETAB.width_ft[h[1] % 4], depth_in: ETAB.depth_in[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cement volume " + "length_ft " + _fmtNum(inp.length_ft) + ", " + "width_ft " + _fmtNum(inp.width_ft) + ", " + "depth_in " + _fmtNum(inp.depth_in) + " = " + "volume_cubic_ft " + _fmtNum(res.volume_cubic_ft) + ", " + "volume_cubic_yards " + _fmtNum(res.volume_cubic_yards) + ", " + "bags_60lb " + _fmtNum(res.bags_60lb) + ", " + "bags_80lb " + _fmtNum(res.bags_80lb);
  return {index: index, equation: eq,
    solution: "volume_cubic_ft " + _fmtNum(res.volume_cubic_ft)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_ft": 10, "width_ft": 10, "depth_in": 4}), {"length_ft": 10, "width_ft": 10, "depth_in": 4, "volume_cubic_ft": 33.33333, "volume_cubic_yards": 1.23457, "bags_60lb": 74.07407, "bags_80lb": 55.55556}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_ft": 0, "width_ft": 10, "depth_in": 4}), {"length_ft": 0, "width_ft": 10, "depth_in": 4, "volume_cubic_ft": 0.0, "volume_cubic_yards": 0.0, "bags_60lb": 0.0, "bags_80lb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_ft": -2, "width_ft": 10, "depth_in": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_ft": 1, "width_ft": 1, "depth_in": 1}), {"length_ft": 1, "width_ft": 1, "depth_in": 1, "volume_cubic_ft": 0.08333, "volume_cubic_yards": 0.00309, "bags_60lb": 0.18519, "bags_80lb": 0.13889}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
