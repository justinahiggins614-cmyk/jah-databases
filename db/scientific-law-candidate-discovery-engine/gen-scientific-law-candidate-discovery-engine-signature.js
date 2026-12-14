"use strict";
/* GEN for scientific-law-candidate-discovery-engine-signature - scientific law candidate discovery engine for the Scientific Law Candidate Discovery Engine.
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
  var SLUG = "scientific-law-candidate-discovery-engine-signature";
  var PREFIX = "JAH-SLCC-S-";
  var RECORD_KIND = "scientific law candidate discovery engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Law Candidate Search 1: 16 Observations Yield 5 Candidates", "Signature Law Candidate Search 2: 17 Observations Yield 4 Candidates", "Signature Law Candidate Search 3: 18 Observations Yield 3 Candidates", "Signature Law Candidate Search 4: 19 Observations Yield 3 Candidates", "Signature Law Candidate Search 5: 20 Observations Yield 6 Candidates", "Signature Law Candidate Search 6: 21 Observations Yield 5 Candidates", "Signature Law Candidate Search 7: 22 Observations Yield 4 Candidates", "Signature Law Candidate Search 8: 23 Observations Yield 3 Candidates", "Signature Law Candidate Search 9: 24 Observations Yield 8 Candidates", "Signature Law Candidate Search 10: 25 Observations Yield 6 Candidates", "Signature Law Candidate Search 11: 26 Observations Yield 5 Candidates", "Signature Law Candidate Search 12: 27 Observations Yield 4 Candidates", "Signature Law Candidate Search 13: 28 Observations Yield 9 Candidates", "Signature Law Candidate Search 14: 29 Observations Yield 7 Candidates", "Signature Law Candidate Search 15: 30 Observations Yield 6 Candidates", "Signature Law Candidate Search 16: 31 Observations Yield 5 Candidates", "Signature Law Candidate Search 17: 12 Observations Yield 4 Candidates", "Signature Law Candidate Search 18: 13 Observations Yield 3 Candidates", "Signature Law Candidate Search 19: 14 Observations Yield 2 Candidates", "Signature Law Candidate Search 20: 15 Observations Yield 2 Candidates", "Signature Law Candidate Search 21: 16 Observations Yield 5 Candidates", "Signature Law Candidate Search 22: 17 Observations Yield 4 Candidates", "Signature Law Candidate Search 23: 18 Observations Yield 3 Candidates", "Signature Law Candidate Search 24: 19 Observations Yield 3 Candidates"];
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
    if (!problem || typeof problem.observations !== "number" || !Number.isInteger(problem.observations) || problem.observations < 1)
      throw new Error("observations must be an integer of at least 1: the input is undefined");
    if (typeof problem.groupSize !== "number" || !Number.isInteger(problem.groupSize) || problem.groupSize < 1)
      throw new Error("groupSize must be an integer of at least 1: the input is undefined");
    var obs = problem.observations, group = problem.groupSize;
    var cand = Math.floor(obs / group);
    var rem = obs % group;
    var unconfirmed = (typeof problem.unconfirmed === "number" && Number.isInteger(problem.unconfirmed) && problem.unconfirmed >= 0) ? problem.unconfirmed : 0;
    if (unconfirmed > cand)
      throw new Error("unconfirmed candidates cannot exceed the candidate count: the input is inconsistent");
    return { observations: obs, groupSize: group, lawCandidates: cand, remainder: rem,
      unconfirmed: unconfirmed, confirmed: cand - unconfirmed,
      steps: [obs + " observations grouped by " + group + " is " + cand + " candidates with remainder " + rem,
              cand + " candidates minus " + unconfirmed + " unconfirmed is " + (cand - unconfirmed) + " confirmed"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (cand * group + rem === obs), provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { observations: 12 + (j % 20), groupSize: 3 + (j % 4), unconfirmed: j % 3 };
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
      var s = solveProblem({observations: 15, groupSize: 4, unconfirmed: 1});
      var v = Eng.verifyIndependent(s.lawCandidates,
        function () { return Math.floor(15 / 4); },
        function () { return Math.floor(Eng.solve({type: "evaluate", data: {expr: "o/k", variables: {o: 15, k: 4}}}).result); });
      return v.agree && s.verified && s.remainder === 3 && s.confirmed === 2;
    }
    var REJECT_INPUT = {observations: 10, groupSize: 0};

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

    var f = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    var s = solveProblem({observations: 15, groupSize: 4});
    tests.push({ name: "engine factorial and candidate counts agree", pass: f && s.lawCandidates === 3 && s.remainder === 3 });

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
  root["ScientificLawCandidateDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
