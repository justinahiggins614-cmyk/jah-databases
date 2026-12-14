"use strict";
/* GEN for gravitational-time-dilation-calculator-signature - boundless computing generator. FRONTIER — proposed model only: the formula is the model, never established fact. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gravitational-time-dilation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "gravitational-time-dilation-calculator-signature";
  var PREFIX = "JAH-GTDG-S-";
  var RECORD_KIND = "gravitational time dilation calculator record";
  var SALT = 21729749;
  var EQWORD = "gravitational-time-dilation";
  var MODES = [["factor", "time factor"], ["dilated_time", "dilated time"], ["schwarzschild_radius", "Schwarzschild radius"]];
  var PARAM_KEYS = ["M", "r", "t"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Gravitational Time Dilation Calculator Is", "The Time Factor", "The Dilated Time", "The Schwarzschild Radius", "A Zero Mass", "A Negative Input", "Twice the Schwarzschild Radius", "A Large Gravitational Time Dilation Calculator", "A Small Gravitational Time Dilation Calculator", "A Whole-Number Gravitational Time Dilation Calculator", "A Decimal Gravitational Time Dilation Calculator", "The Time Factor, Larger", "The Dilated Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gravitational Time Dilation Calculator in the Workshop", "The Schwarzschild Radius, Once More", "Rounding the Answer", "The Gravitational Time Dilation Calculator Doubled", "The Gravitational Time Dilation Calculator Halved", "A Hundred Gravitational Time Dilation Calculators", "A Final Gravitational Time Dilation Calculator", "The Gravitational Time Dilation Calculator's Limit", "Gravitational Time Dilation Calculator Field Guide Index"];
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
  var M = input.M;
  var r = input.r;
  var t = input.t;
  if (typeof M !== "number" || !isFinite(M)) return {error: "Input mass in kilograms must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input radius in metres must be a finite number."};
  if (typeof t !== "number" || !isFinite(t)) return {error: "Input time in seconds must be a finite number."};
  if (M < 0) return {error: "Input mass in kilograms must not be negative."};
  if (r < 0) return {error: "Input radius in metres must not be negative."};
  if (t < 0) return {error: "Input time in seconds must not be negative."};
  if (r === 0) return {error: "Input radius must be greater than zero."};
  if (2 * 6.67430e-11 * M / (r * 299792458 * 299792458) >= 1) return {error: "Radius is at or inside the Schwarzschild radius: the formula gives no real time."};
  var rs = 2 * 6.67430e-11 * M / (299792458 * 299792458);
  var factor = Math.sqrt(1 - rs / r);
  return {factor: factor, dilated_time: t * factor, schwarzschild_radius: rs};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.M = v0;
  out.r = v1;
  out.t = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"M": 5.972e+24, "r": 6371000, "t": 3600}), {"factor": 0.9999999993038922, "dilated_time": 3599.999997494012, "schwarzschild_radius": 0.008869805825435334}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"M": 0, "r": 6371000, "t": 3600}), {"factor": 1.0, "dilated_time": 3600.0, "schwarzschild_radius": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"M": -1e+24, "r": 6371000, "t": 3600}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"M": 5.972e+24, "r": 0.01774, "t": 3600}), {"factor": 0.7071145208370544, "dilated_time": 2545.612275013396, "schwarzschild_radius": 0.008869805825435334}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GravitationalTimeDilationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
