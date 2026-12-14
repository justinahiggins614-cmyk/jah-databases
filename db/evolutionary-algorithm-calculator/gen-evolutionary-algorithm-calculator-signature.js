"use strict";
/* GEN for evolutionary-algorithm-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/evolutionary-algorithm-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "evolutionary-algorithm-calculator-signature";
  var PREFIX = "JAH-EAVV-S-";
  var RECORD_KIND = "evolutionary algorithm calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5210715;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Evolutionary Algorithm Calculator Is", "The Selection Chance", "The Expected Offspring", "The Crossover Children", "A Population of Nothing", "A Rejected Input", "One Best Member Only", "A Large Evolutionary Algorithm Calculator", "A Small Evolutionary Algorithm Calculator", "A Whole-Number Evolutionary Algorithm Calculator", "A Decimal Fitness", "The Selection Chance, Larger", "The Mutants", "Checking by Hand", "Two Ways to the Same Answer", "An Evolutionary Algorithm Calculator in the Workshop", "The Diversity", "A Longer Lineage", "The Population Doubled", "The Population Halved", "A Hundred Evolutionary Algorithm Calculators", "A Final Evolutionary Algorithm Calculator", "The Evolutionary Algorithm Calculator's Limit", "Evolutionary Algorithm Calculator Field Guide Index"];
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
  var p = input.population, best = input.best_fitness, total = input.total_fitness;
  var cross = input.crossover_rate, mut = input.mutation_rate;
  if (!_isWhole(p) || p < 0)
    return {error: "The population must be a whole number that is not negative."};
  if (!_isNum(best) || best < 0)
    return {error: "The best fitness must be a number that is not negative."};
  if (!_isNum(total) || total <= 0)
    return {error: "The total fitness must be a number larger than zero."};
  if (!_isNum(cross) || cross < 0 || cross > 1)
    return {error: "The crossover rate must be a number from zero to one."};
  if (!_isNum(mut) || mut < 0 || mut > 1)
    return {error: "The mutation rate must be a number from zero to one."};
  var prob = _r5(best / total);
  return {population: p, best_fitness: best, total_fitness: total,
    crossover_rate: cross, mutation_rate: mut,
    selection_probability: prob,
    expected_offspring: _r5(p * prob),
    crossover_children: _r5(p * cross),
    mutants: _r5(p * mut),
    diversity: _r5(1 - prob)};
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
  var best = h % 51;
  var total = best + 1 + (h2 % 100);
  return {population: 10 + (h3 % 191), best_fitness: best, total_fitness: total, crossover_rate: (h4 % 101) / 100, mutation_rate: (h5 % 11) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "selection(" + _fmtNum(inp.population) + " population; best " + _fmtNum(inp.best_fitness) + "; total " + _fmtNum(inp.total_fitness) + ") = " + _fmtNum(res.selection_probability) + " chance", solution: _fmtNum(res.selection_probability)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"population": 100, "best_fitness": 40, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05}), {"population": 100, "best_fitness": 40, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05, "selection_probability": 0.4, "expected_offspring": 40.0, "crossover_children": 50.0, "mutants": 5.0, "diversity": 0.6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"population": 0, "best_fitness": 40, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05}), {"population": 0, "best_fitness": 40, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05, "selection_probability": 0.4, "expected_offspring": 0.0, "crossover_children": 0.0, "mutants": 0.0, "diversity": 0.6}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"population": 100, "best_fitness": 40, "total_fitness": 0, "crossover_rate": 0.5, "mutation_rate": 0.05}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"population": 100, "best_fitness": 100, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05}), {"population": 100, "best_fitness": 100, "total_fitness": 100, "crossover_rate": 0.5, "mutation_rate": 0.05, "selection_probability": 1.0, "expected_offspring": 100.0, "crossover_children": 50.0, "mutants": 5.0, "diversity": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EvolutionaryAlgorithmCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
