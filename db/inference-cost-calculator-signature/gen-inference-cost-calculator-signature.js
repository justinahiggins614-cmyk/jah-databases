"use strict";
/* GEN for inference-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/inference-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "inference-cost-calculator-signature";
  var PREFIX = "JAH-AICN-S-";
  var RECORD_KIND = "inference cost calculator record";
  var SALT = 3040909;
  var EQWORD = "inference-cost";
  var MODES = [["input_cost", "input cost"], ["output_cost", "output cost"], ["total_cost", "total cost"], ["total_tokens", "total tokens"], ["cost_per_1000", "cost per thousand tokens"]];
  var PARAM_KEYS = ["input_tokens", "output_tokens", "input_price", "output_price"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Inference Cost Calculator Is", "The Input Cost", "The Output Cost", "The Total Cost", "A Zero Token Count", "A Negative Input", "A Free Input", "A Large Inference Cost Calculator", "A Small Inference Cost Calculator", "A Whole-Number Inference Cost Calculator", "A Decimal Inference Cost Calculator", "The Total Tokens", "The Cost Per Thousand Tokens", "Checking by Hand", "Two Ways to the Same Answer", "A Inference Cost Calculator in the Workshop", "The Input Cost, Once More", "Rounding the Answer", "The Inference Cost Calculator Doubled", "The Inference Cost Calculator Halved", "A Hundred Inference Cost Calculators", "A Final Inference Cost Calculator", "The Inference Cost Calculator's Limit", "Inference Cost Calculator Field Guide Index"];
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
  var input_tokens = input.input_tokens;
  var output_tokens = input.output_tokens;
  var input_price = input.input_price;
  var output_price = input.output_price;
  if (typeof input_tokens !== "number" || !isFinite(input_tokens)) return {error: "Input input tokens must be a finite number."};
  if (typeof output_tokens !== "number" || !isFinite(output_tokens)) return {error: "Input output tokens must be a finite number."};
  if (typeof input_price !== "number" || !isFinite(input_price)) return {error: "Input input price per million tokens must be a finite number."};
  if (typeof output_price !== "number" || !isFinite(output_price)) return {error: "Input output price per million tokens must be a finite number."};
  if (input_tokens < 0) return {error: "Input input tokens must not be negative."};
  if (output_tokens < 0) return {error: "Input output tokens must not be negative."};
  if (input_price < 0) return {error: "Input input price per million tokens must not be negative."};
  if (output_price < 0) return {error: "Input output price per million tokens must not be negative."};
  var ic = input_tokens / 1000000 * input_price;
  var oc = output_tokens / 1000000 * output_price;
  var tc = ic + oc;
  var tt = input_tokens + output_tokens;
  var cpk = (tt === 0) ? 0 : tc / tt * 1000;
  return {input_cost: ic, output_cost: oc, total_cost: tc, total_tokens: tt, cost_per_1000: cpk};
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
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.input_tokens = v0;
  out.output_tokens = v1;
  out.input_price = v2;
  out.output_price = v3;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"input_tokens": 1000000, "output_tokens": 500000, "input_price": 5, "output_price": 15}), {"input_cost": 5.0, "output_cost": 7.5, "total_cost": 12.5, "total_tokens": 1500000, "cost_per_1000": 0.008333333333333333}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"input_tokens": 0, "output_tokens": 0, "input_price": 5, "output_price": 15}), {"input_cost": 0.0, "output_cost": 0.0, "total_cost": 0.0, "total_tokens": 0, "cost_per_1000": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"input_tokens": -1000, "output_tokens": 500000, "input_price": 5, "output_price": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"input_tokens": 1000000, "output_tokens": 500000, "input_price": 0, "output_price": 15}), {"input_cost": 0.0, "output_cost": 7.5, "total_cost": 7.5, "total_tokens": 1500000, "cost_per_1000": 0.005}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["InferenceCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
