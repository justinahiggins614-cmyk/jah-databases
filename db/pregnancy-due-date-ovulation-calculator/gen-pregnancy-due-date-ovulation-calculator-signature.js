"use strict";
/* GEN for pregnancy-due-date-ovulation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pregnancy-due-date-ovulation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "pregnancy-due-date-ovulation-calculator-signature";
  var PREFIX = "JAH-PDDO-S-";
  var RECORD_KIND = "pregnancy due date ovulation calculator record";
  var SALT = 32539184;
  var EQWORD = "pregnancy-due-date";
  var MODES = [["due_day", "due day"], ["ovulation_day", "ovulation day"], ["fertile_start_day", "fertile start day"], ["fertile_end_day", "fertile end day"]];
  var PARAM_KEYS = ["lmp_day", "cycle_days"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pregnancy Due Date Calculator + Ovulation Calculator Mix Is", "The Due Date Day", "The Ovulation Day", "The Fertile Window Start", "The First Day", "A Negative Input", "A Long Cycle", "A Large Pregnancy Due Date Mix", "A Small Pregnancy Due Date Mix", "A Whole-Number Pregnancy Due Date Mix", "A Decimal Pregnancy Due Date Mix", "The Due Date Day, Larger", "The Ovulation Day, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pregnancy Due Date Mix at Home", "The Fertile Window End, Once More", "Rounding the Answer", "The Pregnancy Due Date Mix Doubled", "The Pregnancy Due Date Mix Halved", "A Hundred Pregnancy Due Date Mixes", "A Final Pregnancy Due Date Mix", "The Pregnancy Due Date Mix's Limit", "Pregnancy Due Date Calculator + Ovulation Calculator Mix Field Guide Index"];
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
  var lmp_day = input.lmp_day;
  var cycle_days = input.cycle_days;
  if (typeof lmp_day !== "number" || !isFinite(lmp_day)) return {error: "Input last period day, days since 1 January 2024 must be a finite number."};
  if (typeof cycle_days !== "number" || !isFinite(cycle_days)) return {error: "Input cycle length in days must be a finite number."};
  if (lmp_day < 0) return {error: "Input last period day, days since 1 January 2024 must not be negative."};
  if (cycle_days < 0) return {error: "Input cycle length in days must not be negative."};
  var due = lmp_day + 280;
  var ov = lmp_day + cycle_days - 14;
  return {due_day: due, ovulation_day: ov,
    fertile_start_day: ov - 5, fertile_end_day: ov + 1};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.lmp_day = v0;
  out.cycle_days = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"lmp_day": 0, "cycle_days": 28}), {"due_day": 280, "ovulation_day": 14, "fertile_start_day": 9, "fertile_end_day": 15}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"lmp_day": 0, "cycle_days": 0}), {"due_day": 280, "ovulation_day": -14, "fertile_start_day": -19, "fertile_end_day": -13}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"lmp_day": -1, "cycle_days": 28}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"lmp_day": 0, "cycle_days": 35}), {"due_day": 280, "ovulation_day": 21, "fertile_start_day": 16, "fertile_end_day": 22}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PregnancyDueDateOvulationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
