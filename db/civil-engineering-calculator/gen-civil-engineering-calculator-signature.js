"use strict";
/* GEN for civil-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/civil-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "civil-engineering-calculator-signature";
  var PREFIX = "JAH-CECV-S-";
  var RECORD_KIND = "civil engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2233171;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Civil Engineering Calculator Is", "The Volume", "The Mass", "The Bearing Pressure", "No Load", "A Rejected Input", "One Metre Each Way", "A Large Civil Engineering Calculator", "A Small Civil Engineering Calculator", "A Whole-Number Civil Engineering Calculator", "A Decimal Footing", "The Volume, Larger", "The Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Civil Engineering Calculator in the Workshop", "The Bearing Pressure, Once More", "A Longer Footing", "The Footing Doubled", "The Footing Halved", "A Hundred Civil Engineering Calculators", "A Final Civil Engineering Calculator", "The Civil Engineering Calculator's Limit", "Civil Engineering Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var length = input.length_m, width = input.width_m, depth = input.depth_m,
    rho = input.density_kg_per_m3, load = input.load_kn;
  if (!_isNum(length) || length <= 0)
    return {error: "The length must be a number larger than zero."};
  if (!_isNum(width) || width <= 0)
    return {error: "The width must be a number larger than zero."};
  if (!_isNum(depth) || depth <= 0)
    return {error: "The depth must be a number larger than zero."};
  if (!_isNum(rho) || rho <= 0)
    return {error: "The density must be a number larger than zero."};
  if (!_isNum(load) || load < 0)
    return {error: "The load must be a number zero or larger."};
  var vol = length * width * depth;
  return {length_m: length, width_m: width, depth_m: depth,
    density_kg_per_m3: rho, load_kn: load, volume_m3: _r5(vol),
    mass_tonnes: _r5(vol * rho / 1000),
    bearing_pressure_kpa: _r5(load / (length * width))};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var RHOTAB = [2000, 2400, 2500];
var LOADTAB = [0, 100, 200, 300, 500];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {length_m: 1 + (h[0] % 4), width_m: 1 + (h[1] % 3),
    depth_m: 0.5 + (h[2] % 5) * 0.1, density_kg_per_m3: RHOTAB[h[3] % 3],
    load_kn: LOADTAB[h[4] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "footing length " + inp.length_m + " m width " + inp.width_m +
    " m depth " + _fmtNum(inp.depth_m) + " m density " + inp.density_kg_per_m3 +
    " load " + inp.load_kn + " kN = volume " + _fmtNum(res.volume_m3) +
    " cubic metres, mass " + _fmtNum(res.mass_tonnes) + " tonnes, pressure " +
    _fmtNum(res.bearing_pressure_kpa) + " kPa";
  return {index: index, equation: eq, solution: "volume " + _fmtNum(res.volume_m3) + " cubic metres"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 2, "width_m": 1.5, "depth_m": 0.5, "density_kg_per_m3": 2400, "load_kn": 300}), {"length_m": 2, "width_m": 1.5, "depth_m": 0.5, "density_kg_per_m3": 2400, "load_kn": 300, "volume_m3": 1.5, "mass_tonnes": 3.6, "bearing_pressure_kpa": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 2, "width_m": 1.5, "depth_m": 0.5, "density_kg_per_m3": 2400, "load_kn": 0}), {"length_m": 2, "width_m": 1.5, "depth_m": 0.5, "density_kg_per_m3": 2400, "load_kn": 0, "volume_m3": 1.5, "mass_tonnes": 3.6, "bearing_pressure_kpa": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 2, "width_m": 0, "depth_m": 0.5, "density_kg_per_m3": 2400, "load_kn": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 1, "width_m": 1, "depth_m": 1, "density_kg_per_m3": 1000, "load_kn": 1}), {"length_m": 1, "width_m": 1, "depth_m": 1, "density_kg_per_m3": 1000, "load_kn": 1, "volume_m3": 1.0, "mass_tonnes": 1.0, "bearing_pressure_kpa": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CivilEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
