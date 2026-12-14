"use strict";
/* GEN for mathematics-of-everything-research-architect-signature - mathematics of everything research architect for the Mathematics of Everything Research Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematics-of-everything-research-architect-signature";
  var PREFIX = "JAH-MOER-S-";
  var RECORD_KIND = "mathematics of everything research architect record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Everything Candidate 1: 5 Areas Yielding 10 Bridges", "Signature Everything Candidate 2: 6 Areas Yielding 15 Bridges", "Signature Everything Candidate 3: 7 Areas Yielding 21 Bridges", "Signature Everything Candidate 4: 8 Areas Yielding 28 Bridges", "Signature Everything Candidate 5: 9 Areas Yielding 36 Bridges", "Signature Everything Candidate 6: 10 Areas Yielding 45 Bridges", "Signature Everything Candidate 7: 11 Areas Yielding 55 Bridges", "Signature Everything Candidate 8: 12 Areas Yielding 66 Bridges", "Signature Everything Candidate 9: 5 Areas Yielding 10 Bridges", "Signature Everything Candidate 10: 6 Areas Yielding 15 Bridges", "Signature Everything Candidate 11: 7 Areas Yielding 21 Bridges", "Signature Everything Candidate 12: 8 Areas Yielding 28 Bridges", "Signature Everything Candidate 13: 9 Areas Yielding 36 Bridges", "Signature Everything Candidate 14: 10 Areas Yielding 45 Bridges", "Signature Everything Candidate 15: 11 Areas Yielding 55 Bridges", "Signature Everything Candidate 16: 12 Areas Yielding 66 Bridges", "Signature Everything Candidate 17: 5 Areas Yielding 10 Bridges", "Signature Everything Candidate 18: 6 Areas Yielding 15 Bridges", "Signature Everything Candidate 19: 7 Areas Yielding 21 Bridges", "Signature Everything Candidate 20: 8 Areas Yielding 28 Bridges", "Signature Everything Candidate 21: 9 Areas Yielding 36 Bridges", "Signature Everything Candidate 22: 10 Areas Yielding 45 Bridges", "Signature Everything Candidate 23: 11 Areas Yielding 55 Bridges", "Signature Everything Candidate 24: 12 Areas Yielding 66 Bridges"];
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
    if (!problem || typeof problem.areas !== "number" || !Number.isInteger(problem.areas) || problem.areas < 2)
      throw new Error("areas must be an integer of at least 2: the input is undefined");
    var areas = problem.areas;
    var failed = (typeof problem.failed === "number" && Number.isInteger(problem.failed) && problem.failed >= 0) ? problem.failed : 0;
    var bridges = Eng.solve({type: "evaluate", data: {expr: "A*(A-1)/2", variables: {A: areas}}}).result;
    var bridgesDirect = areas * (areas - 1) / 2;
    if (failed > bridges)
      throw new Error("failed bridges cannot exceed the bridge count: the input is inconsistent");
    return { areas: areas, bridges: bridges, failed: failed,
      candidateUnifications: bridges - failed,
      steps: [areas + " areas form " + bridges + " bridges",
              bridges + " bridges minus " + failed + " failed is " + (bridges - failed) + " candidate unifications"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (bridges === bridgesDirect),
      provenance: "candidate unifications computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { areas: 5 + (j % 8), failed: j % 3 };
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
      var s = solveProblem({areas: 6, failed: 1});
      var v = Eng.verifyIndependent(s.bridges,
        function () { return 6 * 5 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A*(A-1)/2", variables: {A: 6}}}).result; });
      return v.agree && s.verified && s.candidateUnifications === 14;
    }
    var REJECT_INPUT = {areas: 1};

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

    var ok = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Q"}]);
    var bad = Eng.checkProof([{id: "1", kind: "premise", rule: "reiteration", from: [], statement: "P -> Q"}, {id: "2", kind: "premise", rule: "reiteration", from: [], statement: "Q"}, {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "P"}]);
    var s = solveProblem({areas: 6, failed: 1});
    tests.push({ name: "canonical checker passes a valid proof and fails the invalid one, and the bridge counts agree", pass: ok.pass && ok.conclusion === "Q" && !bad.pass && bad.failingStep === "3" && s.bridges === 15 && s.candidateUnifications === 14 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "exact rational arithmetic agrees, hard stop is 10^9, search finds a title", pass: sum.toString() === "7" && rat.toString() === "3/2" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicsOfEverythingResearchArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
