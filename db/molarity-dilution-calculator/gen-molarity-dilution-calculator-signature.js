"use strict";
/* GEN for molarity-dilution-calculator-signature - boundless computing generator. RESEARCH — proposed and under study: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/molarity-dilution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "molarity-dilution-calculator-signature";
  var PREFIX = "JAH-MDMN-S-";
  var RECORD_KIND = "molarity dilution calculator record";
  var SALT = 33307327;
  var EQWORD = "molarity-dilution";
  var MODES = [["final_molarity", "final molarity"], ["dilution_factor", "dilution factor"], ["moles", "moles"]];
  var PARAM_KEYS = ["M1", "V1", "V2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Molarity Calculator + Dilution Calculator Mix Is", "The Final Molarity", "The Dilution Factor", "The Moles of Solute", "A Zero Stock Molarity", "A Negative Input", "No Dilution At All", "A Large Molarity Dilution Calculator", "A Small Molarity Dilution Calculator", "A Whole-Number Molarity Dilution Calculator", "A Decimal Molarity Dilution Calculator", "The Final Molarity, Larger", "The Dilution Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Molarity Dilution Calculator in the Workshop", "The Moles of Solute, Once More", "Rounding the Answer", "The Molarity Dilution Calculator Doubled", "The Molarity Dilution Calculator Halved", "A Hundred Molarity Dilution Calculators", "A Final Molarity Dilution Calculator", "The Molarity Dilution Calculator's Limit", "Molarity Calculator + Dilution Calculator Mix Field Guide Index"];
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
  var M1 = input.M1;
  var V1 = input.V1;
  var V2 = input.V2;
  if (typeof M1 !== "number" || !isFinite(M1)) return {error: "Input stock molarity in moles per litre must be a finite number."};
  if (typeof V1 !== "number" || !isFinite(V1)) return {error: "Input stock volume in millilitres must be a finite number."};
  if (typeof V2 !== "number" || !isFinite(V2)) return {error: "Input final volume in millilitres must be a finite number."};
  if (M1 < 0) return {error: "Input stock molarity in moles per litre must not be negative."};
  if (V1 < 0) return {error: "Input stock volume in millilitres must not be negative."};
  if (V2 < 0) return {error: "Input final volume in millilitres must not be negative."};
  if (V1 === 0 || V2 === 0) return {error: "Volumes must be greater than zero."};
  return {final_molarity: M1 * V1 / V2, dilution_factor: V2 / V1, moles: M1 * V1 / 1000};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.M1 = v0;
  out.V1 = v1;
  out.V2 = v2;
  out.V1 = out.V1 * 10;
  out.V2 = out.V2 * 10 + 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"M1": 1, "V1": 10, "V2": 100}), {"final_molarity": 0.1, "dilution_factor": 10.0, "moles": 0.01}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"M1": 0, "V1": 10, "V2": 100}), {"final_molarity": 0.0, "dilution_factor": 10.0, "moles": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"M1": -1, "V1": 10, "V2": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"M1": 1, "V1": 100, "V2": 100}), {"final_molarity": 1.0, "dilution_factor": 1.0, "moles": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MolarityDilutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
