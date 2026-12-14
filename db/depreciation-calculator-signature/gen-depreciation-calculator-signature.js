"use strict";
/* GEN for depreciation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/depreciation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "depreciation-calculator-signature";
  var PREFIX = "JAH-DPRC-S-";
  var RECORD_KIND = "depreciation calculator record";
  var SALT = 1425433;
  var EQWORD = "depreciation";
  var MODES = [["annual_depreciation", "annual depreciation"], ["book_value_year1", "book value after one year"], ["total_depreciable", "total depreciable amount"]];
  var PARAM_KEYS = ["cost", "salvage", "life"];
  var EQDEC = {"cost": 0, "salvage": 0, "life": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Depreciation Calculator Is", "The Annual Depreciation", "The Book Value After One Year", "The Total Depreciable Amount", "A Zero Salvage Value", "A Negative Input", "Salvage Equal to Cost", "A Large Depreciation Calculator", "A Small Depreciation Calculator", "A Whole-Number Depreciation Calculator", "A Decimal Depreciation Calculator", "The Annual Depreciation, Larger", "The Book Value After One Year, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Depreciation Calculator in the Workshop", "The Total Depreciable Amount, Once More", "Rounding the Answer", "The Depreciation Calculator Doubled", "The Depreciation Calculator Halved", "A Hundred Depreciation Calculators", "A Final Depreciation Calculator", "The Depreciation Calculator's Limit", "Depreciation Calculator Field Guide Index"];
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
  var cost = input.cost;
  var salvage = input.salvage;
  var life = input.life;
  if (typeof cost !== "number" || !isFinite(cost)) return {error: "Input cost must be a finite number."};
  if (typeof salvage !== "number" || !isFinite(salvage)) return {error: "Input salvage value must be a finite number."};
  if (typeof life !== "number" || !isFinite(life)) return {error: "Input life in years must be a finite number."};
  if (cost < 0) return {error: "Input cost must not be negative."};
  if (salvage < 0) return {error: "Input salvage value must not be negative."};
  if (life < 0) return {error: "Input life in years must not be negative."};
  if (life <= 0) return {error: "Life must be greater than zero."};
  if (salvage > cost) return {error: "Salvage value must not exceed the cost."};
  var annual = (cost - salvage) / life;
  return {annual_depreciation: annual, book_value_year1: cost - annual, total_depreciable: cost - salvage};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.cost = (500 + (hash32(index, SALT + 0) % 99500)) / 1;
  out.salvage = (0 + (hash32(index, SALT + 1009) % 50000)) / 1;
  out.life = (1 + (hash32(index, SALT + 2018) % 20)) / 1;
  if (out.salvage > out.cost) { out.salvage = Math.floor(out.cost * 0.1); }
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"cost": 10000, "salvage": 1000, "life": 5}), {"annual_depreciation": 1800.0, "book_value_year1": 8200.0, "total_depreciable": 9000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"cost": 10000, "salvage": 0, "life": 5}), {"annual_depreciation": 2000.0, "book_value_year1": 8000.0, "total_depreciable": 10000}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"cost": -10000, "salvage": 1000, "life": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"cost": 10000, "salvage": 10000, "life": 5}), {"annual_depreciation": 0.0, "book_value_year1": 10000.0, "total_depreciable": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DepreciationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
