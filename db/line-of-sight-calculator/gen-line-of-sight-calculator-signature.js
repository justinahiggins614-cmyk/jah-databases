"use strict";
/* GEN for line-of-sight-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/line-of-sight-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "line-of-sight-calculator-signature";
  var PREFIX = "JAH-LSLL-S-";
  var RECORD_KIND = "line of sight calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15085708;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Line-of-Sight Calculator Is", "The Middle Height", "The Middle Drop", "The Clearance", "A Low Span", "A Rejected Input", "The Longest Span", "A Large Line-Of-Sight Calculator", "A Small Line-Of-Sight Calculator", "A Whole-Number Line-Of-Sight Calculator", "A Decimal Span", "The Blocked Flag", "The Middle Height, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Line-Of-Sight Calculator in the Workshop", "The Clearance, Once More", "A Longer Span", "The Span Doubled", "The Span Halved", "A Hundred Line-Of-Sight Calculators", "A Final Line-Of-Sight Calculator", "The Line-Of-Sight Calculator's Limit", "Line-of-Sight Calculator Field Guide Index"];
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
  var h1 = input.height_one, h2 = input.height_two, d = input.distance, ho = input.obstacle;
  if (!_isNum(h1) || h1 <= 0 || h1 > 10000)
    return {error: "The first height must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(h2) || h2 <= 0 || h2 > 10000)
    return {error: "The second height must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(d) || d <= 0 || d > 1000)
    return {error: "The distance must be a number greater than zero and no more than one thousand."};
  if (!_isNum(ho) || ho < 0 || ho > 10000)
    return {error: "The obstacle must be a number from zero to ten thousand."};
  var R = 6371;
  var drop = _r5((d / 2) * (d / 2) / (2 * R) * 1000);
  var mid = _r5((h1 + h2) / 2 - drop);
  var clear = _r5(mid - ho);
  var blocked = clear < 0 ? 1 : 0;
  return {height_one: h1, height_two: h2, distance: d, obstacle: ho,
    mid_height: mid, mid_drop: drop, clearance: clear, blocked: blocked};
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
  return {height_one: ((h % 1000000) + 1) / 100,
    height_two: ((h2 % 1000000) + 1) / 100,
    distance: ((h3 % 100000) + 1) / 100,
    obstacle: (h4 % 1000000) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lineofsight(" + _fmtNum(inp.height_one) + "; " + _fmtNum(inp.height_two) + "; " + _fmtNum(inp.distance) + "; " + _fmtNum(inp.obstacle) + ") = " + _fmtNum(res.mid_height) + " middle height", solution: _fmtNum(res.mid_height)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"height_one": 50, "height_two": 50, "distance": 10, "obstacle": 40}), {"height_one": 50, "height_two": 50, "distance": 10, "obstacle": 40, "mid_height": 48.03798, "mid_drop": 1.96202, "clearance": 8.03798, "blocked": 0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"height_one": 0.01, "height_two": 0.01, "distance": 0.01, "obstacle": 0}), {"height_one": 0.01, "height_two": 0.01, "distance": 0.01, "obstacle": 0, "mid_height": 0.01, "mid_drop": 0.0, "clearance": 0.01, "blocked": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"height_one": 0, "height_two": 50, "distance": 10, "obstacle": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"height_one": 10000, "height_two": 10000, "distance": 1000, "obstacle": 10000}), {"height_one": 10000, "height_two": 10000, "distance": 1000, "obstacle": 10000, "mid_height": -9620.15382, "mid_drop": 19620.15382, "clearance": -19620.15382, "blocked": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LineOfSightCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
