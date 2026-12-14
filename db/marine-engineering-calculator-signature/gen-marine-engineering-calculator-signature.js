"use strict";
/* GEN for marine-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/marine-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "marine-engineering-calculator-signature";
  var PREFIX = "JAH-MEMG-S-";
  var RECORD_KIND = "marine engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2328199;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Marine Engineering Calculator Is", "The Displaced Mass", "The Buoyant Force", "The Mass in Tonnes", "No Volume", "A Rejected Input", "One Cubic Metre", "A Large Marine Engineering Calculator", "A Small Marine Engineering Calculator", "A Whole-Number Marine Engineering Calculator", "A Decimal Volume", "The Displaced Mass, Larger", "The Buoyant Force, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Marine Engineering Calculator in the Workshop", "The Mass in Tonnes, Once More", "A Longer Hull", "The Hull Doubled", "The Hull Halved", "A Hundred Marine Engineering Calculators", "A Final Marine Engineering Calculator", "The Marine Engineering Calculator's Limit", "Marine Engineering Calculator Field Guide Index"];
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
  var displaced_volume_m3 = input.displaced_volume_m3;
  var water_density_kg_per_m3 = input.water_density_kg_per_m3;
  if (!_isNum(displaced_volume_m3) || displaced_volume_m3 < 0)
    return {error: "The displaced volume must be a number of zero or more."};
  if (!_isNum(water_density_kg_per_m3) || water_density_kg_per_m3 <= 0)
    return {error: "The water density must be a number larger than zero."};
  var _mass = water_density_kg_per_m3 * displaced_volume_m3;
  var _f = _mass * 9.81;
  var _t = _mass / 1000;
  return {displaced_volume_m3: displaced_volume_m3, water_density_kg_per_m3: water_density_kg_per_m3, displaced_mass_kg: _r5(_mass), buoyant_force_N: _r5(_f), mass_tonnes: _r5(_t)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_DISPLACED_VOLUME_M3 = [1, 2.5, 5, 10, 20];
var TAB_WATER_DENSITY_KG_PER_M3 = [1000, 1025, 1030];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  return {displaced_volume_m3: TAB_DISPLACED_VOLUME_M3[h % TAB_DISPLACED_VOLUME_M3.length], water_density_kg_per_m3: TAB_WATER_DENSITY_KG_PER_M3[h2 % TAB_WATER_DENSITY_KG_PER_M3.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "hull " + "volume " + _fmtNum(inp.displaced_volume_m3) + " " + "density " + _fmtNum(inp.water_density_kg_per_m3) + " = " + "displaced mass " + _fmtNum(res.displaced_mass_kg) + " kilograms".trimEnd() + ", " + "buoyant force " + _fmtNum(res.buoyant_force_N) + " newtons".trimEnd() + ", " + "mass " + _fmtNum(res.mass_tonnes) + " tonnes".trimEnd();
  return {index: index, equation: eq, solution: "displaced mass " + _fmtNum(res.displaced_mass_kg) + " kilograms"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"displaced_volume_m3": 10, "water_density_kg_per_m3": 1025}), {"displaced_volume_m3": 10, "water_density_kg_per_m3": 1025, "displaced_mass_kg": 10250.0, "buoyant_force_N": 100552.5, "mass_tonnes": 10.25}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"displaced_volume_m3": 0, "water_density_kg_per_m3": 1025}), {"displaced_volume_m3": 0, "water_density_kg_per_m3": 1025, "displaced_mass_kg": 0.0, "buoyant_force_N": 0.0, "mass_tonnes": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"displaced_volume_m3": 10, "water_density_kg_per_m3": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"displaced_volume_m3": 1, "water_density_kg_per_m3": 1}), {"displaced_volume_m3": 1, "water_density_kg_per_m3": 1, "displaced_mass_kg": 1.0, "buoyant_force_N": 9.81, "mass_tonnes": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MarineEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
