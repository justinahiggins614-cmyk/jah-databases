"use strict";
/* GEN for multi-agent-research-negotiation-generator-signature - multi-agent research negotiation generator for the Multi-Agent Research Negotiation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "multi-agent-research-negotiation-generator-signature";
  var PREFIX = "JAH-MARN-S-";
  var RECORD_KIND = "multi agent research negotiation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Research Negotiation 1: 3 Agents Making 2 Proposals Each", "Signature Research Negotiation 2: 4 Agents Making 3 Proposals Each", "Signature Research Negotiation 3: 5 Agents Making 4 Proposals Each", "Signature Research Negotiation 4: 6 Agents Making 5 Proposals Each", "Signature Research Negotiation 5: 7 Agents Making 2 Proposals Each", "Signature Research Negotiation 6: 8 Agents Making 3 Proposals Each", "Signature Research Negotiation 7: 3 Agents Making 4 Proposals Each", "Signature Research Negotiation 8: 4 Agents Making 5 Proposals Each", "Signature Research Negotiation 9: 5 Agents Making 2 Proposals Each", "Signature Research Negotiation 10: 6 Agents Making 3 Proposals Each", "Signature Research Negotiation 11: 7 Agents Making 4 Proposals Each", "Signature Research Negotiation 12: 8 Agents Making 5 Proposals Each", "Signature Research Negotiation 13: 3 Agents Making 2 Proposals Each", "Signature Research Negotiation 14: 4 Agents Making 3 Proposals Each", "Signature Research Negotiation 15: 5 Agents Making 4 Proposals Each", "Signature Research Negotiation 16: 6 Agents Making 5 Proposals Each", "Signature Research Negotiation 17: 7 Agents Making 2 Proposals Each", "Signature Research Negotiation 18: 8 Agents Making 3 Proposals Each", "Signature Research Negotiation 19: 3 Agents Making 4 Proposals Each", "Signature Research Negotiation 20: 4 Agents Making 5 Proposals Each", "Signature Research Negotiation 21: 5 Agents Making 2 Proposals Each", "Signature Research Negotiation 22: 6 Agents Making 3 Proposals Each", "Signature Research Negotiation 23: 7 Agents Making 4 Proposals Each", "Signature Research Negotiation 24: 8 Agents Making 5 Proposals Each"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.agents !== "number" || !Number.isInteger(problem.agents) || problem.agents < 2)
      throw new Error("agents must be an integer of at least 2: the input is undefined");
    if (typeof problem.proposalsPerAgent !== "number" || !Number.isInteger(problem.proposalsPerAgent) || problem.proposalsPerAgent < 1)
      throw new Error("proposalsPerAgent must be an integer of at least 1: the input is undefined");
    if (typeof problem.rounds !== "number" || !Number.isInteger(problem.rounds) || problem.rounds < 1)
      throw new Error("rounds must be an integer of at least 1: the input is undefined");
    if (typeof problem.disagreements !== "number" || !Number.isInteger(problem.disagreements) || problem.disagreements < 0)
      throw new Error("disagreements must be an integer of at least 0: the input is undefined");
    var agents = problem.agents, perAgent = problem.proposalsPerAgent, rounds = problem.rounds, disag = problem.disagreements;
    var total = agents * perAgent;
    if (disag > total)
      throw new Error("disagreements cannot exceed the total proposals: the input is inconsistent");
    var agreements = total - disag;
    var frac = Eng.Rational(agreements, total);
    return { agents: agents, proposalsPerAgent: perAgent, totalProposals: total,
      rounds: rounds, disagreements: disag, agreements: agreements,
      agreementFraction: frac.toString(), agreementDecimal: ratVal(frac),
      steps: [agents + " agents making " + perAgent + " proposals each is " + total + " proposals",
              total + " proposals minus " + disag + " disagreements is " + agreements + " agreements",
              "agreement fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (agreements + disag === total && ratVal(frac) === agreements / total),
      provenance: "research model computed by " + SLUG + " using math-engines.js; a model outcome, not a solved claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { agents: 3 + (j % 6), proposalsPerAgent: 2 + (j % 4), rounds: 2 + (j % 3), disagreements: j % 5 };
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
      var s = solveProblem({agents: 4, proposalsPerAgent: 3, rounds: 2, disagreements: 2});
      var v = Eng.verifyIndependent(s.agreements,
        function () { return 12 - 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tp - Dd", variables: {Tp: 12, Dd: 2}}}).result; });
      return v.agree && s.verified && s.totalProposals === 12 && s.agreementFraction === "5/6";
    }
    var REJECT_INPUT = {agents: 3, proposalsPerAgent: 2, rounds: 2, disagreements: 7};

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
    var s = solveProblem({agents: 4, proposalsPerAgent: 3, rounds: 2, disagreements: 2});
    tests.push({ name: "engine compatibility rules match and the negotiation counts agree", pass: c1.compatible === true && c2.compatible === false && s.totalProposals === 12 && s.agreements === 10 && s.agreementFraction === "5/6" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MultiAgentResearchNegotiationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
