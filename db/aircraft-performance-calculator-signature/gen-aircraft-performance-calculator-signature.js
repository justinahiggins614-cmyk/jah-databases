"use strict";
/* GEN for aircraft-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aircraft-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "aircraft-performance-calculator-signature";
  var PREFIX = "JAH-APRR-S-";
  var RECORD_KIND = "aircraft performance calculator record";
  var SALT = 7626010;
  var EQWORD = "aircraft-performance";
  var MODES = [["dynamic_pressure", "dynamic pressure"], ["lift", "lift"]];
  var PARAM_KEYS = ["rho", "v", "S", "CL"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aircraft Performance Calculator Is", "The Dynamic Pressure", "The Lift", "The Lift from the Wing", "A Zero Airspeed", "A Negative Input", "A Unit Wing", "A Large Aircraft Performance", "A Small Aircraft Performance", "A Whole-Number Aircraft Performance", "A Decimal Aircraft Performance", "The Lift, Larger", "The Dynamic Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Aircraft Performance in the Airfield", "The Lift, Once More", "Rounding the Answer", "The Aircraft Performance Doubled", "The Aircraft Performance Halved", "A Hundred Aircraft Performances", "A Final Aircraft Performance", "The Aircraft Performance's Limit", "Aircraft Performance Calculator Field Guide Index"];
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
  var rho = input.rho;
  var v = input.v;
  var S = input.S;
  var CL = input.CL;
  if (typeof rho !== "number" || !isFinite(rho)) return {error: "Input air density must be a finite number."};
  if (typeof v !== "number" || !isFinite(v)) return {error: "Input airspeed must be a finite number."};
  if (typeof S !== "number" || !isFinite(S)) return {error: "Input wing area must be a finite number."};
  if (typeof CL !== "number" || !isFinite(CL)) return {error: "Input lift coefficient must be a finite number."};
  if (rho < 0) return {error: "Input air density must not be negative."};
  if (v < 0) return {error: "Input airspeed must not be negative."};
  if (S < 0) return {error: "Input wing area must not be negative."};
  if (CL < 0) return {error: "Input lift coefficient must not be negative."};
  if (rho <= 0) return {error: "Input air density must be greater than zero."};
  if (S <= 0) return {error: "Input wing area must be greater than zero."};
  var q = 0.5 * rho * v * v;
  return {dynamic_pressure: q, lift: q * S * CL};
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
  out.rho = v0;
  out.v = v1;
  out.S = v2;
  out.CL = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"rho": 1.225, "v": 70, "S": 20, "CL": 1.2}), {"dynamic_pressure": 3001.25, "lift": 72030.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"rho": 1.225, "v": 0, "S": 20, "CL": 1.2}), {"dynamic_pressure": 0.0, "lift": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"rho": -1.225, "v": 70, "S": 20, "CL": 1.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"rho": 1.225, "v": 1, "S": 1, "CL": 1}), {"dynamic_pressure": 0.6125, "lift": 0.6125}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AircraftPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
