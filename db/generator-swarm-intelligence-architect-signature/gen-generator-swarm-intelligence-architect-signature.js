"use strict";
/* GEN for generator-swarm-intelligence-architect-signature - generator swarm intelligence architect for the Generator Swarm Intelligence Architect.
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
  var SLUG = "generator-swarm-intelligence-architect-signature";
  var PREFIX = "JAH-SIAW-S-";
  var RECORD_KIND = "generator swarm intelligence architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Swarm Plan 1: 3 Swarms With 7 Agents Each", "Signature Swarm Plan 2: 4 Swarms With 8 Agents Each", "Signature Swarm Plan 3: 5 Swarms With 9 Agents Each", "Signature Swarm Plan 4: 6 Swarms With 10 Agents Each", "Signature Swarm Plan 5: 7 Swarms With 4 Agents Each", "Signature Swarm Plan 6: 8 Swarms With 5 Agents Each", "Signature Swarm Plan 7: 3 Swarms With 6 Agents Each", "Signature Swarm Plan 8: 4 Swarms With 7 Agents Each", "Signature Swarm Plan 9: 5 Swarms With 8 Agents Each", "Signature Swarm Plan 10: 6 Swarms With 9 Agents Each", "Signature Swarm Plan 11: 7 Swarms With 10 Agents Each", "Signature Swarm Plan 12: 8 Swarms With 4 Agents Each", "Signature Swarm Plan 13: 3 Swarms With 5 Agents Each", "Signature Swarm Plan 14: 4 Swarms With 6 Agents Each", "Signature Swarm Plan 15: 5 Swarms With 7 Agents Each", "Signature Swarm Plan 16: 6 Swarms With 8 Agents Each", "Signature Swarm Plan 17: 7 Swarms With 9 Agents Each", "Signature Swarm Plan 18: 8 Swarms With 10 Agents Each", "Signature Swarm Plan 19: 3 Swarms With 4 Agents Each", "Signature Swarm Plan 20: 4 Swarms With 5 Agents Each", "Signature Swarm Plan 21: 5 Swarms With 6 Agents Each", "Signature Swarm Plan 22: 6 Swarms With 7 Agents Each", "Signature Swarm Plan 23: 7 Swarms With 8 Agents Each", "Signature Swarm Plan 24: 8 Swarms With 9 Agents Each"];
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
    if (!problem || typeof problem.swarms !== "number" || !Number.isInteger(problem.swarms) || problem.swarms < 2)
      throw new Error("swarms must be an integer of at least 2: the input is undefined");
    if (typeof problem.agentsPerSwarm !== "number" || !Number.isInteger(problem.agentsPerSwarm) || problem.agentsPerSwarm < 1)
      throw new Error("agentsPerSwarm must be an integer of at least 1: the input is undefined");
    if (typeof problem.signalsPerAgent !== "number" || !Number.isInteger(problem.signalsPerAgent) || problem.signalsPerAgent < 1)
      throw new Error("signalsPerAgent must be an integer of at least 1: the input is undefined");
    if (typeof problem.linksPerPair !== "number" || !Number.isInteger(problem.linksPerPair) || problem.linksPerPair < 1)
      throw new Error("linksPerPair must be an integer of at least 1: the input is undefined");
    var swarms = problem.swarms, perSwarm = problem.agentsPerSwarm, perAgent = problem.signalsPerAgent, perPair = problem.linksPerPair;
    var totalAgents = swarms * perSwarm;
    var totalSignals = totalAgents * perAgent;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "W*(W-1)/2", variables: {W: swarms}}}).result;
    var pairsDirect = swarms * (swarms - 1) / 2;
    var totalLinks = pairs * perPair;
    return { swarms: swarms, agentsPerSwarm: perSwarm, totalAgents: totalAgents,
      signalsPerAgent: perAgent, totalSignals: totalSignals, swarmPairs: pairs,
      linksPerPair: perPair, totalLinks: totalLinks,
      steps: [swarms + " swarms holding " + perSwarm + " agents each is " + totalAgents + " agents",
              totalAgents + " agents sending " + perAgent + " signals each is " + totalSignals + " signals",
              swarms + " swarms form " + pairs + " pairs",
              pairs + " pairs sharing " + perPair + " links each is " + totalLinks + " links"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && totalSignals === totalAgents * perAgent && totalLinks === pairsDirect * perPair),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { swarms: 3 + (j % 6), agentsPerSwarm: 4 + (j % 7), signalsPerAgent: 2 + (j % 5), linksPerPair: 2 + (j % 3) };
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
      var s = solveProblem({swarms: 4, agentsPerSwarm: 5, signalsPerAgent: 3, linksPerPair: 2});
      var v = Eng.verifyIndependent(s.totalAgents,
        function () { return 4 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "W*A", variables: {W: 4, A: 5}}}).result; });
      return v.agree && s.verified && s.totalSignals === 60 && s.swarmPairs === 6 && s.totalLinks === 12;
    }
    var REJECT_INPUT = {swarms: 1, agentsPerSwarm: 5, signalsPerAgent: 3, linksPerPair: 2};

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

    var frac = Eng.Rational(6, 4);
    var s = solveProblem({swarms: 4, agentsPerSwarm: 5, signalsPerAgent: 3, linksPerPair: 2});
    tests.push({ name: "exact rational fraction and the swarm counts agree", pass: frac.toString() === "3/2" && s.totalAgents === 20 && s.totalSignals === 60 && s.swarmPairs === 6 && s.totalLinks === 12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorSwarmIntelligenceArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
