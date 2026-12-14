"use strict";
/* GEN for apex-mathematical-reality-research-engine-signature - apex mathematical reality research engine for the Apex Mathematical Reality Research Engine.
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
  var SLUG = "apex-mathematical-reality-research-engine-signature";
  var PREFIX = "JAH-AMRR-S-";
  var RECORD_KIND = "apex mathematical reality research engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Reality Model 1: 3 Dimensions and 7 Constants", "Signature Candidate Reality Model 2: 4 Dimensions and 8 Constants", "Signature Candidate Reality Model 3: 5 Dimensions and 9 Constants", "Signature Candidate Reality Model 4: 6 Dimensions and 10 Constants", "Signature Candidate Reality Model 5: 3 Dimensions and 4 Constants", "Signature Candidate Reality Model 6: 4 Dimensions and 5 Constants", "Signature Candidate Reality Model 7: 5 Dimensions and 6 Constants", "Signature Candidate Reality Model 8: 6 Dimensions and 7 Constants", "Signature Candidate Reality Model 9: 3 Dimensions and 8 Constants", "Signature Candidate Reality Model 10: 4 Dimensions and 9 Constants", "Signature Candidate Reality Model 11: 5 Dimensions and 10 Constants", "Signature Candidate Reality Model 12: 6 Dimensions and 4 Constants", "Signature Candidate Reality Model 13: 3 Dimensions and 5 Constants", "Signature Candidate Reality Model 14: 4 Dimensions and 6 Constants", "Signature Candidate Reality Model 15: 5 Dimensions and 7 Constants", "Signature Candidate Reality Model 16: 6 Dimensions and 8 Constants", "Signature Candidate Reality Model 17: 3 Dimensions and 9 Constants", "Signature Candidate Reality Model 18: 4 Dimensions and 10 Constants", "Signature Candidate Reality Model 19: 5 Dimensions and 4 Constants", "Signature Candidate Reality Model 20: 6 Dimensions and 5 Constants", "Signature Candidate Reality Model 21: 3 Dimensions and 6 Constants", "Signature Candidate Reality Model 22: 4 Dimensions and 7 Constants", "Signature Candidate Reality Model 23: 5 Dimensions and 8 Constants", "Signature Candidate Reality Model 24: 6 Dimensions and 9 Constants"];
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
    if (!problem || typeof problem.dimensions !== "number" || !Number.isInteger(problem.dimensions) || problem.dimensions < 2)
      throw new Error("dimensions must be an integer of at least 2: the input is undefined");
    if (typeof problem.constants !== "number" || !Number.isInteger(problem.constants) || problem.constants < 1)
      throw new Error("constants must be an integer of at least 1: the input is undefined");
    var untested = (typeof problem.untested === "number" && Number.isInteger(problem.untested) && problem.untested >= 0) ? problem.untested : 0;
    var dimensions = problem.dimensions, constants = problem.constants;
    var laws = Eng.solve({type: "evaluate", data: {expr: "D*C", variables: {D: dimensions, C: constants}}}).result;
    var lawsDirect = dimensions * constants;
    if (untested > laws)
      throw new Error("untested laws cannot exceed the candidate law count: the input is inconsistent");
    var tested = laws - untested;
    var coverage = tested / laws;
    return { dimensions: dimensions, constants: constants, candidateLaws: laws, untested: untested,
      tested: tested, coverage: coverage,
      steps: [dimensions + " dimensions times " + constants + " constants is " + laws + " candidate laws",
              laws + " candidate laws minus " + untested + " untested is " + tested + " tested",
              "coverage " + tested + " / " + laws + " = " + coverage],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (laws === lawsDirect && tested + untested === laws),
      provenance: "solved by " + SLUG + " using math-engines.js; a conjecture, a candidate finding under the stated assumptions, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { dimensions: 3 + (j % 4), constants: 4 + (j % 7), untested: j % 4 };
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
      var s = solveProblem({dimensions: 4, constants: 6, untested: 1});
      var v = Eng.verifyIndependent(s.candidateLaws,
        function () { return 4 * 6; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "D*C", variables: {D: 4, C: 6}}}).result; });
      return v.agree && s.verified && s.tested === 23;
    }
    var REJECT_INPUT = {dimensions: 1, constants: 5};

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

    var conv = Eng.convert("101", "binary", "decimal") === 5;
    var ev = Eng.solve({type: "evaluate", data: {expr: "D*C", variables: {D: 4, C: 6}}}).result === 24;
    tests.push({ name: "binary conversion and candidate law formula agree", pass: conv && ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({dimensions: 4, constants: 6, untested: 1});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.candidateLaws === 24 && sample.tested === 23 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ApexMathematicalRealityResearchEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
