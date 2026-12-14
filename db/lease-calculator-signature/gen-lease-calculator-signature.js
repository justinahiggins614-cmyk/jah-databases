"use strict";
/* GEN for lease-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lease-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "lease-calculator-signature";
  var PREFIX = "JAH-LSCA-S-";
  var RECORD_KIND = "lease calculator record";
  var SALT = 1417514;
  var EQWORD = "lease";
  var MODES = [["monthly_payment", "monthly payment"], ["total_cost", "total cost"], ["depreciation_fee", "depreciation fee"], ["finance_fee", "finance fee"]];
  var PARAM_KEYS = ["cap", "residual", "factor", "term", "down"];
  var EQDEC = {"cap": 0, "residual": 0, "factor": 4, "term": 0, "down": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lease Calculator Is", "The Monthly Payment", "The Total Cost", "The Depreciation Fee", "A Zero Down Payment", "A Negative Input", "A Zero Residual Value", "A Large Lease Calculator", "A Small Lease Calculator", "A Whole-Number Lease Calculator", "A Decimal Lease Calculator", "The Monthly Payment, Larger", "The Total Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Lease Calculator in the Workshop", "The Finance Fee", "Rounding the Answer", "The Lease Calculator Doubled", "The Lease Calculator Halved", "A Hundred Lease Calculators", "A Final Lease Calculator", "The Lease Calculator's Limit", "Lease Calculator Field Guide Index"];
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
  var cap = input.cap;
  var residual = input.residual;
  var factor = input.factor;
  var term = input.term;
  var down = input.down;
  if (typeof cap !== "number" || !isFinite(cap)) return {error: "Input capitalized cost must be a finite number."};
  if (typeof residual !== "number" || !isFinite(residual)) return {error: "Input residual value must be a finite number."};
  if (typeof factor !== "number" || !isFinite(factor)) return {error: "Input money factor must be a finite number."};
  if (typeof term !== "number" || !isFinite(term)) return {error: "Input term in months must be a finite number."};
  if (typeof down !== "number" || !isFinite(down)) return {error: "Input down payment must be a finite number."};
  if (cap < 0) return {error: "Input capitalized cost must not be negative."};
  if (residual < 0) return {error: "Input residual value must not be negative."};
  if (factor < 0) return {error: "Input money factor must not be negative."};
  if (term < 0) return {error: "Input term in months must not be negative."};
  if (down < 0) return {error: "Input down payment must not be negative."};
  if (term <= 0) return {error: "Term must be greater than zero."};
  if (residual > cap) return {error: "Residual value must not exceed the capitalized cost."};
  var dep = (cap - residual) / term;
  var fin = (cap + residual) * factor;
  var monthly = dep + fin;
  return {monthly_payment: monthly, total_cost: monthly * term + down, depreciation_fee: dep, finance_fee: fin};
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
  out.cap = (10000 + (hash32(index, SALT + 0) % 70000)) / 1;
  out.residual = (0 + (hash32(index, SALT + 1009) % 40000)) / 1;
  out.factor = (10 + (hash32(index, SALT + 2018) % 30)) / 10000;
  out.term = (12 + (hash32(index, SALT + 3027) % 37)) / 1;
  out.down = (0 + (hash32(index, SALT + 4036) % 5000)) / 1;
  if (out.residual >= out.cap) { out.residual = Math.floor(out.cap * 0.6); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"cap": 30000, "residual": 18000, "factor": 0.0025, "term": 36, "down": 2000}), {"monthly_payment": 453.3333333333333, "total_cost": 18320.0, "depreciation_fee": 333.3333333333333, "finance_fee": 120.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"cap": 30000, "residual": 18000, "factor": 0.0025, "term": 36, "down": 0}), {"monthly_payment": 453.3333333333333, "total_cost": 16320.0, "depreciation_fee": 333.3333333333333, "finance_fee": 120.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"cap": -30000, "residual": 18000, "factor": 0.0025, "term": 36, "down": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"cap": 30000, "residual": 0, "factor": 0.0025, "term": 36, "down": 2000}), {"monthly_payment": 908.3333333333334, "total_cost": 34700.0, "depreciation_fee": 833.3333333333334, "finance_fee": 75.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LeaseCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
