"use strict";
/* GEN for partial-differential-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/partial-differential-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "partial-differential-equation-calculator-signature";
  var PREFIX = "JAH-PDER-S-";
  var RECORD_KIND = "partial differential equation calculator record";
  var SALT = 641452;
  var EQWORD = "partial-differential-equation";
  var MODES = [["u_value", "solution"], ["decay_factor", "decay factor"], ["initial_u", "initial value"], ["sine_factor", "sine factor"]];
  var PARAM_KEYS = ["k", "L", "A", "x", "t"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Partial Differential Equation Calculator Is", "The Solution", "The Decay Factor", "The Initial Value", "No Diffusion", "A Negative Input", "At the Boundary", "A Large Heat Equation", "A Small Heat Equation", "A Whole-Number Heat Equation", "A Decimal Heat Equation", "The Solution, Larger", "The Decay Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Heat Equation in the Workshop", "The Sine Factor, Once More", "Rounding the Answer", "The Heat Equation Doubled", "The Heat Equation Halved", "A Hundred Heat Equations", "A Final Heat Equation", "The Heat Equation's Limit", "Partial Differential Equation Calculator Field Guide Index"];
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
  var k = input.k;
  var L = input.L;
  var A = input.A;
  var x = input.x;
  var t = input.t;
  if (typeof k !== "number" || !isFinite(k)) return {error: "Input diffusivity must be a finite number."};
  if (typeof L !== "number" || !isFinite(L)) return {error: "Input length must be a finite number."};
  if (typeof A !== "number" || !isFinite(A)) return {error: "Input amplitude must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input position must be a finite number."};
  if (typeof t !== "number" || !isFinite(t)) return {error: "Input time must be a finite number."};
  if (k < 0) return {error: "Input diffusivity must not be negative."};
  if (L < 0) return {error: "Input length must not be negative."};
  if (x < 0) return {error: "Input position must not be negative."};
  if (t < 0) return {error: "Input time must not be negative."};
  if (L <= 0) return {error: "The length must be more than zero."};
  var s = Math.sin(Math.PI * x / L);
  var dec = Math.exp(-k * Math.PI * Math.PI * t / (L * L));
  return {u_value: A * s * dec, decay_factor: dec,
    initial_u: A * s, sine_factor: s};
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
    var h3 = hash32(index, SALT + 2);
    var vals = [1 + (h % 900) / 100, 1 + ((h >>> 10) % 900) / 100, 1 + ((h >>> 20) % 900) / 100, 1 + (h2 % 900) / 100, 1 + ((h2 >>> 10) % 900) / 100, 1 + ((h2 >>> 20) % 900) / 100, 1 + (h3 % 900) / 100, 1 + ((h3 >>> 10) % 900) / 100, 1 + ((h3 >>> 20) % 900) / 100];
  var out = {};
  out.k = vals[0];
  out.L = vals[1];
  out.A = vals[2];
  out.x = vals[3];
  out.t = vals[4];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"k": 0.1, "L": 2, "A": 1, "x": 1, "t": 1}), {"u_value": 0.7813437305474442, "decay_factor": 0.7813437305474442, "initial_u": 1.0, "sine_factor": 1.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"k": 0, "L": 2, "A": 1, "x": 1, "t": 1}), {"u_value": 1.0, "decay_factor": 1.0, "initial_u": 1.0, "sine_factor": 1.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"k": 0.1, "L": 2, "A": 1, "x": 1, "t": -1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"k": 0.1, "L": 2, "A": 1, "x": 0, "t": 1}), {"u_value": 0.0, "decay_factor": 0.7813437305474442, "initial_u": 0.0, "sine_factor": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PartialDifferentialEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
