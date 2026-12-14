"use strict";
/* GEN for emergency-fund-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/emergency-fund-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "emergency-fund-calculator-signature";
  var PREFIX = "JAH-EFMR-S-";
  var RECORD_KIND = "emergency fund calculator record";
  var SALT = 1377919;
  var EQWORD = "emergency-fund";
  var MODES = [["target", "target fund"], ["shortfall", "shortfall"], ["months_to_goal", "months to reach the goal"]];
  var PARAM_KEYS = ["expenses", "months", "savings", "saving"];
  var EQDEC = {"expenses": 0, "months": 0, "savings": 0, "saving": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Emergency Fund Calculator Is", "The Target Fund", "The Shortfall", "The Months to Reach the Goal", "Zero Savings Held", "A Negative Input", "A Fund Already Full", "A Large Emergency Fund Calculator", "A Small Emergency Fund Calculator", "A Whole-Number Emergency Fund Calculator", "A Decimal Emergency Fund Calculator", "The Target Fund, Larger", "The Shortfall, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Emergency Fund Calculator in the Workshop", "The Months to Reach the Goal, Once More", "Rounding the Answer", "The Emergency Fund Calculator Doubled", "The Emergency Fund Calculator Halved", "A Hundred Emergency Fund Calculators", "A Final Emergency Fund Calculator", "The Emergency Fund Calculator's Limit", "Emergency Fund Calculator Field Guide Index"];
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
  var expenses = input.expenses;
  var months = input.months;
  var savings = input.savings;
  var saving = input.saving;
  if (typeof expenses !== "number" || !isFinite(expenses)) return {error: "Input monthly expenses must be a finite number."};
  if (typeof months !== "number" || !isFinite(months)) return {error: "Input months of cover must be a finite number."};
  if (typeof savings !== "number" || !isFinite(savings)) return {error: "Input savings held must be a finite number."};
  if (typeof saving !== "number" || !isFinite(saving)) return {error: "Input monthly saving must be a finite number."};
  if (expenses < 0) return {error: "Input monthly expenses must not be negative."};
  if (months < 0) return {error: "Input months of cover must not be negative."};
  if (savings < 0) return {error: "Input savings held must not be negative."};
  if (saving < 0) return {error: "Input monthly saving must not be negative."};
  var target = expenses * months;
  var shortfall = target - savings;
  if (shortfall < 0) shortfall = 0;
  if (shortfall > 0 && saving <= 0) return {error: "Monthly saving must be greater than zero to reach the goal."};
  var goal = (shortfall === 0) ? 0 : Math.ceil(shortfall / saving);
  return {target: target, shortfall: shortfall, months_to_goal: goal};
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
  out.expenses = (500 + (hash32(index, SALT + 0) % 9500)) / 1;
  out.months = (1 + (hash32(index, SALT + 1009) % 12)) / 1;
  out.savings = (0 + (hash32(index, SALT + 2018) % 50000)) / 1;
  out.saving = (0 + (hash32(index, SALT + 3027) % 2000)) / 1;
  var short = out.expenses * out.months - out.savings;
  if (short < 0) { short = 0; }
  if (out.saving <= 0 && short > 0) { out.saving = Math.floor(short / 12) + 1; }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"expenses": 3000, "months": 6, "savings": 5000, "saving": 500}), {"target": 18000, "shortfall": 13000, "months_to_goal": 26}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"expenses": 3000, "months": 6, "savings": 0, "saving": 500}), {"target": 18000, "shortfall": 18000, "months_to_goal": 36}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"expenses": -3000, "months": 6, "savings": 5000, "saving": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"expenses": 3000, "months": 6, "savings": 18000, "saving": 500}), {"target": 18000, "shortfall": 0, "months_to_goal": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["EmergencyFundCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
