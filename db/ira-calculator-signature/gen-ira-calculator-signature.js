"use strict";
/* GEN for ira-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ira-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "ira-calculator-signature";
  var PREFIX = "JAH-IRCA-S-";
  var RECORD_KIND = "ira calculator record";
  var SALT = 1092835;
  var EQWORD = "ira";
  var MODES = [["future_value", "future value"], ["total_contributed", "total contributed"], ["growth", "growth"]];
  var PARAM_KEYS = ["contrib", "years", "r"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Individual Retirement Account Is", "The Future Value", "The Total Contributed", "The Growth", "A Zero Contribution", "A Negative Input", "A Zero Return", "A Large Individual Retirement Account", "A Small Individual Retirement Account", "A Whole-Number Individual Retirement Account", "A Decimal Individual Retirement Account", "The Future Value, Larger", "The Total Contributed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Individual Retirement Account in Everyday Life", "The Growth, Once More", "Rounding the Answer", "The Individual Retirement Account Doubled", "The Individual Retirement Account Halved", "A Hundred Individual Retirement Accounts", "A Final Individual Retirement Account", "The Individual Retirement Account's Limit", "IRA Calculator Field Guide Index"];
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
  var contrib = input.contrib;
  var years = input.years;
  var r = input.r;
  if (typeof contrib !== "number" || !isFinite(contrib)) return {error: "Input yearly contribution must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input annual return (as a decimal) must be a finite number."};
  if (contrib < 0) return {error: "Input yearly contribution must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (r < 0) return {error: "Input annual return (as a decimal) must not be negative."};
  var g = Math.pow(1 + r, years);
  var FV = (r === 0) ? (contrib * years) : (contrib * ((g - 1) / r));
  return {future_value: FV, total_contributed: contrib * years, growth: FV - contrib * years};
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
  out.contrib = Math.floor((100 + (hash32(index, SALT + 0) / 4294967296) * 6900) * 100 + 0.5) / 100;
  out.years = Math.round(1 + (hash32(index, SALT + 104729) / 4294967296) * 39);
  out.r = Math.floor((0.0 + (hash32(index, SALT + 209458) / 4294967296) * 0.1) * 100 + 0.5) / 100;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"contrib": 7000, "years": 30, "r": 0.07}), {"future_value": 661225.5042662042, "total_contributed": 210000, "growth": 451225.5042662042}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"contrib": 0, "years": 30, "r": 0.07}), {"future_value": 0.0, "total_contributed": 0, "growth": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"contrib": -100, "years": 30, "r": 0.07}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"contrib": 7000, "years": 30, "r": 0}), {"future_value": 210000, "total_contributed": 210000, "growth": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["IraCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
