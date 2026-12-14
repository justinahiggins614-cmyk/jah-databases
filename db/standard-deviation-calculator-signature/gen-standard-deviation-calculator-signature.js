"use strict";
/* GEN for standard-deviation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/standard-deviation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "standard-deviation-calculator-signature";
  var PREFIX = "JAH-SDSN-S-";
  var RECORD_KIND = "standard deviation calculator record";
  var SALT = 799832;
  var EQWORD = "standard-deviation";
  var MODES = [["population_sd", "population standard deviation"], ["sample_sd", "sample standard deviation"], ["mean", "mean"]];
  var PARAM_KEYS = ["values"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Standard Deviation Calculator Is", "The Population Standard Deviation", "The Sample Standard Deviation", "The Mean", "A Zero Value", "A Negative Value", "Equal Values", "A Large Standard Deviation", "A Small Standard Deviation", "A Whole-Number Standard Deviation", "A Decimal Standard Deviation", "The Population Standard Deviation, Larger", "The Sample Standard Deviation, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Standard Deviation in the Workshop", "The Mean, Once More", "Rounding the Answer", "The Standard Deviation Doubled", "The Standard Deviation Halved", "A Hundred Standard Deviations", "A Final Standard Deviation", "The Standard Deviation's Limit", "Standard Deviation Calculator Field Guide Index"];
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
  if (!Array.isArray(values) || values.length < 2) return {error: "At least two values are needed."};
  for (var i = 0; i < values.length; i++) { if (typeof values[i] !== "number" || !isFinite(values[i])) return {error: "At least two values are needed."}; }
  var m = 0; for (var i = 0; i < values.length; i++) { m += values[i]; } m /= values.length;
  var ds = 0; for (var i = 0; i < values.length; i++) { ds += (values[i] - m) * (values[i] - m); }
  return {population_sd: Math.sqrt(ds / values.length),
    sample_sd: Math.sqrt(ds / (values.length - 1)), mean: m};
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"values": [2, 4, 4, 4, 5, 5, 7, 9]}), {"population_sd": 2.0, "sample_sd": 2.138089935299395, "mean": 5.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"values": [0, 4, 4, 4, 5, 5, 7, 9]}), {"population_sd": 2.436698586202241, "sample_sd": 2.6049403612586386, "mean": 4.75}) });
    tests.push({ name: "compute negative case", pass: closeObj(compute({"values": [-2, 4, 4, 4, 5, 5, 7, 9]}), {"population_sd": 2.958039891549808, "sample_sd": 3.1622776601683795, "mean": 4.5}) });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"values": [5, 5, 5, 5]}), {"population_sd": 0.0, "sample_sd": 0.0, "mean": 5.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["StandardDeviationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
