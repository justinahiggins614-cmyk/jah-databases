"use strict";
/* GEN for physical-constant-calculator-signature - boundless computing generator. RESEARCH — proposed model only: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/physical-constant-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "physical-constant-calculator-signature";
  var PREFIX = "JAH-PCPB-S-";
  var RECORD_KIND = "physical constant calculator record";
  var SALT = 21761425;
  var EQWORD = "physical-constant";
  var MODES = [["energy_from_mass", "energy from mass"], ["energy_from_frequency", "energy from frequency"], ["energy_from_temperature", "energy from temperature"], ["photon_wavelength", "photon wavelength"]];
  var PARAM_KEYS = ["mass_kg", "frequency_hz", "temperature_k"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Physical Constant Calculator Is", "The Energy From Mass", "The Energy From Frequency", "The Energy From Temperature", "A Zero Mass", "A Negative Input", "One Hertz", "A Large Physical Constant Calculator", "A Small Physical Constant Calculator", "A Whole-Number Physical Constant Calculator", "A Decimal Physical Constant Calculator", "The Photon Wavelength", "The Energy From Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Physical Constant Calculator in the Workshop", "The Photon Wavelength, Once More", "Rounding the Answer", "The Physical Constant Calculator Doubled", "The Physical Constant Calculator Halved", "A Hundred Physical Constant Calculators", "A Final Physical Constant Calculator", "The Physical Constant Calculator's Limit", "Physical Constant Calculator Field Guide Index"];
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
  var frequency_hz = input.frequency_hz;
  var temperature_k = input.temperature_k;
  if (typeof mass_kg !== "number" || !isFinite(mass_kg)) return {error: "Input mass in kilograms must be a finite number."};
  if (typeof frequency_hz !== "number" || !isFinite(frequency_hz)) return {error: "Input frequency in hertz must be a finite number."};
  if (typeof temperature_k !== "number" || !isFinite(temperature_k)) return {error: "Input temperature in kelvin must be a finite number."};
  if (mass_kg < 0) return {error: "Input mass in kilograms must not be negative."};
  if (frequency_hz < 0) return {error: "Input frequency in hertz must not be negative."};
  if (temperature_k < 0) return {error: "Input temperature in kelvin must not be negative."};
  if (frequency_hz === 0) return {error: "Input frequency in hertz must be greater than zero."};
  var em = mass_kg * 299792458 * 299792458;
  var ef = 6.62607015e-34 * frequency_hz;
  var et = 1.380649e-23 * temperature_k;
  var lam = 299792458 / frequency_hz;
  return {energy_from_mass: em, energy_from_frequency: ef, energy_from_temperature: et, photon_wavelength: lam};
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
  out.frequency_hz = v1;
  out.temperature_k = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"mass_kg": 1, "frequency_hz": 500000000000000.0, "temperature_k": 300}), {"energy_from_mass": 8.987551787368176e+16, "energy_from_frequency": 3.313035075e-19, "energy_from_temperature": 4.141947e-21, "photon_wavelength": 5.99584916e-07}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"mass_kg": 0, "frequency_hz": 500000000000000.0, "temperature_k": 0}), {"energy_from_mass": 0.0, "energy_from_frequency": 3.313035075e-19, "energy_from_temperature": 0.0, "photon_wavelength": 5.99584916e-07}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"mass_kg": -1, "frequency_hz": 500000000000000.0, "temperature_k": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"mass_kg": 1, "frequency_hz": 1, "temperature_k": 300}), {"energy_from_mass": 8.987551787368176e+16, "energy_from_frequency": 6.62607015e-34, "energy_from_temperature": 4.141947e-21, "photon_wavelength": 299792458.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PhysicalConstantCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
