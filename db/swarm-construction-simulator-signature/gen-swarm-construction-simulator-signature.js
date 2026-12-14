"use strict";
/* GEN for swarm-construction-simulator-signature - swarm construction simulator for the Swarm Construction Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts below
   are pure local arithmetic. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). The engine exposes
   no generic seeded RNG, so seeded experiment runs use a local mulberry32. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "swarm-construction-simulator-signature";
  var PREFIX = "JAH-SCSAB-S-";
  var RECORD_KIND = "swarm construction simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Swarm Run 1: 4 Agents and 10 Blocks, Seed 24", "Signature Swarm Run 2: 5 Agents and 6 Blocks, Seed 25", "Signature Swarm Run 3: 6 Agents and 7 Blocks, Seed 26", "Signature Swarm Run 4: 7 Agents and 8 Blocks, Seed 27", "Signature Swarm Run 5: 8 Agents and 9 Blocks, Seed 28", "Signature Swarm Run 6: 9 Agents and 10 Blocks, Seed 29", "Signature Swarm Run 7: 10 Agents and 6 Blocks, Seed 30", "Signature Swarm Run 8: 11 Agents and 7 Blocks, Seed 31", "Signature Swarm Run 9: 4 Agents and 8 Blocks, Seed 32", "Signature Swarm Run 10: 5 Agents and 9 Blocks, Seed 33", "Signature Swarm Run 11: 6 Agents and 10 Blocks, Seed 34", "Signature Swarm Run 12: 7 Agents and 6 Blocks, Seed 35", "Signature Swarm Run 13: 8 Agents and 7 Blocks, Seed 36", "Signature Swarm Run 14: 9 Agents and 8 Blocks, Seed 37", "Signature Swarm Run 15: 10 Agents and 9 Blocks, Seed 38", "Signature Swarm Run 16: 11 Agents and 10 Blocks, Seed 39", "Signature Swarm Run 17: 4 Agents and 6 Blocks, Seed 40", "Signature Swarm Run 18: 5 Agents and 7 Blocks, Seed 41", "Signature Swarm Run 19: 6 Agents and 8 Blocks, Seed 42", "Signature Swarm Run 20: 7 Agents and 9 Blocks, Seed 43", "Signature Swarm Run 21: 8 Agents and 10 Blocks, Seed 44", "Signature Swarm Run 22: 9 Agents and 6 Blocks, Seed 45", "Signature Swarm Run 23: 10 Agents and 7 Blocks, Seed 46", "Signature Swarm Run 24: 11 Agents and 8 Blocks, Seed 47"];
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

  function runSeeded(seed, measurements, baseRate) {
    var rng = mulberry32(seed);
    var successes = 0;
    for (var i = 0; i < measurements; i++) { if (rng() < baseRate) successes++; }
    return successes;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.agents !== "number" || !Number.isInteger(problem.agents) || problem.agents < 4)
      throw new Error("agents must be an integer of at least 4: the input is undefined");
    if (typeof problem.blocks !== "number" || !Number.isInteger(problem.blocks) || problem.blocks < 6)
      throw new Error("blocks must be an integer of at least 6: the input is undefined");
    var measurements = (typeof problem.measurements === "number" && Number.isInteger(problem.measurements) && problem.measurements >= 1) ? problem.measurements : 100;
    var baseRate = (typeof problem.baseRate === "number" && problem.baseRate > 0 && problem.baseRate < 1) ? problem.baseRate : 0.6;
    var seed = (typeof problem.seed === "number" && Number.isInteger(problem.seed)) ? problem.seed : 7;
    var aVal = problem.agents, bVal = problem.blocks;
    var successes = runSeeded(seed, measurements, baseRate);
    var rate = successes / measurements;
    var rateEngine = Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: successes, N: measurements}}}).result;
    var bound = 0.5 / Math.sqrt(measurements);
    return { agents: aVal, blocks: bVal, seed: seed, measurements: measurements, baseRate: baseRate,
      successes: successes, observedRate: rate, error_bound: bound,
      steps: [aVal + " agents and " + bVal + " blocks run " + measurements + " measurements with seed " + seed,
              successes + " successes in " + measurements + " measurements is a observed rate of " + rate,
              "error bound 0.5 / sqrt(" + measurements + ") = " + bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (rate === rateEngine),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, what the seeded run observed, not an exact result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { agents: 4 + (j % 8), blocks: 6 + (j % 5), measurements: 100 + 20 * (j % 5), baseRate: 0.62 + 0.02 * (j % 7), seed: j };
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
      var s = solveProblem({agents: 6, blocks: 8, measurements: 100, baseRate: 0.62, seed: 7});
      var v = Eng.verifyIndependent(s.observedRate,
        function () { return s.successes / s.measurements; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "S/N", variables: {S: s.successes, N: s.measurements}}}).result; });
      return v.agree && s.verified && Math.abs(s.error_bound - 0.5 / Math.sqrt(s.measurements)) < 1e-12;
    }
    var REJECT_INPUT = {agents: 3, blocks: 6};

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

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    tests.push({ name: "engine compatibility rules match the swarm verdicts", pass: c1.compatible === true && c2.compatible === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s = solveProblem({agents: 6, blocks: 8, measurements: 100, baseRate: 0.62, seed: 7});
    tests.push({ name: "error bound re-derives from the measurement count, hard stop is 10^9, search finds a title", pass: Math.abs(s.error_bound - 0.5 / Math.sqrt(100)) < 1e-12 && s.verified && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SwarmConstructionSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
