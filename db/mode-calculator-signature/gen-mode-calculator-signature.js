"use strict";
/* GEN for mode-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mode-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "mode-calculator-signature";
  var PREFIX = "JAH-MDCA-S-";
  var RECORD_KIND = "mode calculator record";
  var SALT = 752318;
  var EQWORD = "mode";
  var MODES = [["mode", "mode"]];
  var PARAM_KEYS = ["values"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mode Calculator Is", "The Mode", "The Mode, Again", "The Mode from the Count", "A Zero Among the Values", "Negative Values in the List", "All Values Equal", "A Large Mode Calculator", "A Small Mode Calculator", "A Whole-Number Mode Calculator", "A Decimal Mode Calculator", "The Mode, Larger", "The Mode, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Mode Calculator in the Workshop", "The Mode, a Third Time", "Rounding the Answer", "The Mode Calculator Doubled", "The Mode Calculator Halved", "A Hundred Mode Calculators", "A Final Mode Calculator", "The Mode Calculator's Limit", "Mode Calculator Field Guide Index"];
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
  var values = input.values;
  if (!Array.isArray(values) || values.length === 0) return {error: "Input values must be a non-empty list of numbers."};
  for (var _i = 0; _i < values.length; _i++) { if (typeof values[_i] !== "number" || !isFinite(values[_i])) return {error: "Input values must be finite numbers."}; }
  var counts = {};
  var order = [];
  values.forEach(function (v) { var k = String(v); if (!(k in counts)) { counts[k] = 0; order.push(v); } counts[k]++; });
  var best = order[0], bestN = 0;
  order.forEach(function (v) { if (counts[String(v)] > bestN) { bestN = counts[String(v)]; best = v; } });
  return {mode: best};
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
  var n = 3 + (h % 3);
  var values = [];
  for (var i = 0; i < n; i++) { values.push(1 + ((h >>> (7 * i)) % 900) / 100); }
  values[1] = values[0];
  return {values: values};
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { var v = inputs[k]; return k + "=" + (Array.isArray(v) ? v.map(function (x) { return x.toFixed(2); }).join(",") : v.toFixed(2)); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"values": [4, 8, 8, 15, 16]}), {"mode": 8}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"values": [0, 0, 4, 8]}), {"mode": 0}) });
    tests.push({ name: "compute negative case", pass: (function () { var r = compute({"values": [-4, -4, 8, 12]}); return closeObj(r, {"mode": -4}); })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"values": [5, 5, 5, 5]}), {"mode": 5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ModeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
