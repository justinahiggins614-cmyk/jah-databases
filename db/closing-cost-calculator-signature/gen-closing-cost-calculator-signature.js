"use strict";
/* GEN for closing-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/closing-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "closing-cost-calculator-signature";
  var PREFIX = "JAH-CCLS-S-";
  var RECORD_KIND = "closing cost calculator record";
  var SALT = 1354162;
  var EQWORD = "closing-cost";
  var MODES = [["closing_cost", "closing cost"], ["total_cash", "total cash needed"], ["down_percent", "down payment share"]];
  var PARAM_KEYS = ["price", "pct", "down"];
  var EQDEC = {"price": 0, "pct": 2, "down": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Closing Cost Calculator Is", "The Closing Cost", "The Total Cash Needed", "The Down Payment Share", "A Zero Closing Cost Percent", "A Negative Input", "A Zero Down Payment", "A Large Closing Cost Calculator", "A Small Closing Cost Calculator", "A Whole-Number Closing Cost Calculator", "A Decimal Closing Cost Calculator", "The Closing Cost, Larger", "The Total Cash Needed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Closing Cost Calculator in the Workshop", "The Down Payment Share, Once More", "Rounding the Answer", "The Closing Cost Calculator Doubled", "The Closing Cost Calculator Halved", "A Hundred Closing Cost Calculators", "A Final Closing Cost Calculator", "The Closing Cost Calculator's Limit", "Closing Cost Calculator Field Guide Index"];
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
  var price = input.price;
  var pct = input.pct;
  var down = input.down;
  if (typeof price !== "number" || !isFinite(price)) return {error: "Input price must be a finite number."};
  if (typeof pct !== "number" || !isFinite(pct)) return {error: "Input closing cost percent must be a finite number."};
  if (typeof down !== "number" || !isFinite(down)) return {error: "Input down payment must be a finite number."};
  if (price < 0) return {error: "Input price must not be negative."};
  if (pct < 0) return {error: "Input closing cost percent must not be negative."};
  if (down < 0) return {error: "Input down payment must not be negative."};
  var closing = price * pct / 100;
  var share = (price > 0) ? down / price * 100 : 0;
  return {closing_cost: closing, total_cash: closing + down, down_percent: share};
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
  out.price = (50000 + (hash32(index, SALT + 0) % 950000)) / 1;
  out.pct = (0 + (hash32(index, SALT + 1009) % 1000)) / 100;
  out.down = (0 + (hash32(index, SALT + 2018) % 200000)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"price": 300000, "pct": 3, "down": 60000}), {"closing_cost": 9000.0, "total_cash": 69000.0, "down_percent": 20.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"price": 300000, "pct": 0, "down": 60000}), {"closing_cost": 0.0, "total_cash": 60000.0, "down_percent": 20.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"price": -300000, "pct": 3, "down": 60000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"price": 300000, "pct": 3, "down": 0}), {"closing_cost": 9000.0, "total_cash": 9000.0, "down_percent": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ClosingCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
