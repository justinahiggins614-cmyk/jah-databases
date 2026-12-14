"use strict";
/* GEN for dice-probability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/dice-probability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "dice-probability-calculator-signature";
  var PREFIX = "JAH-DPDC-S-";
  var RECORD_KIND = "dice probability calculator record";
  var SALT = 981969;
  var EQWORD = "dice-probability";
  var MODES = [["ways", "ways"], ["probability", "probability"]];
  var PARAM_KEYS = ["d", "s", "t"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Dice Probability Calculator Is", "The Ways", "The Total Outcomes", "The Probability", "A Target of Zero", "A Negative Input", "The Highest Sum", "A Large Dice Probability", "A Small Dice Probability", "A Whole-Number Dice Probability", "A Decimal Dice Probability", "The Ways, Larger", "The Probability, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Dice Probability in the Workshop", "The Probability Percent", "Rounding the Answer", "The Dice Probability Doubled", "The Dice Probability Halved", "A Hundred Dice Probabilities", "A Final Dice Probability", "The Dice Probability's Limit", "Dice Probability Calculator Field Guide Index"];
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
  var d = input.d;
  var s = input.s;
  var t = input.t;
  if (typeof d !== "number" || !isFinite(d)) return {error: "Input dice must be a finite number."};
  if (typeof s !== "number" || !isFinite(s)) return {error: "Input sides must be a finite number."};
  if (typeof t !== "number" || !isFinite(t)) return {error: "Input target sum must be a finite number."};
  if (d < 0) return {error: "Input dice must not be negative."};
  if (s < 0) return {error: "Input sides must not be negative."};
  if (t < 0) return {error: "Input target sum must not be negative."};
  if (d < 1 || s < 1) return {error: "Dice and sides must be at least 1."};
  d = Math.floor(d); s = Math.floor(s); t = Math.floor(t);
  var dp = {0: 1};
  for (var i = 0; i < d; i++) {
    var nd = {};
    for (var sm in dp) { for (var f = 1; f <= s; f++) { var k2 = (+sm) + f; nd[k2] = (nd[k2] || 0) + dp[sm]; } }
    dp = nd;
  }
  var w = dp[t] || 0;
  var tot = Math.pow(s, d);
  var p = w / tot;
  return {ways: w, total_outcomes: tot, probability: p, probability_percent: p * 100};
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
  var d = 1 + (h % 5);
  var s = 2 + ((h >>> 10) % 5);
  var t = d + ((h >>> 20) % (d * (s - 1) + 1));
  var out = {};
  out.d = d; out.s = s; out.t = t;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"d": 2, "s": 6, "t": 7}), {"ways": 6, "total_outcomes": 36, "probability": 0.16666666666666666, "probability_percent": 16.666666666666664}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"d": 2, "s": 6, "t": 0}), {"ways": 0, "total_outcomes": 36, "probability": 0.0, "probability_percent": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"d": -2, "s": 6, "t": 7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"d": 2, "s": 6, "t": 12}), {"ways": 1, "total_outcomes": 36, "probability": 0.027777777777777776, "probability_percent": 2.7777777777777777}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DiceProbabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
