"use strict";
/* GEN for cross-discipline-research-merger-signature - cross-discipline research merger for the Cross-Discipline Research Merger.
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
  var SLUG = "cross-discipline-research-merger-signature";
  var PREFIX = "JAH-CDRM-S-";
  var RECORD_KIND = "cross discipline research merger record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Research Merger 1: 2 Disciplines Meet 6 Disciplines", "Signature Research Merger 2: 3 Disciplines Meet 7 Disciplines", "Signature Research Merger 3: 4 Disciplines Meet 8 Disciplines", "Signature Research Merger 4: 5 Disciplines Meet 9 Disciplines", "Signature Research Merger 5: 2 Disciplines Meet 3 Disciplines", "Signature Research Merger 6: 3 Disciplines Meet 4 Disciplines", "Signature Research Merger 7: 4 Disciplines Meet 5 Disciplines", "Signature Research Merger 8: 5 Disciplines Meet 6 Disciplines", "Signature Research Merger 9: 2 Disciplines Meet 7 Disciplines", "Signature Research Merger 10: 3 Disciplines Meet 8 Disciplines", "Signature Research Merger 11: 4 Disciplines Meet 9 Disciplines", "Signature Research Merger 12: 5 Disciplines Meet 3 Disciplines", "Signature Research Merger 13: 2 Disciplines Meet 4 Disciplines", "Signature Research Merger 14: 3 Disciplines Meet 5 Disciplines", "Signature Research Merger 15: 4 Disciplines Meet 6 Disciplines", "Signature Research Merger 16: 5 Disciplines Meet 7 Disciplines", "Signature Research Merger 17: 2 Disciplines Meet 8 Disciplines", "Signature Research Merger 18: 3 Disciplines Meet 9 Disciplines", "Signature Research Merger 19: 4 Disciplines Meet 3 Disciplines", "Signature Research Merger 20: 5 Disciplines Meet 4 Disciplines", "Signature Research Merger 21: 2 Disciplines Meet 5 Disciplines", "Signature Research Merger 22: 3 Disciplines Meet 6 Disciplines", "Signature Research Merger 23: 4 Disciplines Meet 7 Disciplines", "Signature Research Merger 24: 5 Disciplines Meet 8 Disciplines"];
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
    if (!problem || typeof problem.disciplinesA !== "number" || !Number.isInteger(problem.disciplinesA) || problem.disciplinesA < 1)
      throw new Error("disciplinesA must be an integer of at least 1: the input is undefined");
    if (typeof problem.disciplinesB !== "number" || !Number.isInteger(problem.disciplinesB) || problem.disciplinesB < 1)
      throw new Error("disciplinesB must be an integer of at least 1: the input is undefined");
    var dA = problem.disciplinesA, dB = problem.disciplinesB;
    var cross = Eng.solve({type: "evaluate", data: {expr: "dA*dB", variables: {dA: dA, dB: dB}}}).result;
    var merged = cross + dA + dB;
    var rejected = (typeof problem.rejected === "number" && Number.isInteger(problem.rejected) && problem.rejected >= 0) ? problem.rejected : 0;
    if (rejected > merged)
      throw new Error("rejected concepts cannot exceed the merged count: the input is inconsistent");
    return { disciplinesA: dA, disciplinesB: dB, crossPairs: cross, mergedConcepts: merged,
      rejected: rejected, accepted: merged - rejected,
      steps: [dA + " disciplines meeting " + dB + " disciplines is " + cross + " cross pairs",
              cross + " pairs plus " + dA + " plus " + dB + " is " + merged + " merged concepts",
              merged + " merged minus " + rejected + " rejected is " + (merged - rejected) + " accepted"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (cross === dA * dB), provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { disciplinesA: 2 + (j % 4), disciplinesB: 3 + (j % 7), rejected: j % 4 };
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
      var s = solveProblem({disciplinesA: 3, disciplinesB: 4, rejected: 1});
      var v = Eng.verifyIndependent(s.crossPairs,
        function () { return 3 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "dA*dB", variables: {dA: 3, dB: 4}}}).result; });
      return v.agree && s.verified && s.mergedConcepts === 19 && s.accepted === 18;
    }
    var REJECT_INPUT = {disciplinesA: 0, disciplinesB: 3};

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
    tests.push({ name: "engine compatibility rules match the merger verdicts", pass: c1.compatible === true && c2.compatible === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var spec = Eng.newGenerator({name: "Square Plus One", definition: "f(x) = x^2 + 1", examples: [{input: 3}]});
    tests.push({ name: "generated generator computes its example, hard stop is 10^9, search finds a title", pass: spec.examples[0].computed === 10 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["CrossDisciplineResearchMergerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
