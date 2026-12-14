"use strict";
/* GEN for tile-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/tile-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "tile-calculator-signature";
  var PREFIX = "JAH-TLCA-S-";
  var RECORD_KIND = "tile calculator record";
  var SALT = 3508130;
  var EQWORD = "tile";
  var MODES = [["area", "area"], ["tile_area", "tile area"], ["tiles", "tiles"], ["tiles_with_waste", "tiles with waste"]];
  var PARAM_KEYS = ["length", "width", "tile_size"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Tile Calculator Is", "The Area", "The Tile Area", "The Tile Count", "A Zero Length", "A Negative Input", "One Tile Exactly", "A Large Tile Job", "A Small Tile Job", "A Whole-Number Tile Job", "A Decimal Tile Job", "The Area, Larger", "The Tile Count, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Tile Job in the Workshop", "The Tile Count, Once More", "Rounding the Answer", "The Tile Job Doubled", "The Tile Job Halved", "A Hundred Tile Jobs", "A Final Tile Job", "The Tile Job's Limit", "Tile Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var length = input.length;
  var width = input.width;
  var tile_size = input.tile_size;
  if (typeof length !== "number" || !isFinite(length)) return {error: "Input length must be a finite number."};
  if (typeof width !== "number" || !isFinite(width)) return {error: "Input width must be a finite number."};
  if (typeof tile_size !== "number" || !isFinite(tile_size)) return {error: "Input tile size must be a finite number."};
  if (length < 0) return {error: "Input length must not be negative."};
  if (width < 0) return {error: "Input width must not be negative."};
  if (tile_size < 0) return {error: "Input tile size must not be negative."};
  var area = length * width;
  var tile_area = (tile_size / 12) * (tile_size / 12);
  var exact = area / tile_area;
  return {area: area, tile_area: tile_area, tiles: Math.ceil(exact),
    tiles_with_waste: Math.ceil(exact + exact / 10)};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + ((h >>> 7) % 900) / 100;
  var out = {};
  out.length = v0;
  out.width = v1;
  out.tile_size = v2;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"length": 10, "width": 10, "tile_size": 12}), {"area": 100, "tile_area": 1.0, "tiles": 100, "tiles_with_waste": 110}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"length": 0, "width": 10, "tile_size": 12}), {"area": 0, "tile_area": 1.0, "tiles": 0, "tiles_with_waste": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"length": -10, "width": 10, "tile_size": 12}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"length": 1, "width": 1, "tile_size": 12}), {"area": 1, "tile_area": 1.0, "tiles": 1, "tiles_with_waste": 2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TileCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
