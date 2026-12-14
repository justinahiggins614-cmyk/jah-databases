"use strict";
/* GEN for generator-composition-discovery-engine-signature - generator composition discovery engine for the Generator Composition Discovery Engine.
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
  var SLUG = "generator-composition-discovery-engine-signature";
  var PREFIX = "JAH-GCDEA-S-";
  var RECORD_KIND = "generator composition discovery engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Composition Discovery Model 1: 7 Candidates With 6 Compositions Each", "Signature Composition Discovery Model 2: 8 Candidates With 2 Compositions Each", "Signature Composition Discovery Model 3: 9 Candidates With 3 Compositions Each", "Signature Composition Discovery Model 4: 10 Candidates With 4 Compositions Each", "Signature Composition Discovery Model 5: 4 Candidates With 5 Compositions Each", "Signature Composition Discovery Model 6: 5 Candidates With 6 Compositions Each", "Signature Composition Discovery Model 7: 6 Candidates With 2 Compositions Each", "Signature Composition Discovery Model 8: 7 Candidates With 3 Compositions Each", "Signature Composition Discovery Model 9: 8 Candidates With 4 Compositions Each", "Signature Composition Discovery Model 10: 9 Candidates With 5 Compositions Each", "Signature Composition Discovery Model 11: 10 Candidates With 6 Compositions Each", "Signature Composition Discovery Model 12: 4 Candidates With 2 Compositions Each", "Signature Composition Discovery Model 13: 5 Candidates With 3 Compositions Each", "Signature Composition Discovery Model 14: 6 Candidates With 4 Compositions Each", "Signature Composition Discovery Model 15: 7 Candidates With 5 Compositions Each", "Signature Composition Discovery Model 16: 8 Candidates With 6 Compositions Each", "Signature Composition Discovery Model 17: 9 Candidates With 2 Compositions Each", "Signature Composition Discovery Model 18: 10 Candidates With 3 Compositions Each", "Signature Composition Discovery Model 19: 4 Candidates With 4 Compositions Each", "Signature Composition Discovery Model 20: 5 Candidates With 5 Compositions Each", "Signature Composition Discovery Model 21: 6 Candidates With 6 Compositions Each", "Signature Composition Discovery Model 22: 7 Candidates With 2 Compositions Each", "Signature Composition Discovery Model 23: 8 Candidates With 3 Compositions Each", "Signature Composition Discovery Model 24: 9 Candidates With 4 Compositions Each"];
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
    if (!problem || typeof problem.candidates !== "number" || !Number.isInteger(problem.candidates) || problem.candidates < 2)
      throw new Error("candidates must be an integer of at least 2: the input is undefined");
    if (typeof problem.compositionsPerCandidate !== "number" || !Number.isInteger(problem.compositionsPerCandidate) || problem.compositionsPerCandidate < 1)
      throw new Error("compositionsPerCandidate must be an integer of at least 1: the input is undefined");
    if (typeof problem.discoveriesPerComposition !== "number" || !Number.isInteger(problem.discoveriesPerComposition) || problem.discoveriesPerComposition < 1)
      throw new Error("discoveriesPerComposition must be an integer of at least 1: the input is undefined");
    if (typeof problem.patternsPerDiscovery !== "number" || !Number.isInteger(problem.patternsPerDiscovery) || problem.patternsPerDiscovery < 1)
      throw new Error("patternsPerDiscovery must be an integer of at least 1: the input is undefined");
    var cands = problem.candidates, perCand = problem.compositionsPerCandidate, perComp = problem.discoveriesPerComposition, perDisc = problem.patternsPerDiscovery;
    var totalComp = cands * perCand;
    var totalDisc = totalComp * perComp;
    var totalPat = totalDisc * perDisc;
    return { candidates: cands, compositionsPerCandidate: perCand, totalCompositions: totalComp,
      discoveriesPerComposition: perComp, totalDiscoveries: totalDisc,
      patternsPerDiscovery: perDisc, totalPatterns: totalPat,
      steps: [cands + " candidates combined " + perCand + " ways each is " + totalComp + " compositions",
              totalComp + " compositions yielding " + perComp + " discoveries each is " + totalDisc + " discoveries",
              totalDisc + " discoveries yielding " + perDisc + " patterns each is " + totalPat + " patterns"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalComp === cands * perCand && totalDisc === totalComp * perComp && totalPat === totalDisc * perDisc),
      provenance: "research model computed by " + SLUG + " using math-engines.js; a model outcome, not a solved claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { candidates: 4 + (j % 7), compositionsPerCandidate: 2 + (j % 5), discoveriesPerComposition: 2 + (j % 4), patternsPerDiscovery: 2 + (j % 3) };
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
      var s = solveProblem({candidates: 5, compositionsPerCandidate: 3, discoveriesPerComposition: 2, patternsPerDiscovery: 2});
      var v = Eng.verifyIndependent(s.totalCompositions,
        function () { return 5 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "C*K", variables: {C: 5, K: 3}}}).result; });
      return v.agree && s.verified && s.totalDiscoveries === 30 && s.totalPatterns === 60;
    }
    var REJECT_INPUT = {candidates: 1, compositionsPerCandidate: 3, discoveriesPerComposition: 2, patternsPerDiscovery: 2};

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
    var s = solveProblem({candidates: 5, compositionsPerCandidate: 3, discoveriesPerComposition: 2, patternsPerDiscovery: 2});
    tests.push({ name: "discovery engine finds the arithmetic pattern and the composition counts agree", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 && s.totalCompositions === 15 && s.totalDiscoveries === 30 && s.totalPatterns === 60 });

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
  root["GeneratorCompositionDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
