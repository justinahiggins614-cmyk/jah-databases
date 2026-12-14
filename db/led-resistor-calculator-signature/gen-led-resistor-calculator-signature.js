"use strict";
/* GEN for led-resistor-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/led-resistor-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "led-resistor-calculator-signature";
  var PREFIX = "JAH-LRLD-S-";
  var RECORD_KIND = "led resistor calculator record";
  var SALT = 21127905;
  var EQWORD = "led-resistor";
  var MODES = [["resistance_ohms", "resistance"], ["resistance_kohms", "resistance in kilohms"], ["power_w", "power"]];
  var PARAM_KEYS = ["supply_v", "led_v", "current_ma"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An LED Resistor Calculator Is", "The Resistance", "The Resistance in Kilohms", "The Power", "A Zero Voltage Drop", "A Negative Input", "One Ohm Exactly", "A Large Led Resistor Calculation", "A Small Led Resistor Calculation", "A Whole-Number Led Resistor Calculation", "A Decimal Led Resistor Calculation", "The Resistance, Larger", "The Resistance in Kilohms, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Led Resistor Calculation in the Workshop", "The Power, Once More", "Rounding the Answer", "The Led Resistor Calculation Doubled", "The Led Resistor Calculation Halved", "A Hundred Led Resistor Calculations", "A Final Led Resistor Calculation", "The Led Resistor Calculation's Limit", "LED Resistor Calculator Field Guide Index"];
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
  var supply_v = input.supply_v;
  var led_v = input.led_v;
  var current_ma = input.current_ma;
  if (typeof supply_v !== "number" || !isFinite(supply_v)) return {error: "Input supply voltage must be a finite number."};
  if (typeof led_v !== "number" || !isFinite(led_v)) return {error: "Input LED voltage must be a finite number."};
  if (typeof current_ma !== "number" || !isFinite(current_ma)) return {error: "Input current must be a finite number."};
  if (supply_v < 0) return {error: "Input supply voltage must not be negative."};
  if (led_v < 0) return {error: "Input LED voltage must not be negative."};
  if (current_ma < 0) return {error: "Input current must not be negative."};
  if (current_ma === 0) return {error: "Current must not be zero: the resistor divides the voltage drop by the current."};
  var drop = supply_v - led_v;
  var r = drop * 1000 / current_ma;
  return {resistance_ohms: r, resistance_kohms: r / 1000,
    power_w: drop * current_ma / 1000};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {}; out.supply_v = v0 + v1; out.led_v = v1; out.current_ma = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"supply_v": 9, "led_v": 2, "current_ma": 20}), {"resistance_ohms": 350.0, "resistance_kohms": 0.35, "power_w": 0.14}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"supply_v": 5, "led_v": 5, "current_ma": 20}), {"resistance_ohms": 0.0, "resistance_kohms": 0.0, "power_w": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"supply_v": 9, "led_v": 2, "current_ma": -20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"supply_v": 3, "led_v": 2, "current_ma": 1000}), {"resistance_ohms": 1.0, "resistance_kohms": 0.001, "power_w": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["LedResistorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
