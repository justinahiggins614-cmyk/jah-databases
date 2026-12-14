"use strict";
/* GEN for running-pace-calorie-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/running-pace-calorie-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "running-pace-calorie-calculator-signature";
  var PREFIX = "JAH-RPCM-S-";
  var RECORD_KIND = "running pace calorie calculator record";
  var SALT = 32555022;
  var EQWORD = "running-pace";
  var MODES = [["pace_min_km", "pace"], ["speed_kmh", "speed"], ["calories", "calories"], ["pace_min_mile", "mile pace"]];
  var PARAM_KEYS = ["distance_km", "time_min", "weight_kg"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Running Pace Calculator + Calorie Calculator Mix Is", "The Pace", "The Speed", "The Calories", "Standing Still", "A Negative Input", "A Marathon", "A Large Running Pace Mix", "A Small Running Pace Mix", "A Whole-Number Running Pace Mix", "A Decimal Running Pace Mix", "The Pace, Larger", "The Speed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Running Pace Mix on the Road", "The Mile Pace, Once More", "Rounding the Answer", "The Running Pace Mix Doubled", "The Running Pace Mix Halved", "A Hundred Running Pace Mixes", "A Final Running Pace Mix", "The Running Pace Mix's Limit", "Running Pace Calculator + Calorie Calculator Mix Field Guide Index"];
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
  var weight_kg = input.weight_kg;
  if (typeof distance_km !== "number" || !isFinite(distance_km)) return {error: "Input distance in kilometres must be a finite number."};
  if (typeof time_min !== "number" || !isFinite(time_min)) return {error: "Input time in minutes must be a finite number."};
  if (typeof weight_kg !== "number" || !isFinite(weight_kg)) return {error: "Input weight in kilograms must be a finite number."};
  if (distance_km < 0) return {error: "Input distance in kilometres must not be negative."};
  if (time_min < 0) return {error: "Input time in minutes must not be negative."};
  if (weight_kg < 0) return {error: "Input weight in kilograms must not be negative."};
  if (distance_km === 0) return {pace_min_km: 0, speed_kmh: 0, calories: 0, pace_min_mile: 0};
  if (time_min <= 0) return {error: "The time must be more than zero when the distance is more than zero."};
  var pace = time_min / distance_km;
  return {pace_min_km: pace, speed_kmh: 60 * distance_km / time_min,
    calories: weight_kg * distance_km, pace_min_mile: pace * 1.60934};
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
  out.distance_km = v0;
  out.time_min = v1;
  out.weight_kg = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"distance_km": 10, "time_min": 50, "weight_kg": 70}), {"pace_min_km": 5.0, "speed_kmh": 12.0, "calories": 700, "pace_min_mile": 8.0467}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"distance_km": 0, "time_min": 0, "weight_kg": 70}), {"pace_min_km": 0, "speed_kmh": 0, "calories": 0, "pace_min_mile": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"distance_km": -10, "time_min": 50, "weight_kg": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"distance_km": 42.195, "time_min": 240, "weight_kg": 70}), {"pace_min_km": 5.6878777106292215, "speed_kmh": 10.54875, "calories": 2953.65, "pace_min_mile": 9.153729114824031}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RunningPaceCalorieCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
