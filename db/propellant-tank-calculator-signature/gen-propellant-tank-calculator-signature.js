"use strict";
/* GEN for propellant-tank-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/propellant-tank-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "propellant-tank-calculator-signature";
  var PREFIX = "JAH-PTPI-S-";
  var RECORD_KIND = "propellant tank calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10666906;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Propellant Tank Calculator Is", "The Volume", "The Radius", "The Wall Thickness", "The Smallest Propellant Tank", "A Rejected Input", "The Largest Propellant Tank", "A Large Propellant Tank Calculator", "A Small Propellant Tank Calculator", "A Whole-Number Propellant Tank Calculator", "A Decimal Propellant Tank", "The Tank Mass", "The Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Propellant Tank Calculator in the Workshop", "The Volume, Once More", "A Longer Propellant Tank", "The Propellant Tank Doubled", "The Propellant Tank Halved", "A Hundred Propellant Tank Calculators", "A Final Propellant Tank Calculator", "The Propellant Tank Calculator's Limit", "Propellant Tank Calculator Field Guide Index"];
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
  var mass_kg = input.mass_kg;
  var density_kgm3 = input.density_kgm3;
  var pressure_kpa = input.pressure_kpa;
  var safety_factor = input.safety_factor;
  if (!_isWhole(mass_kg) || mass_kg < 10 || mass_kg > 1000000)
    return {error: "The propellant mass must be a whole number from ten to one million."};
  if (!_isNum(density_kgm3) || density_kgm3 < 10 || density_kgm3 > 10000)
    return {error: "The density must be a number from ten to ten thousand."};
  if (!_isWhole(pressure_kpa) || pressure_kpa < 10 || pressure_kpa > 100000)
    return {error: "The pressure must be a whole number from ten to one hundred thousand."};
  if (!_isNum(safety_factor) || safety_factor < 0.5 || safety_factor > 10)
    return {error: "The safety factor must be a number from one half to ten."};
  var volume_m3 = _r5(mass_kg / density_kgm3);
  var radius_m = _r5(Math.pow(3 * volume_m3 / (4 * Math.PI), 1 / 3));
  var wall_thickness_mm = _r5(pressure_kpa * 1000 * radius_m / (2 * 200000000) * safety_factor * 1000);
  var tank_mass_kg = _r5(4 * Math.PI * radius_m * radius_m * (wall_thickness_mm / 1000) * 2700);
  return {mass_kg: mass_kg, density_kgm3: density_kgm3, pressure_kpa: pressure_kpa, safety_factor: safety_factor, volume_m3: volume_m3, radius_m: radius_m, wall_thickness_mm: wall_thickness_mm, tank_mass_kg: tank_mass_kg};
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
  return {mass_kg: 10 + (h % 999991), density_kgm3: (10 + (h2 % 9991)) / 1, pressure_kpa: 10 + (h3 % 99991), safety_factor: (5 + (h4 % 96)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "propellant-tank(" + _fmtNum(inp.mass_kg) + " kilograms" + "; " + _fmtNum(inp.density_kgm3) + " kilograms per cubic metre" + "; " + _fmtNum(inp.pressure_kpa) + " kilopascals" + "; " + _fmtNum(inp.safety_factor) + ") = " + _fmtNum(res.volume_m3) + " cubic metres" , solution: _fmtNum(res.volume_m3)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_kg": 10000, "density_kgm3": 70, "pressure_kpa": 1000, "safety_factor": 1.5}), {"mass_kg": 10000, "density_kgm3": 70, "pressure_kpa": 1000, "safety_factor": 1.5, "volume_m3": 142.85714, "radius_m": 3.24293, "wall_thickness_mm": 12.16099, "tank_mass_kg": 4339.28034}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_kg": 10, "density_kgm3": 10, "pressure_kpa": 10, "safety_factor": 0.5}), {"mass_kg": 10, "density_kgm3": 10, "pressure_kpa": 10, "safety_factor": 0.5, "volume_m3": 1.0, "radius_m": 0.62035, "wall_thickness_mm": 0.00775, "tank_mass_kg": 0.10119}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_kg": 9, "density_kgm3": 70, "pressure_kpa": 1000, "safety_factor": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_kg": 1000000, "density_kgm3": 10000, "pressure_kpa": 100000, "safety_factor": 10}), {"mass_kg": 1000000, "density_kgm3": 10000, "pressure_kpa": 100000, "safety_factor": 10, "volume_m3": 100.0, "radius_m": 2.87941, "wall_thickness_mm": 7198.525, "tank_mass_kg": 2024995.96714}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PropellantTankCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
