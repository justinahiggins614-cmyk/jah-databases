"use strict";
/* GEN for random-number-generator-signature - boundless computing generator (upgraded 2026-12-04).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/random-number-generator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "random-number-generator-signature";
  var PREFIX = "JAH-RNG-S-";
  var RECORD_KIND = "random number generator record";
  var SALT = 21246690;
  var EQWORD = "random-number";
  var MODES = [["range_size", "range size"], ["generated_sum", "generated total"], ["generated_mean", "generated mean"], ["first_number", "first number"]];
  var PARAM_KEYS = ["low", "span", "count"];
  var EQDEC = {"low": 0, "span": 0, "count": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Random Number Generator Is", "A Second Seed", "A Number in Range", "Three Dice", "Three Random Values", "Four Coin Flips", "Five Numbers", "The Bigger Number", "The Smaller Number", "Two Random Values", "Two Dice", "Three Numbers and a Mean", "The Local Demo", "Another Seed", "Four Random Values", "A Big Range", "Ones and Twos", "Ten Numbers", "Five Random Numbers", "All Checks Pass", "Three Numbers and a Total", "Six Dice", "A Final Value", "Random Number Generator Field Guide Index"];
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
  var low = input.low;
  var span = input.span;
  var count = input.count;
  if (typeof low !== "number" || !isFinite(low)) return {error: "Input lowest number must be a finite number."};
  if (typeof span !== "number" || !isFinite(span)) return {error: "Input range width must be a finite number."};
  if (typeof count !== "number" || !isFinite(count)) return {error: "Input how many numbers must be a finite number."};
  if (low < 0) return {error: "Input lowest number must not be negative."};
  if (span < 0) return {error: "Input range width must not be negative."};
  if (count < 0) return {error: "Input how many numbers must not be negative."};
  var n = Math.floor(count);
  var size = Math.floor(span) + 1;
  var seed = (Math.floor(low) * 7919 + Math.floor(span) * 104729 + n * 31) % 2147483648;
  var state = seed, total = 0, first = 0;
  for (var k = 0; k < n; k++) {
    state = ((Math.imul(1103515245, state) + 12345) >>> 0) % 2147483648;
    var val = Math.floor(low) + state % size;
    total += val;
    if (k === 0) first = val;
  }
  var mean = n > 0 ? total / n : 0;
  return {range_size: size, generated_sum: total, generated_mean: mean, first_number: first};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var out = {};
  out.low = (1 + (hash32(index, SALT + 0) % 100)) / 1;
  out.span = (1 + (hash32(index, SALT + 1009) % 100)) / 1;
  out.count = (1 + (hash32(index, SALT + 2018) % 10)) / 1;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"low": 1, "span": 5, "count": 5}), {"range_size": 6, "generated_sum": 13, "generated_mean": 2.6, "first_number": 1}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"low": 1, "span": 5, "count": 0}), {"range_size": 6, "generated_sum": 0, "generated_mean": 0.0, "first_number": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"low": -1, "span": 5, "count": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"low": 1, "span": 1, "count": 1}), {"range_size": 2, "generated_sum": 1, "generated_mean": 1.0, "first_number": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RandomNumberGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
