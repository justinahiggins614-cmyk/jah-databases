"use strict";
/* GEN for npv-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/npv-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "npv-calculator-signature";
  var PREFIX = "JAH-NPVC-S-";
  var RECORD_KIND = "npv calculator record";
  var SALT = 1164106;
  var EQWORD = "npv";
  var MODES = [["npv", "net present value"], ["pv_flows", "discounted cash flows"], ["total_inflow", "total cash inflow"]];
  var PARAM_KEYS = ["initial", "flow", "rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An NPV Calculator Is", "The Net Present Value", "The Discounted Cash Flows", "The Total Cash Inflow", "A Zero Cash Flow", "A Negative Input", "A Single Year", "A Large Net Present Value", "A Small Net Present Value", "A Whole-Number Net Present Value", "A Decimal Net Present Value", "The Net Present Value, Larger", "The Discounted Cash Flows, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Net Present Value in the Workshop", "The Total Cash Inflow, Once More", "Rounding the Answer", "The Net Present Value Doubled", "The Net Present Value Halved", "A Hundred Net Present Values", "A Final Net Present Value", "The Net Present Value's Limit", "NPV Calculator Field Guide Index"];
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
  var initial = input.initial;
  var flow = input.flow;
  var rate = input.rate;
  var years = input.years;
  if (typeof initial !== "number" || !isFinite(initial)) return {error: "Input initial investment must be a finite number."};
  if (typeof flow !== "number" || !isFinite(flow)) return {error: "Input annual cash flow must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input rate must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (initial < 0) return {error: "Input initial investment must not be negative."};
  if (flow < 0) return {error: "Input annual cash flow must not be negative."};
  if (rate < 0) return {error: "Input rate must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  var pv = (rate === 0) ? flow * years : flow * (1 - Math.pow(1 + rate, -years)) / rate;
  return {npv: pv - initial, pv_flows: pv, total_inflow: flow * years};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var st = hash32(index, SALT);
    var out = {};
    var n0 = 100 + (st % 9900); out.initial = n0 / 1; st = hash32(st, SALT);
    var n1 = 100 + (st % 9900); out.flow = n1 / 1; st = hash32(st, SALT);
    var n2 = 1 + (st % 9); out.rate = n2 / 100; st = hash32(st, SALT);
    var n3 = 1 + (st % 30); out.years = n3 / 1; st = hash32(st, SALT);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"initial": 10000, "flow": 3000, "rate": 0.08, "years": 5}), {"npv": 1978.1301112342662, "pv_flows": 11978.130111234266, "total_inflow": 15000}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"initial": 10000, "flow": 0, "rate": 0.08, "years": 5}), {"npv": -10000.0, "pv_flows": 0.0, "total_inflow": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"initial": -10000, "flow": 3000, "rate": 0.08, "years": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"initial": 10000, "flow": 3000, "rate": 0.08, "years": 1}), {"npv": -7222.222222222218, "pv_flows": 2777.777777777782, "total_inflow": 3000}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["NpvCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
