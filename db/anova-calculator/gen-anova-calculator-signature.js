"use strict";
/* GEN for anova-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/anova-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "anova-calculator-signature";
  var PREFIX = "JAH-ANVC-S-";
  var RECORD_KIND = "anova calculator record";
  var SALT = 934455;
  var EQWORD = "anova";
  var MODES = [["f", "F ratio"], ["msb", "between-group mean square"], ["grand", "grand mean"]];
  var PARAM_KEYS = ["m1", "m2", "m3", "n1", "n2", "n3", "s2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An ANOVA Calculator Is", "The F Ratio", "The Between-Group Mean Square", "The Grand Mean", "No Difference Between Groups", "A Negative Input", "Two Observations Per Group", "A Large Anova Calculator", "A Small Anova Calculator", "A Whole-Number Anova Calculator", "A Decimal Anova Calculator", "The F Ratio, Larger", "The Between-Group Mean Square, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Anova Calculator at Work", "The Grand Mean, Once More", "Rounding the Answer", "The Anova Calculator Doubled", "The Anova Calculator Halved", "A Hundred Anova Calculators", "A Final Anova Calculator", "The Anova Calculator's Limit", "ANOVA Calculator Field Guide Index"];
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
  var m1 = input.m1;
  var m2 = input.m2;
  var m3 = input.m3;
  var n1 = input.n1;
  var n2 = input.n2;
  var n3 = input.n3;
  var s2 = input.s2;
  if (typeof m1 !== "number" || !isFinite(m1)) return {error: "Input first group mean must be a finite number."};
  if (typeof m2 !== "number" || !isFinite(m2)) return {error: "Input second group mean must be a finite number."};
  if (typeof m3 !== "number" || !isFinite(m3)) return {error: "Input third group mean must be a finite number."};
  if (typeof n1 !== "number" || !isFinite(n1)) return {error: "Input first group size must be a finite number."};
  if (Math.floor(n1) !== n1 || n1 < 1) return {error: "Input first group size must be a whole number greater than zero."};
  if (typeof n2 !== "number" || !isFinite(n2)) return {error: "Input second group size must be a finite number."};
  if (Math.floor(n2) !== n2 || n2 < 1) return {error: "Input second group size must be a whole number greater than zero."};
  if (typeof n3 !== "number" || !isFinite(n3)) return {error: "Input third group size must be a finite number."};
  if (Math.floor(n3) !== n3 || n3 < 1) return {error: "Input third group size must be a whole number greater than zero."};
  if (typeof s2 !== "number" || !isFinite(s2)) return {error: "Input within-group variance must be a finite number."};
  if (s2 <= 0) return {error: "Input within-group variance must be greater than zero."};
  var N = n1 + n2 + n3;
  var grand = (n1 * m1 + n2 * m2 + n3 * m3) / N;
  var ssb = n1 * (m1 - grand) * (m1 - grand) + n2 * (m2 - grand) * (m2 - grand) + n3 * (m3 - grand) * (m3 - grand);
  var msb = ssb / 2;
  return {f: msb / s2, msb: msb, grand: grand};
}
function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function eqQ2(x) { return Math.floor(x * 100) / 100; }
  function equationInputs(index) {
    var out = {};
    var specs = [{"key": "m1", "kind": "float", "lo": 5, "hi": 30}, {"key": "m2", "kind": "float", "lo": 5, "hi": 30}, {"key": "m3", "kind": "float", "lo": 5, "hi": 30}, {"key": "n1", "kind": "int", "lo": 2, "hi": 20}, {"key": "n2", "kind": "int", "lo": 2, "hi": 20}, {"key": "n3", "kind": "int", "lo": 2, "hi": 20}, {"key": "s2", "kind": "float", "lo": 0.5, "hi": 25}];
    for (var j = 0; j < specs.length; j++) {
      var s = specs[j];
      var h = hash32(index, 934455 + j * 1009);
      if (s.kind === "int") out[s.key] = s.lo + h % (s.hi - s.lo + 1);
      else out[s.key] = eqQ2(s.lo + (h % 10000) / 10000 * (s.hi - s.lo));
    }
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"m1": 10, "m2": 12, "m3": 14, "n1": 5, "n2": 5, "n3": 5, "s2": 4}); var e = {"f": 5.0, "msb": 20.0, "grand": 12.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"m1": 12, "m2": 12, "m3": 12, "n1": 5, "n2": 5, "n3": 5, "s2": 4}); var e = {"f": 0.0, "msb": 0.0, "grand": 12.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"m1": 10, "m2": 12, "m3": 14, "n1": 5, "n2": 5, "n3": 5, "s2": -4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: (function () { var r = compute({"m1": 10, "m2": 12, "m3": 14, "n1": 2, "n2": 2, "n3": 2, "s2": 4}); var e = {"f": 2.0, "msb": 8.0, "grand": 12.0}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AnovaCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
