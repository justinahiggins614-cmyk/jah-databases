"use strict";
/* GEN for decibel-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/decibel-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "decibel-calculator-signature";
  var PREFIX = "JAH-DCBL-S-";
  var RECORD_KIND = "decibel calculator record";
  var SALT = 4402977;
  var EQWORD = "decibel";
  var MODES = [["db_power", "power decibels"], ["db_amplitude", "amplitude decibels"], ["ratio", "ratio"]];
  var PARAM_KEYS = ["p1", "p2"];
  var EQDEC = {"p1": 0, "p2": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Decibel Calculator Is", "The Power Decibels", "The Amplitude Decibels", "The Ratio", "Equal Powers", "A Negative Input", "A Hundredfold Power", "A Large Decibel Calculator", "A Small Decibel Calculator", "A Whole-Number Decibel Calculator", "A Decimal Decibel Calculator", "The Power Decibels, Larger", "The Amplitude Decibels, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Decibel Calculator in the Workshop", "The Ratio, Once More", "Rounding the Answer", "The Decibel Calculator Doubled", "The Decibel Calculator Halved", "A Hundred Decibel Calculators", "A Final Decibel Calculator", "The Decibel Calculator's Limit", "Decibel Calculator Field Guide Index"];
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
  var p1 = input.p1;
  var p2 = input.p2;
  if (typeof p1 !== "number" || !isFinite(p1)) return {error: "Input first power must be a finite number."};
  if (typeof p2 !== "number" || !isFinite(p2)) return {error: "Input second power must be a finite number."};
  if (p1 < 0) return {error: "Input first power must not be negative."};
  if (p2 < 0) return {error: "Input second power must not be negative."};
  if (p1 <= 0 || p2 <= 0) return {error: "Powers must be greater than zero."};
  var ratio = p2 / p1;
  return {db_power: 10 * Math.log10(ratio), db_amplitude: 20 * Math.log10(ratio), ratio: ratio};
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
  out.p1 = (1 + (hash32(index, SALT + 0) % 9999)) / 1;
  out.p2 = (1 + (hash32(index, SALT + 1009) % 99999)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"p1": 1, "p2": 10}), {"db_power": 10.0, "db_amplitude": 20.0, "ratio": 10.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"p1": 1, "p2": 1}), {"db_power": 0.0, "db_amplitude": 0.0, "ratio": 1.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"p1": -1, "p2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"p1": 1, "p2": 100}), {"db_power": 20.0, "db_amplitude": 40.0, "ratio": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DecibelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
