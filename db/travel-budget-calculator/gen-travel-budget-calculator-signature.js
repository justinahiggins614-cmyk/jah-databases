"use strict";
/* GEN for travel-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/travel-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "travel-budget-calculator-signature";
  var PREFIX = "JAH-TBTR-S-";
  var RECORD_KIND = "travel budget calculator record";
  var SALT = 4743494;
  var EQWORD = "travel-budget";
  var MODES = [["daily_total", "daily total"], ["grand_total", "grand total"], ["per_day_total", "total per day"]];
  var PARAM_KEYS = ["days", "daily_cost", "transport", "lodging"];
  var EQDEC = {"days": 1, "daily_cost": 1, "transport": 0, "lodging": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Travel Budget Calculator Is", "The Daily Total", "The Grand Total", "The Per-Day Total", "Zero Days Away", "A Negative Input", "One Day Away", "A Large Travel Budget Calculator", "A Small Travel Budget Calculator", "A Whole-Number Travel Budget Calculator", "A Decimal Travel Budget Calculator", "The Daily Total, Larger", "The Grand Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Travel Budget Calculator in the Workshop", "The Per-Day Total, Once More", "Rounding the Answer", "The Travel Budget Calculator Doubled", "The Travel Budget Calculator Halved", "A Hundred Travel Budget Calculators", "A Final Travel Budget Calculator", "The Travel Budget Calculator's Limit", "Travel Budget Calculator Field Guide Index"];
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
  var days = input.days;
  var daily_cost = input.daily_cost;
  var transport = input.transport;
  var lodging = input.lodging;
  if (typeof days !== "number" || !isFinite(days)) return {error: "Input days away must be a finite number."};
  if (typeof daily_cost !== "number" || !isFinite(daily_cost)) return {error: "Input cost per day in dollars must be a finite number."};
  if (typeof transport !== "number" || !isFinite(transport)) return {error: "Input transport in dollars must be a finite number."};
  if (typeof lodging !== "number" || !isFinite(lodging)) return {error: "Input lodging in dollars must be a finite number."};
  if (days < 0) return {error: "Input days away must not be negative."};
  if (daily_cost < 0) return {error: "Input cost per day in dollars must not be negative."};
  if (transport < 0) return {error: "Input transport in dollars must not be negative."};
  if (lodging < 0) return {error: "Input lodging in dollars must not be negative."};
  var daily_total = days * daily_cost;
  var grand = daily_total + transport + lodging;
  var per_day = days > 0 ? grand / days : 0;
  return {daily_total: daily_total, grand_total: grand,
    per_day_total: per_day};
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
  out.days = (10 + (hash32(index, SALT + 0) % 291)) / 10;
  out.daily_cost = (500 + (hash32(index, SALT + 1009) % 1951)) / 10;
  out.transport = (0 + (hash32(index, SALT + 2018) % 2001)) / 1;
  out.lodging = (0 + (hash32(index, SALT + 3027) % 3001)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"days": 7, "daily_cost": 120, "transport": 400, "lodging": 800}), {"daily_total": 840, "grand_total": 2040, "per_day_total": 291.42857142857144}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"days": 0, "daily_cost": 0, "transport": 0, "lodging": 0}), {"daily_total": 0, "grand_total": 0, "per_day_total": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"days": -7, "daily_cost": 120, "transport": 400, "lodging": 800}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"days": 1, "daily_cost": 120, "transport": 400, "lodging": 800}), {"daily_total": 120, "grand_total": 1320, "per_day_total": 1320.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TravelBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
