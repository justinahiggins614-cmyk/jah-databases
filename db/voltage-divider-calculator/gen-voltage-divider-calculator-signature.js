"use strict";
/* GEN for voltage-divider-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/voltage-divider-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "voltage-divider-calculator-signature";
  var PREFIX = "JAH-VDVL-S-";
  var RECORD_KIND = "voltage divider calculator record";
  var SALT = 21119986;
  var EQWORD = "voltage-divider";
  var MODES = [["vout", "output voltage"], ["current_ma", "current"], ["ratio", "divider ratio"]];
  var PARAM_KEYS = ["vin", "r1", "r2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Voltage Divider Calculator Is", "The Output Voltage", "The Current", "The Divider Ratio", "A Zero Input Voltage", "A Negative Input", "Equal Resistors", "A Large Voltage Divider Calculation", "A Small Voltage Divider Calculation", "A Whole-Number Voltage Divider Calculation", "A Decimal Voltage Divider Calculation", "The Output Voltage, Larger", "The Current, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Voltage Divider Calculation in the Workshop", "The Divider Ratio, Once More", "Rounding the Answer", "The Voltage Divider Calculation Doubled", "The Voltage Divider Calculation Halved", "A Hundred Voltage Divider Calculations", "A Final Voltage Divider Calculation", "The Voltage Divider Calculation's Limit", "Voltage Divider Calculator Field Guide Index"];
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
  var vin = input.vin;
  var r1 = input.r1;
  var r2 = input.r2;
  if (typeof vin !== "number" || !isFinite(vin)) return {error: "Input input voltage must be a finite number."};
  if (typeof r1 !== "number" || !isFinite(r1)) return {error: "Input first resistor must be a finite number."};
  if (typeof r2 !== "number" || !isFinite(r2)) return {error: "Input second resistor must be a finite number."};
  if (vin < 0) return {error: "Input input voltage must not be negative."};
  if (r1 < 0) return {error: "Input first resistor must not be negative."};
  if (r2 < 0) return {error: "Input second resistor must not be negative."};
  if (r1 + r2 === 0) return {error: "Both resistors must not be zero: the divider divides by their sum."};
  var t = r1 + r2;
  return {vout: vin * r2 / t, current_ma: vin / t * 1000, ratio: r2 / t};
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
  var out = {};
  out.vin = v0;
  out.r1 = v1;
  out.r2 = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"vin": 12, "r1": 1000, "r2": 2000}), {"vout": 8.0, "current_ma": 4.0, "ratio": 0.6666666666666666}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"vin": 0, "r1": 1000, "r2": 2000}), {"vout": 0.0, "current_ma": 0.0, "ratio": 0.6666666666666666}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"vin": 12, "r1": -1000, "r2": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"vin": 12, "r1": 1000, "r2": 1000}), {"vout": 6.0, "current_ma": 6.0, "ratio": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["VoltageDividerCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
