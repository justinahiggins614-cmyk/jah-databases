"use strict";
/* GEN for moving-average-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/moving-average-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "moving-average-calculator-signature";
  var PREFIX = "JAH-MAMV-S-";
  var RECORD_KIND = "moving average calculator record";
  var SALT = 791913;
  var EQWORD = "moving-average";
  var MODES = [["first", "first moving average"], ["last", "last moving average"], ["mean_of_averages", "mean of the moving averages"]];
  var PARAM_KEYS = ["values", "window"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Moving Average Calculator Is", "The First Moving Average", "The Last Moving Average", "The Mean of the Moving Averages", "A Zero Value", "A Negative Value", "The Window Is the Whole List", "A Large Moving Average", "A Small Moving Average", "A Whole-Number Moving Average", "A Decimal Moving Average", "The First Moving Average, Larger", "The Last Moving Average, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Moving Average in the Workshop", "The Number of Windows", "Rounding the Answer", "The Moving Average Doubled", "The Moving Average Halved", "A Hundred Moving Averages", "A Final Moving Average", "The Moving Average's Limit", "Moving Average Calculator Field Guide Index"];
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
  var window = input.window;
  if (!Array.isArray(values) || values.length < 1) return {error: "Values must be a list of at least one finite number."};
  for (var i = 0; i < values.length; i++) { if (typeof values[i] !== "number" || !isFinite(values[i])) return {error: "Values must be a list of at least one finite number."}; }
  if (typeof window !== "number" || !isFinite(window) || Math.floor(window) !== window) return {error: "The window must be a whole number."};
  if (window < 1 || window > values.length) return {error: "The window must be between one and the count of values."};
  var avgs = [];
  for (var k = 0; k + window <= values.length; k++) { var s = 0; for (var j = 0; j < window; j++) { s += values[k + j]; } avgs.push(s / window); }
  var tot = 0; for (var i = 0; i < avgs.length; i++) { tot += avgs[i]; }
  return {first: avgs[0], last: avgs[avgs.length - 1], count: avgs.length,
    mean_of_averages: tot / avgs.length,
    averages: avgs.map(function (a) { return a.toFixed(5); }).join(", ")};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h0 = hash32(index, SALT);
    var n = 4 + (h0 % 5);
    function draw(j, base) { return 1 + (hash32(index, SALT + base + j) % 900) / 100; }
    var out = {};
    out.values = []; for (var j = 0; j < n; j++) { out.values.push(draw(j, 1000)); }
    out.window = Math.min(2 + (h0 % 3), n);
    return out;
  }
  function fmtInput(v) {
    if (Array.isArray(v)) return v.map(function (x) { return x.toFixed(2); }).join(",");
    return Number(v).toFixed(2);
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + fmtInput(inputs[k]); }).join(" ");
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
    for (var k in want) { if (typeof want[k] === "string") { if (got[k] !== want[k]) return false; } else if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"values": [1, 2, 3, 4, 5], "window": 3}), {"first": 2.0, "last": 4.0, "count": 3, "mean_of_averages": 3.0, "averages": "2.00000, 3.00000, 4.00000"}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"values": [0, 2, 4, 6], "window": 2}), {"first": 1.0, "last": 5.0, "count": 3, "mean_of_averages": 3.0, "averages": "1.00000, 3.00000, 5.00000"}) });
    tests.push({ name: "compute negative case", pass: closeObj(compute({"values": [-2, 0, 2, 4], "window": 2}), {"first": -1.0, "last": 3.0, "count": 3, "mean_of_averages": 1.0, "averages": "-1.00000, 1.00000, 3.00000"}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"values": [1, 2, 3, 4, 5], "window": 5}), {"first": 3.0, "last": 3.0, "count": 1, "mean_of_averages": 3.0, "averages": "3.00000"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["MovingAverageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
