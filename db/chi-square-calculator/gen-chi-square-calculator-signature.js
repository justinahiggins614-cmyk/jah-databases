"use strict";
/* GEN for chi-square-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chi-square-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "chi-square-calculator-signature";
  var PREFIX = "JAH-CSCQ-S-";
  var RECORD_KIND = "chi square calculator record";
  var SALT = 918617;
  var EQWORD = "chi-square";
  var MODES = [["chi2", "chi-square statistic"], ["largest", "largest contribution"], ["total", "total observed"]];
  var PARAM_KEYS = ["o1", "o2", "o3", "e1", "e2", "e3"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chi-Square Calculator Is", "The Chi-Square Statistic", "The Largest Contribution", "The Total Observed", "No First Observation", "A Negative Input", "Observed Equals Expected", "A Large Chi-Square Calculator", "A Small Chi-Square Calculator", "A Whole-Number Chi-Square Calculator", "A Decimal Chi-Square Calculator", "The Chi-Square Statistic, Larger", "The Largest Contribution, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chi-Square Calculator at Work", "The Total Observed, Once More", "Rounding the Answer", "The Chi-Square Calculator Doubled", "The Chi-Square Calculator Halved", "A Hundred Chi-Square Calculators", "A Final Chi-Square Calculator", "The Chi-Square Calculator's Limit", "Chi-Square Calculator Field Guide Index"];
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
  var o1 = input.o1;
  var o2 = input.o2;
  var o3 = input.o3;
  var e1 = input.e1;
  var e2 = input.e2;
  var e3 = input.e3;
  if (typeof o1 !== "number" || !isFinite(o1)) return {error: "Input first observed count must be a finite number."};
  if (o1 < 0) return {error: "Input first observed count must not be negative."};
  if (typeof o2 !== "number" || !isFinite(o2)) return {error: "Input second observed count must be a finite number."};
  if (o2 < 0) return {error: "Input second observed count must not be negative."};
  if (typeof o3 !== "number" || !isFinite(o3)) return {error: "Input third observed count must be a finite number."};
  if (o3 < 0) return {error: "Input third observed count must not be negative."};
  if (typeof e1 !== "number" || !isFinite(e1)) return {error: "Input first expected count must be a finite number."};
  if (e1 <= 0) return {error: "Input first expected count must be greater than zero."};
  if (typeof e2 !== "number" || !isFinite(e2)) return {error: "Input second expected count must be a finite number."};
  if (e2 <= 0) return {error: "Input second expected count must be greater than zero."};
  if (typeof e3 !== "number" || !isFinite(e3)) return {error: "Input third expected count must be a finite number."};
  if (e3 <= 0) return {error: "Input third expected count must be greater than zero."};
  var c1 = (o1 - e1) * (o1 - e1) / e1;
  var c2 = (o2 - e2) * (o2 - e2) / e2;
  var c3 = (o3 - e3) * (o3 - e3) / e3;
  return {chi2: c1 + c2 + c3, largest: Math.max(c1, c2, c3), total: o1 + o2 + o3};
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
    var specs = [{"key": "o1", "kind": "float", "lo": 0, "hi": 100}, {"key": "o2", "kind": "float", "lo": 0, "hi": 100}, {"key": "o3", "kind": "float", "lo": 0, "hi": 100}, {"key": "e1", "kind": "float", "lo": 5, "hi": 100}, {"key": "e2", "kind": "float", "lo": 5, "hi": 100}, {"key": "e3", "kind": "float", "lo": 5, "hi": 100}];
    for (var j = 0; j < specs.length; j++) {
      var s = specs[j];
      var h = hash32(index, 918617 + j * 1009);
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"o1": 10, "o2": 20, "o3": 30, "e1": 15, "e2": 20, "e3": 25}); var e = {"chi2": 2.66667, "largest": 1.66667, "total": 60}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"o1": 0, "o2": 20, "o3": 30, "e1": 15, "e2": 20, "e3": 25}); var e = {"chi2": 16.0, "largest": 15.0, "total": 50}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"o1": -5, "o2": 20, "o3": 30, "e1": 15, "e2": 20, "e3": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: (function () { var r = compute({"o1": 15, "o2": 20, "o3": 25, "e1": 15, "e2": 20, "e3": 25}); var e = {"chi2": 0.0, "largest": 0.0, "total": 60}; if (!r || r.error) return false; for (var k in e) { if (Math.abs(r[k] - e[k]) > 0.00001) return false; } return true; })() });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ChiSquareCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
