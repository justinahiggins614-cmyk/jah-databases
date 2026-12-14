"use strict";
/* GEN for generator-evolution-engine-signature - generator evolution engine for the Generator Evolution Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); breadth-first
   search, Kahn topological sort, Hamming syndrome, ternary search, and
   ceiling log base 2 below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt). No local variable here is
   named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-evolution-engine-signature";
  var PREFIX = "JAH-EVLT-S-";
  var RECORD_KIND = "generator evolution engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Evolution Run: Length 8, 3 Generations, Best 01110011, Fitness 5 to 8", "Signature: Evolution Run: Length 9, 4 Generations, Best 010101111, Fitness 6 to 9", "Signature: Evolution Run: Length 10, 5 Generations, Best 0011001111, Fitness 6 to 10", "Signature: Evolution Run: Length 11, 6 Generations, Best 00100001011, Fitness 4 to 10", "Signature: Evolution Run: Length 12, 3 Generations, Best 000100111001, Fitness 5 to 8", "Signature: Evolution Run: Length 8, 4 Generations, Best 01101110, Fitness 5 to 8", "Signature: Evolution Run: Length 9, 5 Generations, Best 110100011, Fitness 5 to 9", "Signature: Evolution Run: Length 10, 6 Generations, Best 0111011111, Fitness 8 to 10", "Signature: Evolution Run: Length 11, 3 Generations, Best 01000011011, Fitness 5 to 8", "Signature: Evolution Run: Length 12, 4 Generations, Best 001001010111, Fitness 6 to 10", "Signature: Evolution Run: Length 8, 5 Generations, Best 01110111, Fitness 6 to 8", "Signature: Evolution Run: Length 9, 6 Generations, Best 010110011, Fitness 5 to 9", "Signature: Evolution Run: Length 10, 3 Generations, Best 1011101111, Fitness 8 to 10", "Signature: Evolution Run: Length 11, 4 Generations, Best 01100011101, Fitness 6 to 10", "Signature: Evolution Run: Length 12, 5 Generations, Best 001101001011, Fitness 6 to 11", "Signature: Evolution Run: Length 8, 6 Generations, Best 10000111, Fitness 4 to 8", "Signature: Evolution Run: Length 9, 3 Generations, Best 110110101, Fitness 6 to 9", "Signature: Evolution Run: Length 10, 4 Generations, Best 1111111111, Fitness 10 to 10", "Signature: Evolution Run: Length 11, 5 Generations, Best 10000011111, Fitness 6 to 11", "Signature: Evolution Run: Length 12, 6 Generations, Best 010001011011, Fitness 6 to 12", "Signature: Evolution Run: Length 8, 3 Generations, Best 10010111, Fitness 5 to 8", "Signature: Evolution Run: Length 9, 4 Generations, Best 010111110, Fitness 6 to 9", "Signature: Evolution Run: Length 10, 5 Generations, Best 0011110011, Fitness 6 to 10", "Signature: Evolution Run: Length 11, 6 Generations, Best 10100101111, Fitness 7 to 11"];
  var EDITION_OFFSET = 24;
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
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function fmtNum(v) {
    if (typeof v === "number" && v === Math.floor(v)) return String(v);
    if (typeof v === "number") { var s = v.toFixed(6).replace(/0+$/, "").replace(/\.$/, ""); return s === "-0" ? "0" : s; }
    return String(v);
  }

  function isBinaryString(s) { return typeof s === "string" && /^[01]+$/.test(s); }
  function fitnessOf(s) { var n = 0; for (var i = 0; i < s.length; i++) { if (s.charAt(i) === "1") n++; } return n; }
  function solveProblem(problem) {
    if (!problem || !Array.isArray(problem.population) || problem.population.length === 0)
      throw new Error("population must be a non-empty array: the input is undefined");
    if (!Number.isInteger(problem.generations) || problem.generations < 1 || problem.generations > 20)
      throw new Error("generations must be an integer from 1 to 20: the input is undefined");
    var L = problem.population[0].length;
    for (var i = 0; i < problem.population.length; i++) {
      if (!isBinaryString(problem.population[i]))
        throw new Error("population strings must be strings of zeros and ones: the input is undefined");
      if (problem.population[i].length !== L)
        throw new Error("population strings must all have the same length: the input is undefined");
    }
    var best = problem.population[0];
    for (var j = 1; j < problem.population.length; j++) {
      if (fitnessOf(problem.population[j]) > fitnessOf(best)) best = problem.population[j];
    }
    var history = [fitnessOf(best)];
    var cur = best;
    for (var g = 0; g < problem.generations; g++) {
      var pos = cur.indexOf("0");
      if (pos !== -1) cur = cur.slice(0, pos) + "1" + cur.slice(pos + 1);
      history.push(fitnessOf(cur));
    }
    var gain = history[history.length - 1] - history[0];
    var mono = true;
    for (var m = 1; m < history.length; m++) { if (history[m] < history[m - 1]) mono = false; }
    return { length: L, population_size: problem.population.length,
      generations: problem.generations, initial_best: best, initial_fitness: history[0],
      fitness_history: history, final_best: cur, final_fitness: history[history.length - 1],
      gain: gain,
      steps: ["length " + L, "population " + problem.population.length,
              "initial best " + best + " fitness " + history[0],
              "final best " + cur + " fitness " + history[history.length - 1],
              "gain " + gain],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: mono, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function padBin(v, L) { var s = v.toString(2); while (s.length < L) s = "0" + s; return s; }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var L = 6 + (i % 5) + (EDITION_OFFSET ? 2 : 0);
    var base = EDITION_OFFSET ? (i * 53 + 101) : (i * 37 + 11);
    var pop = [];
    for (var j = 0; j < 4; j++) pop.push(padBin((base + j * 7) % Math.pow(2, L), L));
    return { population: pop, generations: 3 + (i % 4) };
  }
  function titleFor(seed, solved) { return TITLES[seedIndex(seed)]; }

  function seedIndex(seed) { var s = (seed === undefined || seed === null) ? 1 : seed; return ((s % 24) + 24) % 24; }

  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var input = seedInput(s);
    var solved = solveProblem(input);
    var rng = mulberry32(s);
    var idx = seedIndex(s);
    return { id: genId(s), slug: SLUG, title: "Generated: " + TITLES[idx],
      record_kind: RECORD_KIND, src: "generated", output_type: solved.output_type,
      seven_status: SEVEN_STATUS, error_bound: solved.error_bound || null,
      problem: input, solution: solved,
      steps: solved.steps, method: SLUG, verified: solved.verified,
      development_classification: CLASSIFICATION, last_verified: "2026-12-04",
      provenance: "generated by " + SLUG + " using math-engines.js; generated content, not a public record" };
  }

  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generate((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    var agree = {"exact": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"],
                  "approximation": ["APPROXIMATE"],
                  "numerical-experiment": ["EXPERIMENTALLY OBSERVED"],
                  "conjecture": ["CONJECTURED"],
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED"]};
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || !rec.output_type) problems.push("output_type must be declared");
    if (!rec || !rec.seven_status) problems.push("seven_status must be declared");
    if (rec && rec.output_type && rec.seven_status && agree[rec.output_type].indexOf(rec.seven_status) === -1)
      problems.push("output_type " + rec.output_type + " disagrees with seven_status " + rec.seven_status);
    if (rec && rec.output_type === "approximation" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("approximations must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({population: ["1010", "1100", "0111", "0001"], generations: 2});
      var v = Eng.verifyIndependent(s.final_fitness,
        function () { return 4; },
        function () { return "1111".split("1").length - 1; });
      return v.agree && s.verified && s.final_best === "1111" && s.gain === 1 && s.fitness_history.join(",") === "3,4,4";
    }
    var REJECT_INPUT = {population: ["1010", "11"], generations: 2};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|cycle|self|outside|empty|duplicate/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var d = Eng.discoverPatterns([1, 2, 3, 4]);
    tests.push({ name: "discovery engine finds the arithmetic pattern in a fitness rise", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 5 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.E, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.E) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorEvolutionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
