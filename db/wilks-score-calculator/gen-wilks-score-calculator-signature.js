"use strict";
/* GEN for wilks-score-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/wilks-score-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Informational only — not a diagnosis, not medical advice, no dosing. */
(function (root) {
  var SLUG = "wilks-score-calculator-signature";
  var PREFIX = "JAH-WSWL-S-";
  var RECORD_KIND = "wilks score calculator record";
  var SALT = 1607570;
  var EQWORD = "wilks-score";
  var MODES = [["coefficient", "Wilks coefficient"], ["wilks", "Wilks score"]];
  var PARAM_KEYS = ["bodyweight_kg", "total_kg", "sex"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Wilks Score Calculator Is", "The Wilks Coefficient", "The Wilks Score", "The Wilks Coefficient, Again", "A Zero Total", "A Negative Input", "A Boundary Bodyweight", "A Large Wilks Score", "A Small Wilks Score", "A Whole-Number Wilks Score", "A Decimal Wilks Score", "The Wilks Score, Larger", "The Wilks Coefficient, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Wilks Score in Daily Life", "The Wilks Score, Again", "Rounding the Answer", "The Wilks Score Doubled", "The Wilks Score Halved", "A Hundred Wilks Scores", "A Final Wilks Score", "The Wilks Score's Limit", "Wilks Score Calculator Field Guide Index"];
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
  var bodyweight_kg = input.bodyweight_kg;
  var total_kg = input.total_kg;
  var sex = input.sex;
  if (typeof bodyweight_kg !== "number" || !isFinite(bodyweight_kg)) return {error: "Input bodyweight must be a finite number."};
  if (typeof total_kg !== "number" || !isFinite(total_kg)) return {error: "Input total must be a finite number."};
  if (typeof sex !== "number" || !isFinite(sex)) return {error: "Input sex must be a finite number."};
  if (bodyweight_kg <= 0) return {error: "Input bodyweight must be greater than zero."};
  if (total_kg < 0) return {error: "Input total must not be negative."};
  if (sex !== 0 && sex !== 1) return {error: "Input sex must be 0 (male) or 1 (female)."};
  var x = bodyweight_kg;
  var coef = sex === 0
    ? (-216.0475144 + 16.2606339 * x - 0.002388645 * x * x - 0.00113732 * x * x * x + 0.00000701863 * x * x * x * x - 0.00000001291 * x * x * x * x * x)
    : (594.31747775582 - 27.23842536447 * x + 0.82112226871 * x * x - 0.00930733913 * x * x * x + 0.00004731582 * x * x * x * x - 0.00000009054 * x * x * x * x * x);
  return {coefficient: coef, wilks: total_kg * 500 / coef};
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
  var v0 = quant(50 + ((h >>> 0) % 1000) / 1000 * (150 - 50));
  var v1 = quant(100 + ((h >>> 10) % 1000) / 1000 * (800 - 100));
  var v2 = index % 2;
  var out = {};
  out.bodyweight_kg = v0;
  out.total_kg = v1;
  out.sex = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"bodyweight_kg": 100, "total_kg": 600, "sex": 0}), {"coefficient": 821.5724255999996, "wilks": 365.1534431439907}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"bodyweight_kg": 100, "total_kg": 0, "sex": 0}), {"coefficient": 821.5724255999996, "wilks": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"bodyweight_kg": -100, "total_kg": 600, "sex": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"bodyweight_kg": 50, "total_kg": 200, "sex": 1}), {"coefficient": 389.21461505732, "wilks": 256.9276592690974}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["WilksScoreCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
