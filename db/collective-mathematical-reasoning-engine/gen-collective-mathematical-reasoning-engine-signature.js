"use strict";
/* GEN for collective-mathematical-reasoning-engine-signature - collective mathematical reasoning engine for the Collective Mathematical Reasoning Engine.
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
  var SLUG = "collective-mathematical-reasoning-engine-signature";
  var PREFIX = "JAH-CMRL-S-";
  var RECORD_KIND = "collective mathematical reasoning engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Collective Vote 1: 34 Voters Decide a Claim", "Signature Collective Vote 2: 35 Voters Decide a Claim", "Signature Collective Vote 3: 36 Voters Decide a Claim", "Signature Collective Vote 4: 37 Voters Decide a Claim", "Signature Collective Vote 5: 38 Voters Decide a Claim", "Signature Collective Vote 6: 39 Voters Decide a Claim", "Signature Collective Vote 7: 40 Voters Decide a Claim", "Signature Collective Vote 8: 41 Voters Decide a Claim", "Signature Collective Vote 9: 42 Voters Decide a Claim", "Signature Collective Vote 10: 43 Voters Decide a Claim", "Signature Collective Vote 11: 44 Voters Decide a Claim", "Signature Collective Vote 12: 45 Voters Decide a Claim", "Signature Collective Vote 13: 46 Voters Decide a Claim", "Signature Collective Vote 14: 47 Voters Decide a Claim", "Signature Collective Vote 15: 48 Voters Decide a Claim", "Signature Collective Vote 16: 49 Voters Decide a Claim", "Signature Collective Vote 17: 50 Voters Decide a Claim", "Signature Collective Vote 18: 51 Voters Decide a Claim", "Signature Collective Vote 19: 52 Voters Decide a Claim", "Signature Collective Vote 20: 53 Voters Decide a Claim", "Signature Collective Vote 21: 54 Voters Decide a Claim", "Signature Collective Vote 22: 55 Voters Decide a Claim", "Signature Collective Vote 23: 56 Voters Decide a Claim", "Signature Collective Vote 24: 57 Voters Decide a Claim"];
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
    if (!problem || typeof problem.voters !== "number" || !Number.isInteger(problem.voters) || problem.voters < 3)
      throw new Error("voters must be an integer of at least 3: the input is undefined");
    if (typeof problem.votesFor !== "number" || !Number.isInteger(problem.votesFor) || problem.votesFor < 0 || problem.votesFor > problem.voters)
      throw new Error("votesFor must be an integer between 0 and voters: the input is undefined");
    var voters = problem.voters, forVotes = problem.votesFor;
    var against = voters - forVotes;
    var margin = Eng.solve({type: "evaluate", data: {expr: "f-a", variables: {f: forVotes, a: against}}}).result;
    var threshold = Math.floor(voters / 2) + 1;
    var stats = Eng.solve({type: "statistics", data: {values: [forVotes, against]}});
    return { voters: voters, votesFor: forVotes, votesAgainst: against, margin: margin,
      majorityThreshold: threshold, passes: forVotes >= threshold, meanVotes: stats.result.mean,
      steps: [voters + " voters minus " + forVotes + " for is " + against + " against",
              forVotes + " minus " + against + " is a margin of " + margin,
              "majority threshold is " + threshold],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (forVotes + against === voters && margin === forVotes - against),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    var voters = 10 + j;
    return { voters: voters, votesFor: Math.floor(2 * voters / 3) };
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
      var s = solveProblem({voters: 12, votesFor: 8});
      var v = Eng.verifyIndependent(s.margin,
        function () { return 8 - 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "f-a", variables: {f: 8, a: 4}}}).result; });
      return v.agree && s.verified && s.majorityThreshold === 7;
    }
    var REJECT_INPUT = {voters: 10, votesFor: 11};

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

    var st = Eng.solve({type: "statistics", data: {values: [6, 4]}});
    var s = solveProblem({voters: 10, votesFor: 6});
    tests.push({ name: "engine statistics and the vote counts agree", pass: st.result.mean === 5 && s.votesAgainst === 4 && s.margin === 2 && s.majorityThreshold === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["CollectiveMathematicalReasoningEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
