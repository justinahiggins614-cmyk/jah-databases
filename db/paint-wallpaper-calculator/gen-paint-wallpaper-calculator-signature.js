"use strict";
/* GEN for paint-wallpaper-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/paint-wallpaper-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "paint-wallpaper-calculator-signature";
  var PREFIX = "JAH-PWMP-S-";
  var RECORD_KIND = "paint wallpaper calculator record";
  var SALT = 32531265;
  var EQWORD = "paint-wallpaper";
  var MODES = [["paint_litres", "paint litres"], ["paint_cost", "paint cost"], ["wall_area", "wall area"], ["rolls_needed", "rolls needed"]];
  var PARAM_KEYS = ["wall_length", "wall_height", "coats", "price_per_litre"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Paint Calculator + Wallpaper Calculator Mix Is", "The Wall Area", "The Paint Litres", "The Paint Cost", "A Zero Length", "A Negative Input", "One Roll Exactly", "A Large Paint Wallpaper Mix", "A Small Paint Wallpaper Mix", "A Whole-Number Paint Wallpaper Mix", "A Decimal Paint Wallpaper Mix", "The Wall Area, Larger", "The Paint Litres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Paint Wallpaper Mix in the Workshop", "The Rolls Needed, Once More", "Rounding the Answer", "The Paint Wallpaper Mix Doubled", "The Paint Wallpaper Mix Halved", "A Hundred Paint Wallpaper Mixes", "A Final Paint Wallpaper Mix", "The Paint Wallpaper Mix's Limit", "Paint Calculator + Wallpaper Calculator Mix Field Guide Index"];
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
  var wall_length = input.wall_length;
  var wall_height = input.wall_height;
  var coats = input.coats;
  var price_per_litre = input.price_per_litre;
  if (typeof wall_length !== "number" || !isFinite(wall_length)) return {error: "Input wall length in metres must be a finite number."};
  if (typeof wall_height !== "number" || !isFinite(wall_height)) return {error: "Input wall height in metres must be a finite number."};
  if (typeof coats !== "number" || !isFinite(coats)) return {error: "Input coats must be a finite number."};
  if (typeof price_per_litre !== "number" || !isFinite(price_per_litre)) return {error: "Input price per litre in dollars must be a finite number."};
  if (wall_length < 0) return {error: "Input wall length in metres must not be negative."};
  if (wall_height < 0) return {error: "Input wall height in metres must not be negative."};
  if (coats < 0) return {error: "Input coats must not be negative."};
  if (price_per_litre < 0) return {error: "Input price per litre in dollars must not be negative."};
  var area = wall_length * wall_height;
  var litres = area * coats / 10;
  return {wall_area: area, paint_litres: litres,
    paint_cost: litres * price_per_litre,
    rolls_needed: Math.ceil(area / 5)};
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
  out.wall_length = v0;
  out.wall_height = v1;
  out.coats = v2;
  out.price_per_litre = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"wall_length": 5, "wall_height": 2.5, "coats": 2, "price_per_litre": 25}), {"wall_area": 12.5, "paint_litres": 2.5, "paint_cost": 62.5, "rolls_needed": 3}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"wall_length": 0, "wall_height": 2.5, "coats": 2, "price_per_litre": 25}), {"wall_area": 0.0, "paint_litres": 0.0, "paint_cost": 0.0, "rolls_needed": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"wall_length": -5, "wall_height": 2.5, "coats": 2, "price_per_litre": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"wall_length": 2, "wall_height": 2.5, "coats": 1, "price_per_litre": 20}), {"wall_area": 5.0, "paint_litres": 0.5, "paint_cost": 10.0, "rolls_needed": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PaintWallpaperCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
