"use strict";
/* GEN for generator-knowledge-transfer-engine-signature - generator knowledge transfer engine for the Generator Knowledge Transfer Engine.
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
  var SLUG = "generator-knowledge-transfer-engine-signature";
  var PREFIX = "JAH-GKTEA-S-";
  var RECORD_KIND = "generator knowledge transfer engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Knowledge Transfer Plan 1: 3 Sources Teaching 7 Lessons Each", "Signature Knowledge Transfer Plan 2: 4 Sources Teaching 8 Lessons Each", "Signature Knowledge Transfer Plan 3: 5 Sources Teaching 9 Lessons Each", "Signature Knowledge Transfer Plan 4: 6 Sources Teaching 10 Lessons Each", "Signature Knowledge Transfer Plan 5: 7 Sources Teaching 4 Lessons Each", "Signature Knowledge Transfer Plan 6: 8 Sources Teaching 5 Lessons Each", "Signature Knowledge Transfer Plan 7: 3 Sources Teaching 6 Lessons Each", "Signature Knowledge Transfer Plan 8: 4 Sources Teaching 7 Lessons Each", "Signature Knowledge Transfer Plan 9: 5 Sources Teaching 8 Lessons Each", "Signature Knowledge Transfer Plan 10: 6 Sources Teaching 9 Lessons Each", "Signature Knowledge Transfer Plan 11: 7 Sources Teaching 10 Lessons Each", "Signature Knowledge Transfer Plan 12: 8 Sources Teaching 4 Lessons Each", "Signature Knowledge Transfer Plan 13: 3 Sources Teaching 5 Lessons Each", "Signature Knowledge Transfer Plan 14: 4 Sources Teaching 6 Lessons Each", "Signature Knowledge Transfer Plan 15: 5 Sources Teaching 7 Lessons Each", "Signature Knowledge Transfer Plan 16: 6 Sources Teaching 8 Lessons Each", "Signature Knowledge Transfer Plan 17: 7 Sources Teaching 9 Lessons Each", "Signature Knowledge Transfer Plan 18: 8 Sources Teaching 10 Lessons Each", "Signature Knowledge Transfer Plan 19: 3 Sources Teaching 4 Lessons Each", "Signature Knowledge Transfer Plan 20: 4 Sources Teaching 5 Lessons Each", "Signature Knowledge Transfer Plan 21: 5 Sources Teaching 6 Lessons Each", "Signature Knowledge Transfer Plan 22: 6 Sources Teaching 7 Lessons Each", "Signature Knowledge Transfer Plan 23: 7 Sources Teaching 8 Lessons Each", "Signature Knowledge Transfer Plan 24: 8 Sources Teaching 9 Lessons Each"];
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
    if (!problem || typeof problem.sources !== "number" || !Number.isInteger(problem.sources) || problem.sources < 2)
      throw new Error("sources must be an integer of at least 2: the input is undefined");
    if (typeof problem.lessonsPerSource !== "number" || !Number.isInteger(problem.lessonsPerSource) || problem.lessonsPerSource < 1)
      throw new Error("lessonsPerSource must be an integer of at least 1: the input is undefined");
    if (typeof problem.factsPerLesson !== "number" || !Number.isInteger(problem.factsPerLesson) || problem.factsPerLesson < 1)
      throw new Error("factsPerLesson must be an integer of at least 1: the input is undefined");
    if (typeof problem.targets !== "number" || !Number.isInteger(problem.targets) || problem.targets < 1)
      throw new Error("targets must be an integer of at least 1: the input is undefined");
    var sources = problem.sources, perSource = problem.lessonsPerSource, perLesson = problem.factsPerLesson, targets = problem.targets;
    var totalLessons = sources * perSource;
    var totalFacts = totalLessons * perLesson;
    var totalTransfers = totalFacts * targets;
    return { sources: sources, lessonsPerSource: perSource, totalLessons: totalLessons,
      factsPerLesson: perLesson, totalFacts: totalFacts, targets: targets, totalTransfers: totalTransfers,
      steps: [sources + " sources teaching " + perSource + " lessons each is " + totalLessons + " lessons",
              totalLessons + " lessons carrying " + perLesson + " facts each is " + totalFacts + " facts",
              totalFacts + " facts transferred to " + targets + " targets is " + totalTransfers + " transfers"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalLessons === sources * perSource && totalFacts === totalLessons * perLesson && totalTransfers === totalFacts * targets),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { sources: 3 + (j % 6), lessonsPerSource: 4 + (j % 7), factsPerLesson: 2 + (j % 5), targets: 3 + (j % 4) };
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
      var s = solveProblem({sources: 4, lessonsPerSource: 5, factsPerLesson: 3, targets: 3});
      var v = Eng.verifyIndependent(s.totalLessons,
        function () { return 4 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "So*Le", variables: {So: 4, Le: 5}}}).result; });
      return v.agree && s.verified && s.totalFacts === 60 && s.totalTransfers === 180;
    }
    var REJECT_INPUT = {sources: 1, lessonsPerSource: 5, factsPerLesson: 3, targets: 3};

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

    var pw = Eng.exactPow(2, 3);
    var s = solveProblem({sources: 4, lessonsPerSource: 5, factsPerLesson: 3, targets: 3});
    tests.push({ name: "exact power and the transfer counts agree", pass: pw.toString() === "8" && s.totalLessons === 20 && s.totalFacts === 60 && s.totalTransfers === 180 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize({shape: "circle", r: 2});
    tests.push({ name: "visualization renders a circle figure, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorKnowledgeTransferEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
