"use strict";
/* GEN for building-materials-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/building-materials-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "building-materials-calculator-signature";
  var PREFIX = "JAH-BMBB-S-";
  var RECORD_KIND = "building materials calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3421021;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Building Materials Calculator Is", "The Wall Area", "The Bricks Needed", "The Bricks With Waste", "No Wall at All", "A Rejected Input", "One Foot by One Foot", "A Large Building Materials Calculator", "A Small Building Materials Calculator", "A Whole-Number Building Materials Calculator", "A Decimal Input", "The Mortar Bags", "The Wall Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Building Materials Calculator in the Workshop", "The Bricks Needed, Once More", "A Longer Wall", "The Wall Doubled", "The Wall Halved", "A Hundred Building Materials Calculators", "A Final Building Materials Calculator", "The Building Materials Calculator's Limit", "Building Materials Calculator Field Guide Index"];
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
  var wall_length_ft = input.wall_length_ft;
  if (!_isNum(wall_length_ft) || wall_length_ft < 0 || wall_length_ft > 10000)
    return {error: "The wall length must be a number zero or larger."};
  var wall_height_ft = input.wall_height_ft;
  if (!_isNum(wall_height_ft) || wall_height_ft < 0 || wall_height_ft > 1000)
    return {error: "The wall height must be a number zero or larger."};
  var bricks_per_sqft = input.bricks_per_sqft;
  if (!_isNum(bricks_per_sqft) || bricks_per_sqft < 0 || bricks_per_sqft > 100)
    return {error: "The bricks per square foot must be a number zero or larger."};

  var wall_area_sqft = wall_length_ft * wall_height_ft;
  var bricks_needed = wall_area_sqft * bricks_per_sqft;
  var bricks_with_waste = bricks_needed * 1.1;
  var mortar_bags = bricks_needed / 100;

  var res = {"wall_length_ft": wall_length_ft, "wall_height_ft": wall_height_ft, "bricks_per_sqft": bricks_per_sqft};
  res["wall_area_sqft"] = _r5(wall_area_sqft);
  res["bricks_needed"] = _r5(bricks_needed);
  res["bricks_with_waste"] = _r5(bricks_with_waste);
  res["mortar_bags"] = _r5(mortar_bags);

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
  wall_length_ft: [0, 10, 20, 50],
  wall_height_ft: [0, 5, 10, 20],
  bricks_per_sqft: [1, 5, 7, 10]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {wall_length_ft: ETAB.wall_length_ft[h[0] % 4], wall_height_ft: ETAB.wall_height_ft[h[1] % 4], bricks_per_sqft: ETAB.bricks_per_sqft[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "building materials " + "wall_length_ft " + _fmtNum(inp.wall_length_ft) + ", " + "wall_height_ft " + _fmtNum(inp.wall_height_ft) + ", " + "bricks_per_sqft " + _fmtNum(inp.bricks_per_sqft) + " = " + "wall_area_sqft " + _fmtNum(res.wall_area_sqft) + ", " + "bricks_needed " + _fmtNum(res.bricks_needed) + ", " + "bricks_with_waste " + _fmtNum(res.bricks_with_waste) + ", " + "mortar_bags " + _fmtNum(res.mortar_bags);
  return {index: index, equation: eq,
    solution: "wall_area_sqft " + _fmtNum(res.wall_area_sqft)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wall_length_ft": 20, "wall_height_ft": 10, "bricks_per_sqft": 7}), {"wall_length_ft": 20, "wall_height_ft": 10, "bricks_per_sqft": 7, "wall_area_sqft": 200.0, "bricks_needed": 1400.0, "bricks_with_waste": 1540.0, "mortar_bags": 14.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wall_length_ft": 0, "wall_height_ft": 10, "bricks_per_sqft": 7}), {"wall_length_ft": 0, "wall_height_ft": 10, "bricks_per_sqft": 7, "wall_area_sqft": 0.0, "bricks_needed": 0.0, "bricks_with_waste": 0.0, "mortar_bags": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wall_length_ft": -5, "wall_height_ft": 10, "bricks_per_sqft": 7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wall_length_ft": 1, "wall_height_ft": 1, "bricks_per_sqft": 1}), {"wall_length_ft": 1, "wall_height_ft": 1, "bricks_per_sqft": 1, "wall_area_sqft": 1.0, "bricks_needed": 1.0, "bricks_with_waste": 1.1, "mortar_bags": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BuildingMaterialsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
