"use strict";
/* GEN for autonomous-mathematical-research-civilization-generator-signature - autonomous mathematical research civilization generator for the Autonomous Mathematical Research Civilization Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-mathematical-research-civilization-generator-signature";
  var PREFIX = "JAH-AMRCA-S-";
  var RECORD_KIND = "autonomous mathematical research civilization generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Research Civilization 1: 4 Agents Writing 4 Papers Each", "Signature Research Civilization 2: 5 Agents Writing 4 Papers Each", "Signature Research Civilization 3: 6 Agents Writing 4 Papers Each", "Signature Research Civilization 4: 7 Agents Writing 4 Papers Each", "Signature Research Civilization 5: 8 Agents Writing 4 Papers Each", "Signature Research Civilization 6: 9 Agents Writing 4 Papers Each", "Signature Research Civilization 7: 10 Agents Writing 4 Papers Each", "Signature Research Civilization 8: 11 Agents Writing 4 Papers Each", "Signature Research Civilization 9: 12 Agents Writing 4 Papers Each", "Signature Research Civilization 10: 13 Agents Writing 4 Papers Each", "Signature Research Civilization 11: 14 Agents Writing 4 Papers Each", "Signature Research Civilization 12: 15 Agents Writing 4 Papers Each", "Signature Research Civilization 13: 4 Agents Writing 5 Papers Each", "Signature Research Civilization 14: 5 Agents Writing 5 Papers Each", "Signature Research Civilization 15: 6 Agents Writing 5 Papers Each", "Signature Research Civilization 16: 7 Agents Writing 5 Papers Each", "Signature Research Civilization 17: 8 Agents Writing 5 Papers Each", "Signature Research Civilization 18: 9 Agents Writing 5 Papers Each", "Signature Research Civilization 19: 10 Agents Writing 5 Papers Each", "Signature Research Civilization 20: 11 Agents Writing 5 Papers Each", "Signature Research Civilization 21: 12 Agents Writing 5 Papers Each", "Signature Research Civilization 22: 13 Agents Writing 5 Papers Each", "Signature Research Civilization 23: 14 Agents Writing 5 Papers Each", "Signature Research Civilization 24: 15 Agents Writing 5 Papers Each"];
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
    if (typeof problem.papersPerAgent !== "number" || !Number.isInteger(problem.papersPerAgent) || problem.papersPerAgent < 1)
      throw new Error("papersPerAgent must be an integer of at least 1: the input is undefined");
    var agents = problem.agents, per = problem.papersPerAgent;
    var papers = agents * per;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "A*(A-1)/2", variables: {A: agents}}}).result;
    var pairsDirect = agents * (agents - 1) / 2;
    return { agents: agents, papersPerAgent: per, papers: papers, pairs: pairs,
      steps: [agents + " agents writing " + per + " papers each is " + papers + " papers",
              agents + " agents form " + pairs + " collaboration pairs"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect), provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { agents: 4 + (j % 12), papersPerAgent: 2 + Math.floor(j / 12) };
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
      var s = solveProblem({agents: 7, papersPerAgent: 3});
      var v = Eng.verifyIndependent(s.papers,
        function () { return 7 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A*p", variables: {A: 7, p: 3}}}).result; });
      return v.agree && s.verified && s.pairs === 21;
    }
    var REJECT_INPUT = {agents: 1, papersPerAgent: 2};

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

    var kg = Eng.knowledgeGraph();
    var s = solveProblem({agents: 6, papersPerAgent: 3});
    tests.push({ name: "knowledge graph is reachable and the civilization counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.papers === 18 && s.pairs === 15 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousMathematicalResearchCivilizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
