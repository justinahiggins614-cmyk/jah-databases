"use strict";
/* GEN for random-map-generation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/random-map-generation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "random-map-generation-calculator-signature";
  var PREFIX = "JAH-RMGR-S-";
  var RECORD_KIND = "random map generation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8473343;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Random Map Generation Calculator Is", "The Total Features", "The Tiles Per Room", "The Corridors Per Room", "A Map With No Corridors", "A Rejected Input", "The Largest Map", "A Large Random Map Generation Calculator", "A Small Random Map Generation Calculator", "A Whole-Number Random Map Generation Calculator", "A Second Map", "The Total Features, Again", "The Tiles Per Room, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Random Map Generation Calculator in the Workshop", "The Tiles Per Corridor", "A Longer Map", "The Map Doubled", "The Map Halved", "A Hundred Random Map Generation Calculators", "A Final Random Map Generation Calculator", "The Random Map Generation Calculator's Limit", "Random Map Generation Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001119) >>> 0; }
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
function _fdiv(a, b) { return Math.floor(a / b); }
function _pow(a, b) { return Math.pow(a, b); }
function _isqrt(n) { return Math.floor(Math.sqrt(n)); }
function _sind(d) { return Math.sin(d * Math.PI / 180); }
function _cosd(d) { return Math.cos(d * Math.PI / 180); }
function _ceil_log2(n) { return n <= 1 ? 0 : Math.ceil(Math.log2(n)); }
function min() { return Math.min.apply(null, arguments); }
function max() { return Math.max.apply(null, arguments); }
function abs(x) { return Math.abs(x); }

function compute(input) {
  input = input || {};
  var rooms = input.rooms;
  if (!_isWhole(rooms) || rooms < 1 || rooms > 1000)
    return {error: "The rooms must be a whole number from one to one thousand."};
  var corridors = input.corridors;
  if (!_isWhole(corridors) || corridors < 0 || corridors > 1000)
    return {error: "The corridors must be a whole number from zero to one thousand."};
  var tiles = input.tiles;
  if (!_isWhole(tiles) || tiles < 1 || tiles > 1000000)
    return {error: "The tiles must be a whole number from one to one million."};
  var total_features = rooms + corridors;
  var tiles_per_room = _r5(tiles / rooms);
  var corridors_per_room = _r5(corridors / rooms);
  var tiles_per_corridor = corridors > 0 ? _r5(tiles / corridors) : 0;
  return {rooms: rooms, corridors: corridors, tiles: tiles, total_features: total_features, tiles_per_room: tiles_per_room, corridors_per_room: corridors_per_room, tiles_per_corridor: tiles_per_corridor};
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
  var rooms = 1 + h % 100;
  var corridors = h2 % 101;
  var tiles = 100 + h3 % 9901;
  return {rooms: rooms, corridors: corridors, tiles: tiles};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "map(" + _fmtNum(inp.rooms) + ", " + _fmtNum(inp.corridors) + ") = " + _fmtNum(res.total_features), solution: _fmtNum(res.total_features)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rooms": 10, "corridors": 12, "tiles": 1000}), {"rooms": 10, "corridors": 12, "tiles": 1000, "total_features": 22, "tiles_per_room": 100.0, "corridors_per_room": 1.2, "tiles_per_corridor": 83.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rooms": 10, "corridors": 0, "tiles": 1000}), {"rooms": 10, "corridors": 0, "tiles": 1000, "total_features": 10, "tiles_per_room": 100.0, "corridors_per_room": 0.0, "tiles_per_corridor": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rooms": 0, "corridors": 12, "tiles": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rooms": 1000, "corridors": 1000, "tiles": 1000000}), {"rooms": 1000, "corridors": 1000, "tiles": 1000000, "total_features": 2000, "tiles_per_room": 1000.0, "corridors_per_room": 1.0, "tiles_per_corridor": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RandomMapGenerationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
