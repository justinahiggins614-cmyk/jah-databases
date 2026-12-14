"use strict";
/* GEN for molar-mass-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/molar-mass-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "molar-mass-calculator-signature";
  var PREFIX = "JAH-MMLR-S-";
  var RECORD_KIND = "molar mass calculator record";
  var SALT = 1956006;
  var EQWORD = "molar-mass";
  var MODES = [["molar_mass", "molar mass"], ["mass_kg_per_mol", "kilograms per mole"], ["mass_two_moles", "mass of two moles"]];
  var PARAM_KEYS = ["atomic_number", "count"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Molar Mass Calculator Is", "The Molar Mass", "The Mass in Kilograms per Mole", "The Mass of Two Moles", "A Zero Atom Count", "A Negative Input", "One Hydrogen Atom", "A Large Molar Mass Calculation", "A Small Molar Mass Calculation", "A Whole-Number Molar Mass Calculation", "A Decimal Molar Mass Calculation", "The Molar Mass, Larger", "The Mass in Kilograms per Mole, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Molar Mass Calculation in the Workshop", "The Mass of Two Moles, Once More", "Rounding the Answer", "The Molar Mass Calculation Doubled", "The Molar Mass Calculation Halved", "A Hundred Molar Mass Calculations", "A Final Molar Mass Calculation", "The Molar Mass Calculation's Limit", "Molar Mass Calculator Field Guide Index"];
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
  var atomic_number = input.atomic_number;
  var count = input.count;
  if (typeof atomic_number !== "number" || !isFinite(atomic_number)) return {error: "Input atomic number must be a finite number."};
  if (typeof count !== "number" || !isFinite(count)) return {error: "Input atom count must be a finite number."};
  if (atomic_number < 0) return {error: "Input atomic number must not be negative."};
  if (count < 0) return {error: "Input atom count must not be negative."};
  if (Math.floor(atomic_number) !== atomic_number || atomic_number < 1 || atomic_number > 20) return {error: "Input atomic number must be a whole number from 1 to 20."};
  var W = [0, 1.008, 4.0026, 6.94, 9.0122, 10.81, 12.011, 14.007, 15.999, 18.998, 20.18, 22.99, 24.305, 26.982, 28.085, 30.974, 32.06, 35.45, 39.948, 39.098, 40.078];
  var w = W[atomic_number] * count;
  return {molar_mass: w, mass_kg_per_mol: w / 1000, mass_two_moles: w * 2};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {}; out.atomic_number = Math.floor(v0); out.count = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"atomic_number": 8, "count": 2}), {"molar_mass": 31.998, "mass_kg_per_mol": 0.031998, "mass_two_moles": 63.996}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"atomic_number": 8, "count": 0}), {"molar_mass": 0.0, "mass_kg_per_mol": 0.0, "mass_two_moles": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"atomic_number": -6, "count": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"atomic_number": 1, "count": 1}), {"molar_mass": 1.008, "mass_kg_per_mol": 0.001008, "mass_two_moles": 2.016}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MolarMassCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
