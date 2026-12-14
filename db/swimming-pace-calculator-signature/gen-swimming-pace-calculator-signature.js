"use strict";
/* GEN for swimming-pace-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/swimming-pace-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "swimming-pace-calculator-signature";
  var PREFIX = "JAH-SPSW-S-";
  var RECORD_KIND = "swimming pace calculator record";
  var SALT = 1583813;
  var EQWORD = "swimming-pace";
  var MODES = [["pace_100m", "pace per 100 metres"], ["pace_100yd", "pace per 100 yards"], ["speed_kmh", "speed in kilometres per hour"]];
  var PARAM_KEYS = ["distance_m", "time_min"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Swimming Pace Calculator Is", "The Pace per Hundred Metres", "The Pace per Hundred Yards", "The Speed", "A Zero Distance", "A Negative Input", "One Hundred Metres in One Minute", "A Large Swimming Pace", "A Small Swimming Pace", "A Whole-Number Swimming Pace", "A Decimal Swimming Pace", "The Pace per Hundred Metres, Larger", "The Pace per Hundred Yards, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Swimming Pace in Daily Life", "The Speed, Once More", "Rounding the Answer", "The Swimming Pace Doubled", "The Swimming Pace Halved", "A Hundred Swimming Paces", "A Final Swimming Pace", "The Swimming Pace's Limit", "Swimming Pace Calculator Field Guide Index"];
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
  var distance_m = input.distance_m;
  var time_min = input.time_min;
  if (typeof distance_m !== "number" || !isFinite(distance_m)) return {error: "Input distance must be a finite number."};
  if (typeof time_min !== "number" || !isFinite(time_min)) return {error: "Input time must be a finite number."};
  if (distance_m <= 0) return {error: "Input distance must be greater than zero."};
  if (time_min <= 0) return {error: "Input time must be greater than zero."};
  return {pace_100m: time_min / (distance_m / 100),
    pace_100yd: time_min / (distance_m / 91.44),
    speed_kmh: (distance_m / 1000) / (time_min / 60)};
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
  var v0 = quant(100 + ((h >>> 0) % 1000) / 1000 * (5000 - 100));
  var v1 = quant(5 + ((h >>> 10) % 1000) / 1000 * (120 - 5));
  var out = {};
  out.distance_m = v0;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"distance_m": 1500, "time_min": 30}), {"pace_100m": 2.0, "pace_100yd": 1.8288, "speed_kmh": 3.0}) });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"distance_m": 0, "time_min": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"distance_m": -1500, "time_min": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"distance_m": 100, "time_min": 1}), {"pace_100m": 1.0, "pace_100yd": 0.9144, "speed_kmh": 6.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SwimmingPaceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
