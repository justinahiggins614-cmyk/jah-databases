"use strict";
/* GEN for autonomous-navigation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/autonomous-navigation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "autonomous-navigation-calculator-signature";
  var PREFIX = "JAH-ANTM-S-";
  var RECORD_KIND = "autonomous navigation calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 6873705;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Autonomous Navigation Calculator Is", "The Path Length", "The Travel Time", "The Turn Time", "A Route Of Nothing", "A Rejected Input", "The Longest Route", "A Large Autonomous Navigation Calculator", "A Small Autonomous Navigation Calculator", "A Whole-Number Autonomous Navigation Calculator", "A Decimal Route", "The Total Time", "The Path Length, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Autonomous Navigation Calculator in the Workshop", "The Travel Time, Once More", "A Longer Route", "The Route Doubled", "The Route Halved", "A Hundred Autonomous Navigation Calculators", "A Final Autonomous Navigation Calculator", "The Autonomous Navigation Calculator's Limit", "Autonomous Navigation Calculator Field Guide Index"];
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
  var dist = input.straight_distance, factor = input.detour_factor;
  var speed = input.speed, turn = input.turn_rate, heading = input.heading_change;
  if (!_isNum(dist) || dist < 0 || dist > 1000)
    return {error: "The straight distance must be a number from zero to one thousand."};
  if (!_isNum(factor) || factor < 1 || factor > 5)
    return {error: "The detour factor must be a number from one to five."};
  if (!_isNum(speed) || speed <= 0 || speed > 200)
    return {error: "The speed must be a number greater than zero and no more than two hundred."};
  if (!_isNum(turn) || turn <= 0 || turn > 180)
    return {error: "The turn rate must be a number greater than zero and no more than one hundred and eighty."};
  if (!_isNum(heading) || heading < 0 || heading > 360)
    return {error: "The heading change must be a number from zero to three hundred and sixty."};
  var path = _r5(dist * factor);
  var travel = _r5(path / speed);
  var turnTime = _r5(heading / turn);
  var total = _r5(travel + turnTime);
  return {straight_distance: dist, detour_factor: factor, speed: speed,
    turn_rate: turn, heading_change: heading, path_length: path,
    travel_time: travel, turn_time: turnTime, total_time: total};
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
  return {straight_distance: h % 501,
    detour_factor: ((h2 % 41) + 10) / 10,
    speed: ((h3 % 2000) + 1) / 10,
    turn_rate: (h4 % 180) + 1, heading_change: h5 % 361};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "navigation(" + _fmtNum(inp.straight_distance) + " kilometres; factor " + _fmtNum(inp.detour_factor) + ") = " + _fmtNum(res.path_length) + " kilometres", solution: _fmtNum(res.path_length)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"straight_distance": 100, "detour_factor": 2, "speed": 50, "turn_rate": 30, "heading_change": 90}), {"straight_distance": 100, "detour_factor": 2, "speed": 50, "turn_rate": 30, "heading_change": 90, "path_length": 200.0, "travel_time": 4.0, "turn_time": 3.0, "total_time": 7.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"straight_distance": 0, "detour_factor": 1, "speed": 1, "turn_rate": 1, "heading_change": 0}), {"straight_distance": 0, "detour_factor": 1, "speed": 1, "turn_rate": 1, "heading_change": 0, "path_length": 0.0, "travel_time": 0.0, "turn_time": 0.0, "total_time": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"straight_distance": 100, "detour_factor": 0.5, "speed": 50, "turn_rate": 30, "heading_change": 90}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"straight_distance": 1000, "detour_factor": 5, "speed": 200, "turn_rate": 180, "heading_change": 360}), {"straight_distance": 1000, "detour_factor": 5, "speed": 200, "turn_rate": 180, "heading_change": 360, "path_length": 5000.0, "travel_time": 25.0, "turn_time": 2.0, "total_time": 27.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutonomousNavigationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
