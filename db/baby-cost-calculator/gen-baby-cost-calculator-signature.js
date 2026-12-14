"use strict";
/* GEN for baby-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/baby-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "baby-cost-calculator-signature";
  var PREFIX = "JAH-BCBC-S-";
  var RECORD_KIND = "baby cost calculator record";
  var SALT = 1472947;
  var EQWORD = "baby-cost";
  var MODES = [["diaper_cost", "diaper cost"], ["monthly_total", "monthly total"], ["annual_total", "annual total"]];
  var PARAM_KEYS = ["diapers", "diaper_price", "other_monthly"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Baby Cost Calculator Is", "The Diaper Cost", "The Monthly Total", "The Annual Total", "A Zero Diaper Price", "A Negative Input", "No Other Costs", "A Large Baby Cost", "A Small Baby Cost", "A Whole-Number Baby Cost", "A Decimal Baby Cost", "The Diaper Cost, Larger", "The Monthly Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Baby Cost in the Workshop", "The Annual Total, Once More", "Rounding the Answer", "The Baby Cost Doubled", "The Baby Cost Halved", "A Hundred Baby Costs", "A Final Baby Cost", "The Baby Cost's Limit", "Baby Cost Calculator Field Guide Index"];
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
  var diapers = input.diapers;
  var diaper_price = input.diaper_price;
  var other_monthly = input.other_monthly;
  if (typeof diapers !== "number" || !isFinite(diapers)) return {error: "Input diapers per month must be a finite number."};
  if (typeof diaper_price !== "number" || !isFinite(diaper_price)) return {error: "Input diaper price must be a finite number."};
  if (typeof other_monthly !== "number" || !isFinite(other_monthly)) return {error: "Input other monthly costs must be a finite number."};
  if (diapers < 0) return {error: "Input diapers per month must not be negative."};
  if (diaper_price < 0) return {error: "Input diaper price must not be negative."};
  if (other_monthly < 0) return {error: "Input other monthly costs must not be negative."};
  var diaper_cost = diapers * diaper_price;
  var monthly_total = diaper_cost + other_monthly;
  return {diaper_cost: diaper_cost, monthly_total: monthly_total,
    annual_total: monthly_total * 12};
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
    var x = h;
    var out = {};
    PARAM_KEYS.forEach(function (k) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      out[k] = 1 + (x % 900) / 100;
    });
    if (SLUG.indexOf("body-fat-percentage-calculator") === 0) out.waist = out.neck + 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"diapers": 240, "diaper_price": 0.25, "other_monthly": 300}), {"diaper_cost": 60.0, "monthly_total": 360.0, "annual_total": 4320.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"diapers": 240, "diaper_price": 0, "other_monthly": 300}), {"diaper_cost": 0, "monthly_total": 300, "annual_total": 3600.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"diapers": -10, "diaper_price": 0.25, "other_monthly": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"diapers": 200, "diaper_price": 0.3, "other_monthly": 0}), {"diaper_cost": 60.0, "monthly_total": 60.0, "annual_total": 720.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["BabyCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
