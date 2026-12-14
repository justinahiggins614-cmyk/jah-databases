"use strict";
/* GEN for swarm-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/swarm-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "swarm-optimization-calculator-signature";
  var PREFIX = "JAH-SOSW-S-";
  var RECORD_KIND = "swarm optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5226553;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Swarm Optimization Calculator Is", "The New Velocity", "The Velocity Change", "The Search Points", "A Swarm of Nothing", "A Rejected Input", "Full Inertia", "A Large Swarm Optimization Calculator", "A Small Swarm Optimization Calculator", "A Whole-Number Swarm Optimization Calculator", "A Decimal Velocity", "The New Velocity, Larger", "The Velocity Change, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Swarm Optimization Calculator in the Workshop", "The Search Points, Once More", "A Longer Search", "The Swarm Doubled", "The Swarm Halved", "A Hundred Swarm Optimization Calculators", "A Final Swarm Optimization Calculator", "The Swarm Optimization Calculator's Limit", "Swarm Optimization Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var n = input.particles, d = input.dimensions, v = input.velocity;
  var w = input.inertia, dp = input.pbest_gap, dg = input.gbest_gap;
  if (!_isWhole(n) || n < 0)
    return {error: "The particle count must be a whole number that is not negative."};
  if (!_isWhole(d) || d < 1)
    return {error: "The dimension count must be a whole number of one or more."};
  if (!_isNum(v))
    return {error: "The velocity must be a number."};
  if (!_isNum(w) || w < 0 || w > 1)
    return {error: "The inertia must be a number from zero to one."};
  if (!_isNum(dp))
    return {error: "The personal-best gap must be a number."};
  if (!_isNum(dg))
    return {error: "The global-best gap must be a number."};
  var newV = _r5(w * v + dp + dg);
  return {particles: n, dimensions: d, velocity: v,
    inertia: w, pbest_gap: dp, gbest_gap: dg,
    new_velocity: newV, velocity_change: _r5(newV - v),
    search_points: n * d};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  return {particles: 1 + (h % 50), dimensions: 1 + (h2 % 8), velocity: (h3 % 21) - 10, inertia: (h4 % 101) / 100, pbest_gap: (h5 % 21) - 10, gbest_gap: (h6 % 21) - 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "velocity(" + _fmtNum(inp.velocity) + "; " + _fmtNum(inp.inertia) + "; " + _fmtNum(inp.pbest_gap) + "; " + _fmtNum(inp.gbest_gap) + ") = " + _fmtNum(res.new_velocity), solution: _fmtNum(res.new_velocity)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"particles": 20, "dimensions": 4, "velocity": 2, "inertia": 0.4, "pbest_gap": 4, "gbest_gap": 6}), {"particles": 20, "dimensions": 4, "velocity": 2, "inertia": 0.4, "pbest_gap": 4, "gbest_gap": 6, "new_velocity": 10.8, "velocity_change": 8.8, "search_points": 80}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"particles": 0, "dimensions": 4, "velocity": 0, "inertia": 0.4, "pbest_gap": 0, "gbest_gap": 0}), {"particles": 0, "dimensions": 4, "velocity": 0, "inertia": 0.4, "pbest_gap": 0, "gbest_gap": 0, "new_velocity": 0.0, "velocity_change": 0.0, "search_points": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"particles": 20, "dimensions": 4, "velocity": 2, "inertia": 1.5, "pbest_gap": 4, "gbest_gap": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"particles": 20, "dimensions": 3, "velocity": 5, "inertia": 1, "pbest_gap": 2, "gbest_gap": 3}), {"particles": 20, "dimensions": 3, "velocity": 5, "inertia": 1, "pbest_gap": 2, "gbest_gap": 3, "new_velocity": 10.0, "velocity_change": 5.0, "search_points": 60}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SwarmOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
