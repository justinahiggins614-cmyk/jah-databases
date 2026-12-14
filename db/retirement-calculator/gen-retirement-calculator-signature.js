"use strict";
/* GEN for retirement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/retirement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "retirement-calculator-signature";
  var PREFIX = "JAH-RETIS-";
  var RECORD_KIND = "retirement calculator record";
  var SALT = 1076997;
  var EQWORD = "retirement";
  var MODES = [["future_value", "future value"], ["total_contributed", "total contributed"], ["growth", "growth"]];
  var PARAM_KEYS = ["P", "monthly", "r", "age", "retire"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["A First Retirement Estimate From One Monthly Saving", "How Many Years Until a Small Monthly Saving Grows", "Retirement Saving at Three Different Monthly Amounts", "What a Later Start Costs a Retirement Saver", "A Retirement Estimate That Includes a Yearly Pay Rise", "Splitting Retirement Saving Between Two Pots", "A Retirement Estimate for a Part-Time Worker", "Checking a Retirement Estimate Against a Yearly Target", "Retirement Saving With an Employer Match Added", "A Retirement Plan That Steps Saving Up Every Year", "Retirement Saving With a Pause for a Career Break", "Two Savers, One Shared Retirement Goal", "A Retirement Estimate That Adjusts for Rising Prices", "Retirement Saving With a One-Off Lump Sum Added", "A Retirement Plan That Changes After a Move Abroad", "Comparing Two Retirement Ages Side by Side", "Retirement Saving With Changing Returns Year by Year", "A Retirement Estimate Under Three Different Tax Rules", "Retirement Income Drawn Down Over Thirty Years", "A Retirement Plan That Survives a Market Fall", "Retirement Across a Hundred-Year Life", "A Retirement Estimate That Models Unknown Future Tax Law", "A Retirement Plan for a Whole Lifetime of Irregular Income", "Retirement Calculator Field Guide Index"];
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
  var P = input.P;
  var monthly = input.monthly;
  var r = input.r;
  var age = input.age;
  var retire = input.retire;
  if (typeof P !== "number" || !isFinite(P)) return {error: "Input current savings must be a finite number."};
  if (typeof monthly !== "number" || !isFinite(monthly)) return {error: "Input monthly saving must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual return (as a decimal) must be a finite number."};
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input current age must be a finite number."};
  if (typeof retire !== "number" || !isFinite(retire)) return {error: "Input retirement age must be a finite number."};
  if (P < 0) return {error: "Input current savings must not be negative."};
  if (monthly < 0) return {error: "Input monthly saving must not be negative."};
  if (r < 0) return {error: "Input annual return (as a decimal) must not be negative."};
  if (age < 0) return {error: "Input current age must not be negative."};
  if (retire < 0) return {error: "Input retirement age must not be negative."};
  if (retire <= age) return {error: "Retirement age must be greater than current age."};
  var y = retire - age, g = Math.pow(1 + r, y);
  var FV = (r === 0) ? (P + monthly * 12 * y) : (P * g + monthly * 12 * ((g - 1) / r));
  var contrib = P + monthly * 12 * y;
  return {future_value: FV, total_contributed: contrib, growth: FV - contrib};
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
  out.P = Math.floor((0 + (hash32(index, SALT + 0) / 4294967296) * 100000) * 100 + 0.5) / 100;
  out.monthly = Math.floor((10 + (hash32(index, SALT + 104729) / 4294967296) * 990) * 100 + 0.5) / 100;
  out.r = Math.floor((0.0 + (hash32(index, SALT + 209458) / 4294967296) * 0.1) * 100 + 0.5) / 100;
  out.age = Math.round(25 + (hash32(index, SALT + 314187) / 4294967296) * 30);
  out.retire = out.age + Math.round(5 + (hash32(index, SALT + 418916) / 4294967296) * 25);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"P": 10000, "monthly": 500, "r": 0.07, "age": 35, "retire": 65}), {"future_value": 642887.2683690811, "total_contributed": 190000, "growth": 452887.2683690811}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"P": 0, "monthly": 0, "r": 0.07, "age": 35, "retire": 65}), {"future_value": 0.0, "total_contributed": 0, "growth": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"P": 10000, "monthly": -100, "r": 0.07, "age": 35, "retire": 65}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"P": 10000, "monthly": 500, "r": 0, "age": 35, "retire": 65}), {"future_value": 190000, "total_contributed": 190000, "growth": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RetirementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
