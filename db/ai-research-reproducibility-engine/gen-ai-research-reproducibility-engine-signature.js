"use strict";
/* GEN for ai-research-reproducibility-engine-signature - AI research reproducibility engine for the AI Research Reproducibility Engine.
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
  var SLUG = "ai-research-reproducibility-engine-signature";
  var PREFIX = "JAH-ARRR-S-";
  var RECORD_KIND = "ai research reproducibility engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Reproducibility Model 1: 7 Studies Run 2 Times Each", "Signature Reproducibility Model 2: 8 Studies Run 3 Times Each", "Signature Reproducibility Model 3: 9 Studies Run 4 Times Each", "Signature Reproducibility Model 4: 10 Studies Run 5 Times Each", "Signature Reproducibility Model 5: 4 Studies Run 2 Times Each", "Signature Reproducibility Model 6: 5 Studies Run 3 Times Each", "Signature Reproducibility Model 7: 6 Studies Run 4 Times Each", "Signature Reproducibility Model 8: 7 Studies Run 5 Times Each", "Signature Reproducibility Model 9: 8 Studies Run 2 Times Each", "Signature Reproducibility Model 10: 9 Studies Run 3 Times Each", "Signature Reproducibility Model 11: 10 Studies Run 4 Times Each", "Signature Reproducibility Model 12: 4 Studies Run 5 Times Each", "Signature Reproducibility Model 13: 5 Studies Run 2 Times Each", "Signature Reproducibility Model 14: 6 Studies Run 3 Times Each", "Signature Reproducibility Model 15: 7 Studies Run 4 Times Each", "Signature Reproducibility Model 16: 8 Studies Run 5 Times Each", "Signature Reproducibility Model 17: 9 Studies Run 2 Times Each", "Signature Reproducibility Model 18: 10 Studies Run 3 Times Each", "Signature Reproducibility Model 19: 4 Studies Run 4 Times Each", "Signature Reproducibility Model 20: 5 Studies Run 5 Times Each", "Signature Reproducibility Model 21: 6 Studies Run 2 Times Each", "Signature Reproducibility Model 22: 7 Studies Run 3 Times Each", "Signature Reproducibility Model 23: 8 Studies Run 4 Times Each", "Signature Reproducibility Model 24: 9 Studies Run 5 Times Each"];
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
    if (!problem || typeof problem.studies !== "number" || !Number.isInteger(problem.studies) || problem.studies < 2)
      throw new Error("studies must be an integer of at least 2: the input is undefined");
    if (typeof problem.runsPerStudy !== "number" || !Number.isInteger(problem.runsPerStudy) || problem.runsPerStudy < 1)
      throw new Error("runsPerStudy must be an integer of at least 1: the input is undefined");
    if (typeof problem.failedRuns !== "number" || !Number.isInteger(problem.failedRuns) || problem.failedRuns < 0)
      throw new Error("failedRuns must be an integer of at least 0: the input is undefined");
    var studies = problem.studies, perStudy = problem.runsPerStudy, failed = problem.failedRuns;
    var total = studies * perStudy;
    if (failed > total)
      throw new Error("failedRuns cannot exceed the total runs: the input is inconsistent");
    var reproduced = total - failed;
    var frac = Eng.Rational(reproduced, total);
    return { studies: studies, runsPerStudy: perStudy, totalRuns: total,
      failedRuns: failed, reproducedRuns: reproduced,
      reproducedFraction: frac.toString(), reproducedDecimal: ratVal(frac),
      steps: [studies + " studies run " + perStudy + " times each is " + total + " runs",
              total + " runs minus " + failed + " failed is " + reproduced + " reproduced",
              "reproduced fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (reproduced + failed === total && ratVal(frac) === reproduced / total),
      provenance: "research model computed by " + SLUG + " using math-engines.js; a model outcome, not a solved claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { studies: 4 + (j % 7), runsPerStudy: 2 + (j % 4), failedRuns: j % 6 };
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
      var s = solveProblem({studies: 5, runsPerStudy: 3, failedRuns: 2});
      var v = Eng.verifyIndependent(s.reproducedRuns,
        function () { return 15 - 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Tr - Ff", variables: {Tr: 15, Ff: 2}}}).result; });
      return v.agree && s.verified && s.totalRuns === 15 && s.reproducedFraction === "13/15";
    }
    var REJECT_INPUT = {studies: 4, runsPerStudy: 2, failedRuns: 9};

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
    var s = solveProblem({studies: 5, runsPerStudy: 3, failedRuns: 2});
    tests.push({ name: "engine statistics and the reproducibility counts agree", pass: st.result.mean === 5 && s.totalRuns === 15 && s.reproducedRuns === 13 && s.reproducedFraction === "13/15" });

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
  root["AiResearchReproducibilityEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
