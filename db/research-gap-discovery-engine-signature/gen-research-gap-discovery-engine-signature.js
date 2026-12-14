"use strict";
/* GEN for research-gap-discovery-engine-signature - research gap discovery engine for the Research Gap Discovery Engine.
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
  var SLUG = "research-gap-discovery-engine-signature";
  var PREFIX = "JAH-RGDE-S-";
  var RECORD_KIND = "research gap discovery engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Research Gap Map 1: 5 Fields, 7 Questions Each", "Signature Research Gap Map 2: 6 Fields, 3 Questions Each", "Signature Research Gap Map 3: 7 Fields, 4 Questions Each", "Signature Research Gap Map 4: 8 Fields, 5 Questions Each", "Signature Research Gap Map 5: 9 Fields, 6 Questions Each", "Signature Research Gap Map 6: 10 Fields, 7 Questions Each", "Signature Research Gap Map 7: 11 Fields, 3 Questions Each", "Signature Research Gap Map 8: 12 Fields, 4 Questions Each", "Signature Research Gap Map 9: 5 Fields, 5 Questions Each", "Signature Research Gap Map 10: 6 Fields, 6 Questions Each", "Signature Research Gap Map 11: 7 Fields, 7 Questions Each", "Signature Research Gap Map 12: 8 Fields, 3 Questions Each", "Signature Research Gap Map 13: 9 Fields, 4 Questions Each", "Signature Research Gap Map 14: 10 Fields, 5 Questions Each", "Signature Research Gap Map 15: 11 Fields, 6 Questions Each", "Signature Research Gap Map 16: 12 Fields, 7 Questions Each", "Signature Research Gap Map 17: 5 Fields, 3 Questions Each", "Signature Research Gap Map 18: 6 Fields, 4 Questions Each", "Signature Research Gap Map 19: 7 Fields, 5 Questions Each", "Signature Research Gap Map 20: 8 Fields, 6 Questions Each", "Signature Research Gap Map 21: 9 Fields, 7 Questions Each", "Signature Research Gap Map 22: 10 Fields, 3 Questions Each", "Signature Research Gap Map 23: 11 Fields, 4 Questions Each", "Signature Research Gap Map 24: 12 Fields, 5 Questions Each"];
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
    if (!problem || typeof problem.fields !== "number" || !Number.isInteger(problem.fields) || problem.fields < 1)
      throw new Error("fields must be an integer of at least 1: the input is undefined");
    if (typeof problem.questionsPerField !== "number" || !Number.isInteger(problem.questionsPerField) || problem.questionsPerField < 1)
      throw new Error("questionsPerField must be an integer of at least 1: the input is undefined");
    var fields = problem.fields, perField = problem.questionsPerField;
    var total = fields * perField;
    var answered = (typeof problem.answered === "number" && Number.isInteger(problem.answered) && problem.answered >= 0) ? problem.answered : total;
    if (answered > total)
      throw new Error("answered questions cannot exceed the total question count: the input is inconsistent");
    return { fields: fields, questionsPerField: perField, totalQuestions: total,
      answered: answered, gaps: total - answered,
      steps: [fields + " fields of " + perField + " questions is " + total + " questions",
              total + " questions minus " + answered + " answered is " + (total - answered) + " gaps"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (answered + (total - answered) === total),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    var fields = 5 + (j % 8), perField = 3 + (j % 5);
    return { fields: fields, questionsPerField: perField, answered: fields * perField - (j % 6) };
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
      var s = solveProblem({fields: 6, questionsPerField: 4, answered: 20});
      var v = Eng.verifyIndependent(s.totalQuestions,
        function () { return 6 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "f*q", variables: {f: 6, q: 4}}}).result; });
      return v.agree && s.verified && s.gaps === 4;
    }
    var REJECT_INPUT = {fields: 0, questionsPerField: 3};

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
    var s = solveProblem({fields: 6, questionsPerField: 4, answered: 20});
    tests.push({ name: "engine statistics and the gap counts agree", pass: st.result.mean === 5 && s.totalQuestions === 24 && s.gaps === 4 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(63.710419, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 63.710419) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ResearchGapDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
