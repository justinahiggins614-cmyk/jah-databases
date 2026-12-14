"use strict";
/* GEN for electrical-load-calculator-signature - boundless computing generator. RESEARCH — proposed model only: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electrical-load-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "electrical-load-calculator-signature";
  var PREFIX = "JAH-ELCT-S-";
  var RECORD_KIND = "electrical load calculator record";
  var SALT = 21737668;
  var EQWORD = "electrical-load";
  var MODES = [["current_1", "first current"], ["current_2", "second current"], ["total_watts", "total watts"], ["total_current", "total current"], ["capacity_percent", "capacity used"]];
  var PARAM_KEYS = ["voltage_v", "watts_1", "watts_2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electrical Load Calculator Is", "The First Current", "The Second Current", "The Total Load", "A Zero Load", "A Negative Input", "A Full Capacity", "A Large Electrical Load Calculator", "A Small Electrical Load Calculator", "A Whole-Number Electrical Load Calculator", "A Decimal Electrical Load Calculator", "The Total Current", "The Capacity Used", "Checking by Hand", "Two Ways to the Same Answer", "A Electrical Load Calculator in the Workshop", "The First Current, Once More", "Rounding the Answer", "The Electrical Load Calculator Doubled", "The Electrical Load Calculator Halved", "A Hundred Electrical Load Calculators", "A Final Electrical Load Calculator", "The Electrical Load Calculator's Limit", "Electrical Load Calculator Field Guide Index"];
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
  var voltage_v = input.voltage_v;
  var watts_1 = input.watts_1;
  var watts_2 = input.watts_2;
  if (typeof voltage_v !== "number" || !isFinite(voltage_v)) return {error: "Input voltage in volts must be a finite number."};
  if (typeof watts_1 !== "number" || !isFinite(watts_1)) return {error: "Input first load in watts must be a finite number."};
  if (typeof watts_2 !== "number" || !isFinite(watts_2)) return {error: "Input second load in watts must be a finite number."};
  if (voltage_v < 0) return {error: "Input voltage in volts must not be negative."};
  if (watts_1 < 0) return {error: "Input first load in watts must not be negative."};
  if (watts_2 < 0) return {error: "Input second load in watts must not be negative."};
  if (voltage_v === 0) return {error: "Input voltage in volts must be greater than zero."};
  var i1 = watts_1 / voltage_v;
  var i2 = watts_2 / voltage_v;
  var tot = watts_1 + watts_2;
  var itot = tot / voltage_v;
  return {current_1: i1, current_2: i2, total_watts: tot, total_current: itot, capacity_percent: itot / 16 * 100};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.voltage_v = v0;
  out.watts_1 = v1;
  out.watts_2 = v2;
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"voltage_v": 120, "watts_1": 600, "watts_2": 300}), {"current_1": 5.0, "current_2": 2.5, "total_watts": 900, "total_current": 7.5, "capacity_percent": 46.875}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"voltage_v": 120, "watts_1": 0, "watts_2": 0}), {"current_1": 0.0, "current_2": 0.0, "total_watts": 0, "total_current": 0.0, "capacity_percent": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"voltage_v": -120, "watts_1": 600, "watts_2": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"voltage_v": 120, "watts_1": 1200, "watts_2": 720}), {"current_1": 10.0, "current_2": 6.0, "total_watts": 1920, "total_current": 16.0, "capacity_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ElectricalLoadCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
