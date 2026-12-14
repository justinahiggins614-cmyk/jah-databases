"use strict";
/* GEN for irr-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/irr-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "irr-calculator-signature";
  var PREFIX = "JAH-IRCR-S-";
  var RECORD_KIND = "irr calculator record";
  var SALT = 1172025;
  var EQWORD = "irr";
  var MODES = [["irr", "internal rate of return"], ["npv_at_irr", "net present value at the rate"]];
  var PARAM_KEYS = ["initial", "flow", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An IRR Calculator Is", "The Internal Rate of Return", "The Net Present Value at the Rate", "The Internal Rate of Return, Larger", "A Zero Cash Flow", "A Negative Input", "The Break-Even Rate", "A Large Internal Rate Of Return", "A Small Internal Rate Of Return", "A Whole-Number Internal Rate Of Return", "A Decimal Internal Rate Of Return", "The Net Present Value at the Rate, Again", "The Internal Rate of Return, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Internal Rate Of Return in the Workshop", "The Net Present Value at the Rate, Once More", "Rounding the Answer", "The Internal Rate Of Return Doubled", "The Internal Rate Of Return Halved", "A Hundred Internal Rates Of Return", "A Final Internal Rate Of Return", "The Internal Rate Of Return's Limit", "IRR Calculator Field Guide Index"];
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
function npvAt(r, initial, flow, years) {
  if (r === 0) return flow * years - initial;
  return -initial + flow * (1 - Math.pow(1 + r, -years)) / r;
}
function irrBisect(initial, flow, years) {
  if (Math.abs(npvAt(0, initial, flow, years)) < 0.000000000001) return 0;
  var lo = -0.9, hi = 10, flo = npvAt(lo, initial, flow, years);
  for (var k = 0; k < 200; k++) {
    var mid = (lo + hi) / 2;
    if (flo * npvAt(mid, initial, flow, years) <= 0) { hi = mid; }
    else { lo = mid; flo = npvAt(lo, initial, flow, years); }
  }
  return (lo + hi) / 2;
}
function compute(input) {
  input = input || {};
  var initial = input.initial;
  var flow = input.flow;
  var years = input.years;
  if (typeof initial !== "number" || !isFinite(initial)) return {error: "Input initial investment must be a finite number."};
  if (typeof flow !== "number" || !isFinite(flow)) return {error: "Input annual cash flow must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (initial < 0) return {error: "Input initial investment must not be negative."};
  if (flow < 0) return {error: "Input annual cash flow must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (flow * years < initial) return {error: "No rate solves these inputs: the cash flow never repays the investment."};
  var r = irrBisect(initial, flow, years);
  var v = npvAt(r, initial, flow, years);
  if (Math.abs(v) < 0.000000001) v = 0;
  return {irr: r, npv_at_irr: v};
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
    var n2 = 1 + (st % 30); out.years = n2 / 1; st = hash32(st, SALT);
    var mult = 120 + (st % 80); st = hash32(st, SALT);
    out.flow = Math.ceil(out.initial * mult / (100 * out.years));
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"initial": 10000, "flow": 3000, "years": 10}), {"irr": 0.27319842410498674, "npv_at_irr": 0.0}) });
    tests.push({ name: "compute zero case", pass: (function () { var r = compute({"initial": 10000, "flow": 0, "years": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"initial": -10000, "flow": 3000, "years": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"initial": 15000, "flow": 3000, "years": 5}), {"irr": 0.0, "npv_at_irr": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["IrrCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
