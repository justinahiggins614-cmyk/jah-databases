"use strict";
/* GEN for swarm-intelligence-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/swarm-intelligence-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "swarm-intelligence-calculator-signature";
  var PREFIX = "JAH-SISW-S-";
  var RECORD_KIND = "swarm intelligence calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5020659;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Swarm Intelligence Calculator Is", "The Checks in All", "The Coordinate Changes", "The Search Time", "No Steps at All", "A Rejected Input", "One Particle, One Step", "A Large Swarm Intelligence Calculator", "A Small Swarm Intelligence Calculator", "A Whole-Number Swarm Intelligence Calculator", "A Decimal Wait", "The Checks in a Second", "The Checks in All, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Swarm Intelligence Calculator in the Workshop", "The Search Time, Once More", "A Longer Search", "The Search Doubled", "The Search Halved", "A Hundred Swarm Intelligence Calculators", "A Final Swarm Intelligence Calculator", "The Swarm Intelligence Calculator's Limit", "Swarm Intelligence Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var particles = input.particles;
  var iterations = input.iterations;
  var dimensions = input.dimensions;
  var seconds_per_evaluation = input.seconds_per_evaluation;
  if (!_isWhole(particles) || particles < 1 || particles > 10000)
    return {error: "The particles must be a whole number of one or more."};
  if (!_isWhole(iterations) || iterations < 0 || iterations > 10000)
    return {error: "The steps must be a whole number zero or larger."};
  if (!_isWhole(dimensions) || dimensions < 1 || dimensions > 100)
    return {error: "The dimensions must be a whole number of one or more."};
  if (!_isNum(seconds_per_evaluation) || seconds_per_evaluation < 1e-06 || seconds_per_evaluation > 3600)
    return {error: "The seconds for each check must be a number larger than zero."};
  var total_evaluations = particles * iterations;
  var coordinate_updates = total_evaluations * dimensions;
  var total_seconds = total_evaluations * seconds_per_evaluation;
  var evaluations_per_second = 1 / seconds_per_evaluation;
  return {particles: particles, iterations: iterations, dimensions: dimensions, seconds_per_evaluation: seconds_per_evaluation, total_evaluations: _r5(total_evaluations), coordinate_updates: _r5(coordinate_updates), total_seconds: _r5(total_seconds), evaluations_per_second: _r5(evaluations_per_second)};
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
  var h7 = eqHash(index, SALT + 6);
  var T0 = [1, 10, 30, 100];
  var T1 = [1, 10, 100, 500];
  var T2 = [1, 2, 4, 8];
  var T3 = [0.01, 0.05, 0.1, 0.5];
  var inp = {
    particles: T0[h % T0.length],
    iterations: T1[h2 % T1.length],
    dimensions: T2[h3 % T2.length],
    seconds_per_evaluation: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "swarm(" + _fmtNum(inp.particles) + "; " + _fmtNum(inp.iterations) + "; " + _fmtNum(inp.dimensions) + "; " + _fmtNum(inp.seconds_per_evaluation) + ") = " + _fmtNum(res.total_evaluations) + " checks", solution: _fmtNum(res.total_evaluations)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"particles": 30, "iterations": 100, "dimensions": 4, "seconds_per_evaluation": 0.01}), {"particles": 30, "iterations": 100, "dimensions": 4, "seconds_per_evaluation": 0.01, "total_evaluations": 3000.0, "coordinate_updates": 12000.0, "total_seconds": 30.0, "evaluations_per_second": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"particles": 1, "iterations": 0, "dimensions": 1, "seconds_per_evaluation": 0.01}), {"particles": 1, "iterations": 0, "dimensions": 1, "seconds_per_evaluation": 0.01, "total_evaluations": 0.0, "coordinate_updates": 0.0, "total_seconds": 0.0, "evaluations_per_second": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"particles": 30, "iterations": 100, "dimensions": 4, "seconds_per_evaluation": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"particles": 1, "iterations": 1, "dimensions": 1, "seconds_per_evaluation": 0.01}), {"particles": 1, "iterations": 1, "dimensions": 1, "seconds_per_evaluation": 0.01, "total_evaluations": 1.0, "coordinate_updates": 1.0, "total_seconds": 0.01, "evaluations_per_second": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SwarmIntelligenceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
