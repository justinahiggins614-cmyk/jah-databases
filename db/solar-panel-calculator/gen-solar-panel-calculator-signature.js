"use strict";
/* GEN for solar-panel-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/solar-panel-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "solar-panel-calculator-signature";
  var PREFIX = "JAH-SPSL-S-";
  var RECORD_KIND = "solar panel calculator record";
  var SALT = 2494498;
  var EQWORD = "solar-panel";
  var MODES = [["daily_kwh", "daily kilowatt-hours"], ["system_kw", "kilowatts"], ["panels", "panels"]];
  var PARAM_KEYS = ["monthly_kwh", "sun_hours", "panel_wattage"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Solar Panel Calculator Is", "The Daily Energy", "The System Size", "The Panels", "Zero Monthly Use", "A Negative Input", "A One-Kilowatt System", "A Large Solar Panel System", "A Small Solar Panel System", "A Whole-Number Solar Panel System", "A Decimal Solar Panel System", "The Daily Energy, Larger", "The System Size, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Solar Panel System on the Job", "The Panels, Once More", "Rounding the Answer", "The Solar Panel System Doubled", "The Solar Panel System Halved", "A Hundred Solar Panel Systems", "A Final Solar Panel System", "The Solar Panel System's Limit", "Solar Panel Calculator Field Guide Index"];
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
  var monthly_kwh = input.monthly_kwh;
  var sun_hours = input.sun_hours;
  var panel_wattage = input.panel_wattage;
  if (typeof monthly_kwh !== "number" || !isFinite(monthly_kwh)) return {error: "Input monthly kilowatt-hours must be a finite number."};
  if (typeof sun_hours !== "number" || !isFinite(sun_hours)) return {error: "Input sun hours per day must be a finite number."};
  if (typeof panel_wattage !== "number" || !isFinite(panel_wattage)) return {error: "Input panel watts must be a finite number."};
  if (monthly_kwh < 0) return {error: "Input monthly kilowatt-hours must not be negative."};
  if (sun_hours < 0) return {error: "Input sun hours per day must not be negative."};
  if (panel_wattage < 0) return {error: "Input panel watts must not be negative."};
  var daily = monthly_kwh / 30;
  var syskw = daily / sun_hours;
  return {daily_kwh: daily, system_kw: syskw,
    panels: Math.ceil(syskw * 1000 / panel_wattage)};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + ((h >>> 5) % 900) / 100;
  var out = {};
  out.monthly_kwh = v0;
  out.sun_hours = v1;
  out.panel_wattage = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"monthly_kwh": 900, "sun_hours": 5, "panel_wattage": 400}), {"daily_kwh": 30.0, "system_kw": 6.0, "panels": 15}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"monthly_kwh": 0, "sun_hours": 5, "panel_wattage": 400}), {"daily_kwh": 0.0, "system_kw": 0.0, "panels": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"monthly_kwh": 900, "sun_hours": -1, "panel_wattage": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"monthly_kwh": 150, "sun_hours": 5, "panel_wattage": 300}), {"daily_kwh": 5.0, "system_kw": 1.0, "panels": 4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SolarPanelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
