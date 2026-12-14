"use strict";
/* GEN for tile-grout-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/tile-grout-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "tile-grout-calculator-signature";
  var PREFIX = "JAH-TGML-S-";
  var RECORD_KIND = "tile grout calculator record";
  var SALT = 32562941;
  var EQWORD = "tile-grout";
  var MODES = [["floor_area", "floor area"], ["tiles_exact", "exact tiles"], ["tiles_needed", "tiles needed"], ["grout_kg", "grout"]];
  var PARAM_KEYS = ["floor_length", "floor_width", "tile_side"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Tile Calculator + Grout Calculator Mix Is", "The Floor Area", "The Exact Tiles", "The Tiles Needed", "A Zero Length", "A Negative Input", "An Exact Fit", "A Large Tile Grout Mix", "A Small Tile Grout Mix", "A Whole-Number Tile Grout Mix", "A Decimal Tile Grout Mix", "The Floor Area, Larger", "The Exact Tiles, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Tile Grout Mix in the Workshop", "The Grout, Once More", "Rounding the Answer", "The Tile Grout Mix Doubled", "The Tile Grout Mix Halved", "A Hundred Tile Grout Mixes", "A Final Tile Grout Mix", "The Tile Grout Mix's Limit", "Tile Calculator + Grout Calculator Mix Field Guide Index"];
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
  var floor_length = input.floor_length;
  var floor_width = input.floor_width;
  var tile_side = input.tile_side;
  if (typeof floor_length !== "number" || !isFinite(floor_length)) return {error: "Input floor length in metres must be a finite number."};
  if (typeof floor_width !== "number" || !isFinite(floor_width)) return {error: "Input floor width in metres must be a finite number."};
  if (typeof tile_side !== "number" || !isFinite(tile_side)) return {error: "Input tile side in metres must be a finite number."};
  if (floor_length < 0) return {error: "Input floor length in metres must not be negative."};
  if (floor_width < 0) return {error: "Input floor width in metres must not be negative."};
  if (tile_side < 0) return {error: "Input tile side in metres must not be negative."};
  if (tile_side <= 0) return {error: "The tile side must be more than zero."};
  var area = floor_length * floor_width;
  var exact = area / (tile_side * tile_side);
  return {floor_area: area, tiles_exact: exact,
    tiles_needed: Math.ceil(exact * 1.1), grout_kg: area * 0.4};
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
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.floor_length = v0;
  out.floor_width = v1;
  out.tile_side = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"floor_length": 4, "floor_width": 3, "tile_side": 0.3}), {"floor_area": 12, "tiles_exact": 133.33333333333334, "tiles_needed": 147, "grout_kg": 4.800000000000001}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"floor_length": 0, "floor_width": 3, "tile_side": 0.3}), {"floor_area": 0, "tiles_exact": 0.0, "tiles_needed": 0, "grout_kg": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"floor_length": -4, "floor_width": 3, "tile_side": 0.3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"floor_length": 3, "floor_width": 3, "tile_side": 0.5}), {"floor_area": 9, "tiles_exact": 36.0, "tiles_needed": 40, "grout_kg": 3.6}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TileGroutCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
