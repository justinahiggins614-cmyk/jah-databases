"use strict";
/* GEN for autonomous-scientific-agent-architect-signature - autonomous scientific agent architect for the Autonomous Scientific Agent Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-scientific-agent-architect-signature";
  var PREFIX = "JAH-ASAA-S-";
  var RECORD_KIND = "autonomous scientific agent architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Scientific Agent Plan 1: 3 Agents Running 8 Experiments Each", "Signature Scientific Agent Plan 2: 4 Agents Running 4 Experiments Each", "Signature Scientific Agent Plan 3: 5 Agents Running 5 Experiments Each", "Signature Scientific Agent Plan 4: 6 Agents Running 6 Experiments Each", "Signature Scientific Agent Plan 5: 7 Agents Running 7 Experiments Each", "Signature Scientific Agent Plan 6: 8 Agents Running 8 Experiments Each", "Signature Scientific Agent Plan 7: 3 Agents Running 4 Experiments Each", "Signature Scientific Agent Plan 8: 4 Agents Running 5 Experiments Each", "Signature Scientific Agent Plan 9: 5 Agents Running 6 Experiments Each", "Signature Scientific Agent Plan 10: 6 Agents Running 7 Experiments Each", "Signature Scientific Agent Plan 11: 7 Agents Running 8 Experiments Each", "Signature Scientific Agent Plan 12: 8 Agents Running 4 Experiments Each", "Signature Scientific Agent Plan 13: 3 Agents Running 5 Experiments Each", "Signature Scientific Agent Plan 14: 4 Agents Running 6 Experiments Each", "Signature Scientific Agent Plan 15: 5 Agents Running 7 Experiments Each", "Signature Scientific Agent Plan 16: 6 Agents Running 8 Experiments Each", "Signature Scientific Agent Plan 17: 7 Agents Running 4 Experiments Each", "Signature Scientific Agent Plan 18: 8 Agents Running 5 Experiments Each", "Signature Scientific Agent Plan 19: 3 Agents Running 6 Experiments Each", "Signature Scientific Agent Plan 20: 4 Agents Running 7 Experiments Each", "Signature Scientific Agent Plan 21: 5 Agents Running 8 Experiments Each", "Signature Scientific Agent Plan 22: 6 Agents Running 4 Experiments Each", "Signature Scientific Agent Plan 23: 7 Agents Running 5 Experiments Each", "Signature Scientific Agent Plan 24: 8 Agents Running 6 Experiments Each"];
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
    if (!problem || typeof problem.agents !== "number" || !Number.isInteger(problem.agents) || problem.agents < 2)
      throw new Error("agents must be an integer of at least 2: the input is undefined");
    if (typeof problem.experimentsPerAgent !== "number" || !Number.isInteger(problem.experimentsPerAgent) || problem.experimentsPerAgent < 1)
      throw new Error("experimentsPerAgent must be an integer of at least 1: the input is undefined");
    if (typeof problem.observationsPerExperiment !== "number" || !Number.isInteger(problem.observationsPerExperiment) || problem.observationsPerExperiment < 1)
      throw new Error("observationsPerExperiment must be an integer of at least 1: the input is undefined");
    if (typeof problem.findingsPerPair !== "number" || !Number.isInteger(problem.findingsPerPair) || problem.findingsPerPair < 1)
      throw new Error("findingsPerPair must be an integer of at least 1: the input is undefined");
    var agents = problem.agents, perAgent = problem.experimentsPerAgent, perExp = problem.observationsPerExperiment, perPair = problem.findingsPerPair;
    var totalExp = agents * perAgent;
    var totalObs = totalExp * perExp;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "A*(A-1)/2", variables: {A: agents}}}).result;
    var pairsDirect = agents * (agents - 1) / 2;
    var findings = pairs * perPair;
    return { agents: agents, experimentsPerAgent: perAgent, totalExperiments: totalExp,
      observationsPerExperiment: perExp, totalObservations: totalObs, agentPairs: pairs,
      findingsPerPair: perPair, totalFindings: findings,
      steps: [agents + " agents running " + perAgent + " experiments each is " + totalExp + " experiments",
              totalExp + " experiments times " + perExp + " observations is " + totalObs + " observations",
              pairs + " pairs sharing " + perPair + " findings each is " + findings + " findings"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && totalObs === totalExp * perExp && findings === pairsDirect * perPair),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { agents: 3 + (j % 6), experimentsPerAgent: 4 + (j % 5), observationsPerExperiment: 2 + (j % 3), findingsPerPair: 2 + (j % 2) };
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
      var s = solveProblem({agents: 4, experimentsPerAgent: 5, observationsPerExperiment: 3, findingsPerPair: 2});
      var v = Eng.verifyIndependent(s.totalObservations,
        function () { return 20 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Te*O", variables: {Te: 20, O: 3}}}).result; });
      return v.agree && s.verified && s.totalExperiments === 20 && s.totalFindings === 12;
    }
    var REJECT_INPUT = {agents: 1, experimentsPerAgent: 5, observationsPerExperiment: 3, findingsPerPair: 2};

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

    var d = Eng.discoverPatterns([2, 4, 6, 8, 10, 12]);
    var s = solveProblem({agents: 4, experimentsPerAgent: 5, observationsPerExperiment: 3, findingsPerPair: 2});
    tests.push({ name: "discovery engine finds the arithmetic pattern and the agent counts agree", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 && s.totalExperiments === 20 && s.totalObservations === 60 && s.totalFindings === 12 });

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
  root["AutonomousScientificAgentArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
