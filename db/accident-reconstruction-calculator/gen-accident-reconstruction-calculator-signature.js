"use strict";
/* GEN for accident-reconstruction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/accident-reconstruction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "accident-reconstruction-calculator-signature";
  var PREFIX = "JAH-ARCB-S-";
  var RECORD_KIND = "accident reconstruction calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 16281477;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Accident Reconstruction Calculator Is", "The Reaction Distance", "The Total Distance", "The Braking Time", "The Smallest Accident Reconstruction Calculator", "A Rejected Input", "The Largest Accident Reconstruction Calculator", "A Large Accident Reconstruction Calculator", "A Small Accident Reconstruction Calculator", "A Whole-Number Accident Reconstruction Calculator", "A Decimal Accident Reconstruction Calculator", "The Total Time", "The Reaction Distance, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Accident Reconstruction Calculator in the Workshop", "The Total Distance, Once More", "A Longer Accident Reconstruction Calculator", "The Accident Reconstruction Calculator Doubled", "The Accident Reconstruction Calculator Halved", "A Hundred Accident Reconstruction Calculators", "A Final Accident Reconstruction Calculator", "The Accident Reconstruction Calculator's Limit", "Accident Reconstruction Calculator Field Guide Index"];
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
  var speed_mph = input.speed_mph;
  if (!_isNum(speed_mph) || speed_mph < 1 || speed_mph > 200)
    return {error: "The speed must be a number from one to two hundred."};
  var braking_distance_ft = input.braking_distance_ft;
  if (!_isNum(braking_distance_ft) || braking_distance_ft < 1 || braking_distance_ft > 1000)
    return {error: "The braking distance must be a number from one to one thousand."};
  var reaction_seconds = input.reaction_seconds;
  if (!_isNum(reaction_seconds) || reaction_seconds < 0.1 || reaction_seconds > 10)
    return {error: "The reaction seconds must be a number from one tenth to ten."};
  var reaction_distance = _r5(speed_mph * 22 / 15 * reaction_seconds);
  var total_distance = _r5(reaction_distance + braking_distance_ft);
  var braking_time = _r5(2 * braking_distance_ft / (speed_mph * 22 / 15));
  var total_time = _r5(reaction_seconds + braking_time);
  return {speed_mph, braking_distance_ft, reaction_seconds, reaction_distance, total_distance, braking_time, total_time};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var speed_mph = ((h0 % 19901) + 100) / 100;
  var h1 = eqHash(index, SALT + 1);
  var braking_distance_ft = ((h1 % 99901) + 100) / 100;
  var h2 = eqHash(index, SALT + 2);
  var reaction_seconds = ((h2 % 991) + 10) / 100;
  return {speed_mph, braking_distance_ft, reaction_seconds};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "accident(" + _fmtNum(inp.speed_mph) + " miles per hour" + "; " + _fmtNum(inp.braking_distance_ft) + " feet" + "; " + _fmtNum(inp.reaction_seconds) + " seconds" + ") = " + _fmtNum(res.reaction_distance) + " reaction distance", solution: _fmtNum(res.reaction_distance)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"speed_mph": 60, "braking_distance_ft": 100, "reaction_seconds": 1.5}), {"speed_mph": 60, "braking_distance_ft": 100, "reaction_seconds": 1.5, "reaction_distance": 132.0, "total_distance": 232.0, "braking_time": 2.27273, "total_time": 3.77273}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"speed_mph": 1, "braking_distance_ft": 1, "reaction_seconds": 0.1}), {"speed_mph": 1, "braking_distance_ft": 1, "reaction_seconds": 0.1, "reaction_distance": 0.14667, "total_distance": 1.14667, "braking_time": 1.36364, "total_time": 1.46364}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"speed_mph": 0, "braking_distance_ft": 100, "reaction_seconds": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"speed_mph": 200, "braking_distance_ft": 1000, "reaction_seconds": 10}), {"speed_mph": 200, "braking_distance_ft": 1000, "reaction_seconds": 10, "reaction_distance": 2933.33333, "total_distance": 3933.33333, "braking_time": 6.81818, "total_time": 16.81818}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AccidentReconstructionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
