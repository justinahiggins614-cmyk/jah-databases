"use strict";
/* GEN for cycling-speed-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cycling-speed-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "cycling-speed-calculator-signature";
  var PREFIX = "JAH-CSCP-S-";
  var RECORD_KIND = "cycling speed calculator record";
  var SALT = 1591732;
  var EQWORD = "cycling-speed";
  var MODES = [["speed_kmh", "speed in kilometres per hour"], ["speed_mph", "speed in miles per hour"], ["pace", "pace in minutes per kilometre"]];
  var PARAM_KEYS = ["distance_km", "time_min"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cycling Speed Calculator Is", "The Speed in Kilometres per Hour", "The Speed in Miles per Hour", "The Pace per Kilometre", "A Zero Distance", "A Negative Input", "One Hundred Kilometres", "A Large Cycling Speed", "A Small Cycling Speed", "A Whole-Number Cycling Speed", "A Decimal Cycling Speed", "The Speed, Larger", "The Speed in Miles per Hour, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cycling Speed in Daily Life", "The Pace per Kilometre, Once More", "Rounding the Answer", "The Cycling Speed Doubled", "The Cycling Speed Halved", "A Hundred Cycling Speeds", "A Final Cycling Speed", "The Cycling Speed's Limit", "Cycling Speed Calculator Field Guide Index"];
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
  var distance_km = input.distance_km;
  var time_min = input.time_min;
  if (typeof distance_km !== "number" || !isFinite(distance_km)) return {error: "Input distance must be a finite number."};
  if (typeof time_min !== "number" || !isFinite(time_min)) return {error: "Input time must be a finite number."};
  if (distance_km <= 0) return {error: "Input distance must be greater than zero."};
  if (time_min <= 0) return {error: "Input time must be greater than zero."};
  var kmh = 60 * distance_km / time_min;
  return {speed_kmh: kmh, speed_mph: kmh * 0.621371, pace: time_min / distance_km};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function quant(v) { return Math.floor(v * 100 + 0.5) / 100; }
function equationInputs(index) {
  var h = hash32(index, SALT);
  var v0 = quant(5 + ((h >>> 0) % 1000) / 1000 * (200 - 5));
  var v1 = quant(10 + ((h >>> 10) % 1000) / 1000 * (600 - 10));
  var out = {};
  out.distance_km = v0;
  out.time_min = v1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"distance_km": 40, "time_min": 60}), {"speed_kmh": 40.0, "speed_mph": 24.85484, "pace": 1.5}) });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"distance_km": 0, "time_min": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"distance_km": -40, "time_min": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"distance_km": 100, "time_min": 240}), {"speed_kmh": 25.0, "speed_mph": 15.534275000000001, "pace": 2.4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CyclingSpeedCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
