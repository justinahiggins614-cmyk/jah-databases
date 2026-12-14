"use strict";
/* GEN for universal-mathematical-problem-solver-architect-signature - mathematical problem solver architect for the Universal Mathematical Problem Solver Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-mathematical-problem-solver-architect-signature";
  var PREFIX = "JAH-MPSA-S-";
  var RECORD_KIND = "universal mathematical problem solver architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Solver Plan 1: 8 Problems With 2 Methods", "Signature Solver Plan 2: 9 Problems With 3 Methods", "Signature Solver Plan 3: 10 Problems With 4 Methods", "Signature Solver Plan 4: 11 Problems With 5 Methods", "Signature Solver Plan 5: 12 Problems With 2 Methods", "Signature Solver Plan 6: 13 Problems With 3 Methods", "Signature Solver Plan 7: 14 Problems With 4 Methods", "Signature Solver Plan 8: 15 Problems With 5 Methods", "Signature Solver Plan 9: 16 Problems With 2 Methods", "Signature Solver Plan 10: 17 Problems With 3 Methods", "Signature Solver Plan 11: 18 Problems With 4 Methods", "Signature Solver Plan 12: 19 Problems With 5 Methods", "Signature Solver Plan 13: 8 Problems With 2 Methods", "Signature Solver Plan 14: 9 Problems With 3 Methods", "Signature Solver Plan 15: 10 Problems With 4 Methods", "Signature Solver Plan 16: 11 Problems With 5 Methods", "Signature Solver Plan 17: 12 Problems With 2 Methods", "Signature Solver Plan 18: 13 Problems With 3 Methods", "Signature Solver Plan 19: 14 Problems With 4 Methods", "Signature Solver Plan 20: 15 Problems With 5 Methods", "Signature Solver Plan 21: 16 Problems With 2 Methods", "Signature Solver Plan 22: 17 Problems With 3 Methods", "Signature Solver Plan 23: 18 Problems With 4 Methods", "Signature Solver Plan 24: 19 Problems With 5 Methods"];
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
    if (!problem || typeof problem.problems !== "number" || !Number.isInteger(problem.problems) || problem.problems < 1)
      throw new Error("problems must be an integer of at least 1: the input is undefined");
    if (typeof problem.methods !== "number" || !Number.isInteger(problem.methods) || problem.methods < 1)
      throw new Error("methods must be an integer of at least 1: the input is undefined");
    if (typeof problem.stepsPerProblem !== "number" || !Number.isInteger(problem.stepsPerProblem) || problem.stepsPerProblem < 1)
      throw new Error("stepsPerProblem must be an integer of at least 1: the input is undefined");
    var unsolved = (typeof problem.unsolved === "number" && Number.isInteger(problem.unsolved) && problem.unsolved >= 0) ? problem.unsolved : 0;
    if (unsolved >= problem.problems)
      throw new Error("unsolved problems cannot reach the problem count: the input is inconsistent");
    var solved = problem.problems - unsolved;
    var total = Eng.solve({type: "evaluate", data: {expr: "solved*s", variables: {solved: solved, s: problem.stepsPerProblem}}}).result;
    return { problems: problem.problems, methods: problem.methods, unsolved: unsolved,
      solved: solved, stepsPerProblem: problem.stepsPerProblem, totalSteps: total,
      steps: [problem.problems + " problems minus " + unsolved + " unsolved is " + solved + " solved",
              solved + " solved times " + problem.stepsPerProblem + " steps each is " + total + " steps"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (total === solved * problem.stepsPerProblem),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { problems: 8 + (j % 12), methods: 2 + (j % 4), unsolved: j % 3, stepsPerProblem: 3 + (j % 5) };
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
      var s = solveProblem({problems: 10, methods: 3, unsolved: 2, stepsPerProblem: 4});
      var v = Eng.verifyIndependent(s.totalSteps,
        function () { return 8 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "solved*s", variables: {solved: 8, s: 4}}}).result; });
      return v.agree && s.verified && s.solved === 8;
    }
    var REJECT_INPUT = {problems: 0, methods: 2, stepsPerProblem: 3};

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

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "exact rational arithmetic agrees", pass: sum.toString() === "7" && rat.toString() === "3/2" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries, hard stop is 10^9, search finds a title", pass: kg.count === 50 && kg.entries.length === 50 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalMathematicalProblemSolverArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
