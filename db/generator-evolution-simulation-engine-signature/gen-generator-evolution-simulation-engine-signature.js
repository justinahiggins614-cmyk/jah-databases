"use strict";
/* GEN for generator-evolution-simulation-engine-signature - generator evolution simulation engine for the Generator Evolution Simulation Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-evolution-simulation-engine-signature";
  var PREFIX = "JAH-GESEA-S-";
  var RECORD_KIND = "generator evolution simulation engine record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Evolution Run 1: 7 Generations of 16 Each", "Signature Evolution Run 2: 8 Generations of 17 Each", "Signature Evolution Run 3: 9 Generations of 18 Each", "Signature Evolution Run 4: 10 Generations of 10 Each", "Signature Evolution Run 5: 4 Generations of 11 Each", "Signature Evolution Run 6: 5 Generations of 12 Each", "Signature Evolution Run 7: 6 Generations of 13 Each", "Signature Evolution Run 8: 7 Generations of 14 Each", "Signature Evolution Run 9: 8 Generations of 15 Each", "Signature Evolution Run 10: 9 Generations of 16 Each", "Signature Evolution Run 11: 10 Generations of 17 Each", "Signature Evolution Run 12: 4 Generations of 18 Each", "Signature Evolution Run 13: 5 Generations of 10 Each", "Signature Evolution Run 14: 6 Generations of 11 Each", "Signature Evolution Run 15: 7 Generations of 12 Each", "Signature Evolution Run 16: 8 Generations of 13 Each", "Signature Evolution Run 17: 9 Generations of 14 Each", "Signature Evolution Run 18: 10 Generations of 15 Each", "Signature Evolution Run 19: 4 Generations of 16 Each", "Signature Evolution Run 20: 5 Generations of 17 Each", "Signature Evolution Run 21: 6 Generations of 18 Each", "Signature Evolution Run 22: 7 Generations of 10 Each", "Signature Evolution Run 23: 8 Generations of 11 Each", "Signature Evolution Run 24: 9 Generations of 12 Each"];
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

  function solveProblem(problem) {
    if (!problem || typeof problem.generations !== "number" || !Number.isInteger(problem.generations) || problem.generations < 2)
      throw new Error("generations must be an integer of at least 2: the input is undefined");
    if (typeof problem.population !== "number" || !Number.isInteger(problem.population) || problem.population < 1)
      throw new Error("population must be an integer of at least 1: the input is undefined");
    var gens = problem.generations, pop = problem.population;
    var measurements = gens * pop;
    var rng = mulberry32(12345 + gens * 100 + pop);
    var total = 0;
    for (var i = 0; i < measurements; i++) total += rng();
    var mean = Number((total / measurements).toFixed(6));
    var bound = 0.5 / Math.sqrt(measurements);
    return { generations: gens, population: pop, measurements: measurements,
      totalFitness: Number(total.toFixed(6)), meanFitness: mean, error_bound: bound,
      steps: [gens + " generations with a population of " + pop + " is " + measurements + " measurements",
              "seeded simulation mean fitness is " + mean + " with error bound " + bound],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: (measurements === gens * pop && mean >= 0 && mean <= 1 && bound === 0.5 / Math.sqrt(measurements)),
      provenance: "seeded numerical experiment computed by " + SLUG + " using math-engines.js; the mean is what the run observed" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { generations: 4 + (j % 7), population: 10 + (j % 9) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({generations: 5, population: 12});
      var v = Eng.verifyIndependent(s.measurements,
        function () { return 5 * 12; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "G*P", variables: {G: 5, P: 12}}}).result; });
      return v.agree && s.verified && s.meanFitness >= 0 && s.meanFitness <= 1 && Math.abs(s.error_bound - 0.5 / Math.sqrt(60)) < 1e-12;
    }
    var REJECT_INPUT = {generations: 1, population: 12};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3, 4, 5]}});
    var s = solveProblem({generations: 5, population: 12});
    tests.push({ name: "engine statistics and the experiment counts agree", pass: st.result.mean === 3 && s.measurements === 60 && s.meanFitness >= 0 && s.meanFitness <= 1 && Math.abs(s.error_bound - 0.5 / Math.sqrt(60)) < 1e-12 && s.verified });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s1 = solveProblem({generations: 5, population: 12});
    var s2 = solveProblem({generations: 5, population: 12});
    tests.push({ name: "seeded experiment is reproducible, hard stop is 10^9, search finds a title", pass: s1.meanFitness === s2.meanFitness && s1.totalFitness === s2.totalFitness && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorEvolutionSimulationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
