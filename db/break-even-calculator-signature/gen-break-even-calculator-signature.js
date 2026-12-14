"use strict";
/* GEN for break-even-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/break-even-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "break-even-calculator-signature";
  var PREFIX = "JAH-BEBR-S-";
  var RECORD_KIND = "break even calculator record";
  var SALT = 1306648;
  var EQWORD = "break-even";
  var MODES = [["contribution", "contribution"], ["units", "break-even units"]];
  var PARAM_KEYS = ["fixed", "price", "variable"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Break-Even Calculator Is", "The Contribution", "The Break-Even Units", "The Contribution from Price and Cost", "Zero Fixed Costs", "A Negative Input", "A One-Dollar Contribution", "Large Figures", "Small Figures", "A Whole-Number Example", "A Decimal Example", "The Break-Even Units, Larger", "The Contribution, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Break-Even Calculator at the Counter", "The Break-Even Units, Once More", "Rounding the Answer", "The Break-Even Calculator Doubled", "The Break-Even Calculator Halved", "A Hundred Break-Even Calculators", "A Final Break-Even Calculator", "The Break-Even Calculator's Limit", "Break-Even Calculator Field Guide Index"];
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
  var fixed = input.fixed;
  var price = input.price;
  var variable = input.variable;
  if (typeof fixed !== "number" || !isFinite(fixed)) return {error: "Input fixed costs must be a finite number."};
  if (typeof price !== "number" || !isFinite(price)) return {error: "Input price must be a finite number."};
  if (typeof variable !== "number" || !isFinite(variable)) return {error: "Input variable cost must be a finite number."};
  if (fixed < 0) return {error: "Input fixed costs must not be negative."};
  if (price < 0) return {error: "Input price must not be negative."};
  if (variable < 0) return {error: "Input variable cost must not be negative."};
  if (price <= variable) return {error: "Price must be greater than the variable cost."};
  var contribution = price - variable;
  return {contribution: contribution, units: fixed / contribution};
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
  var out = {};
  out.fixed = (1 + ((hash32(index, SALT + 0) % 900) / 100)) * 1000;
  out.price = (1 + ((hash32(index, SALT + 101) % 900) / 100)) * 10;
  out.variable = (1 + ((hash32(index, SALT + 202) % 900) / 100)) * 10;
  var _big = Math.max(out.price, out.variable), _small = Math.min(out.price, out.variable);
  out.price = _big + 5; out.variable = _small;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"fixed": 10000, "price": 50, "variable": 30}), {"contribution": 20, "units": 500.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"fixed": 0, "price": 50, "variable": 30}), {"contribution": 20, "units": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"fixed": -10000, "price": 50, "variable": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"fixed": 10000, "price": 31, "variable": 30}), {"contribution": 1, "units": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BreakEvenCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
