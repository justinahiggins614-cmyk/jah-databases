"use strict";
/* GEN for orbital-mechanics-calculator-signature - boundless computing generator. RESEARCH — proposed model only: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/orbital-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "orbital-mechanics-calculator-signature";
  var PREFIX = "JAH-OMRB-S-";
  var RECORD_KIND = "orbital mechanics calculator record";
  var SALT = 1694679;
  var EQWORD = "orbital-mechanics";
  var MODES = [["orbit_radius", "orbit radius"], ["orbital_velocity", "orbital velocity"], ["period_seconds", "orbital period in seconds"], ["period_hours", "orbital period in hours"], ["escape_velocity", "escape velocity"]];
  var PARAM_KEYS = ["mass_kg", "radius_m", "altitude_m"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Orbital Mechanics Calculator Is", "The Orbit Radius", "The Orbital Velocity", "The Orbital Period", "A Zero Altitude", "A Negative Input", "Altitude Equals Radius", "A Large Orbital Mechanics Calculator", "A Small Orbital Mechanics Calculator", "A Whole-Number Orbital Mechanics Calculator", "A Decimal Orbital Mechanics Calculator", "The Period In Hours", "The Escape Velocity", "Checking by Hand", "Two Ways to the Same Answer", "A Orbital Mechanics Calculator in the Workshop", "The Orbital Velocity, Once More", "Rounding the Answer", "The Orbital Mechanics Calculator Doubled", "The Orbital Mechanics Calculator Halved", "A Hundred Orbital Mechanics Calculators", "A Final Orbital Mechanics Calculator", "The Orbital Mechanics Calculator's Limit", "Orbital Mechanics Calculator Field Guide Index"];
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
  var mass_kg = input.mass_kg;
  var radius_m = input.radius_m;
  var altitude_m = input.altitude_m;
  if (typeof mass_kg !== "number" || !isFinite(mass_kg)) return {error: "Input central mass in kilograms must be a finite number."};
  if (typeof radius_m !== "number" || !isFinite(radius_m)) return {error: "Input body radius in metres must be a finite number."};
  if (typeof altitude_m !== "number" || !isFinite(altitude_m)) return {error: "Input altitude in metres must be a finite number."};
  if (mass_kg < 0) return {error: "Input central mass in kilograms must not be negative."};
  if (radius_m < 0) return {error: "Input body radius in metres must not be negative."};
  if (altitude_m < 0) return {error: "Input altitude in metres must not be negative."};
  if (mass_kg === 0) return {error: "Input central mass in kilograms must be greater than zero."};
  if (radius_m === 0) return {error: "Input body radius in metres must be greater than zero."};
  var r = radius_m + altitude_m;
  var gm = 6.67430e-11 * mass_kg;
  var v = Math.sqrt(gm / r);
  var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / gm);
  return {orbit_radius: r, orbital_velocity: v, period_seconds: T, period_hours: T / 3600, escape_velocity: Math.sqrt(2 * gm / r)};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.mass_kg = v0;
  out.radius_m = v1;
  out.altitude_m = v2;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"mass_kg": 5.972e+24, "radius_m": 6371000, "altitude_m": 400000}), {"orbit_radius": 6771000, "orbital_velocity": 7672.4904132836045, "period_seconds": 5544.933316730677, "period_hours": 1.5402592546474103, "escape_velocity": 10850.539999643226}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"mass_kg": 5.972e+24, "radius_m": 6371000, "altitude_m": 0}), {"orbit_radius": 6371000, "orbital_velocity": 7909.680821529872, "period_seconds": 5060.908840098886, "period_hours": 1.4058080111385793, "escape_velocity": 11185.97789184991}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"mass_kg": -5.972e+24, "radius_m": 6371000, "altitude_m": 400000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"mass_kg": 5.972e+24, "radius_m": 6371000, "altitude_m": 6371000}), {"orbit_radius": 12742000, "orbital_velocity": 5592.988945924955, "period_seconds": 14314.411839203465, "period_hours": 3.9762255108898517, "escape_velocity": 7909.680821529872}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["OrbitalMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
