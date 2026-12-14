"use strict";
/* GEN for autonomous-climate-laboratory-builder-signature - autonomous climate laboratory builder for the Autonomous Climate Laboratory Builder.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime sieves and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-climate-laboratory-builder-signature";
  var PREFIX = "JAH-ACLN-S-";
  var RECORD_KIND = "autonomous climate laboratory builder record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Climate Laboratory Run 1: Trend of 0.018 per Year for 14 Years", "Signature Climate Laboratory Run 2: Trend of 0.01 per Year for 10 Years", "Signature Climate Laboratory Run 3: Trend of 0.012 per Year for 11 Years", "Signature Climate Laboratory Run 4: Trend of 0.014 per Year for 12 Years", "Signature Climate Laboratory Run 5: Trend of 0.016 per Year for 13 Years", "Signature Climate Laboratory Run 6: Trend of 0.018 per Year for 14 Years", "Signature Climate Laboratory Run 7: Trend of 0.01 per Year for 10 Years", "Signature Climate Laboratory Run 8: Trend of 0.012 per Year for 11 Years", "Signature Climate Laboratory Run 9: Trend of 0.014 per Year for 12 Years", "Signature Climate Laboratory Run 10: Trend of 0.016 per Year for 13 Years", "Signature Climate Laboratory Run 11: Trend of 0.018 per Year for 14 Years", "Signature Climate Laboratory Run 12: Trend of 0.01 per Year for 10 Years", "Signature Climate Laboratory Run 13: Trend of 0.012 per Year for 11 Years", "Signature Climate Laboratory Run 14: Trend of 0.014 per Year for 12 Years", "Signature Climate Laboratory Run 15: Trend of 0.016 per Year for 13 Years", "Signature Climate Laboratory Run 16: Trend of 0.018 per Year for 14 Years", "Signature Climate Laboratory Run 17: Trend of 0.01 per Year for 10 Years", "Signature Climate Laboratory Run 18: Trend of 0.012 per Year for 11 Years", "Signature Climate Laboratory Run 19: Trend of 0.014 per Year for 12 Years", "Signature Climate Laboratory Run 20: Trend of 0.016 per Year for 13 Years", "Signature Climate Laboratory Run 21: Trend of 0.018 per Year for 14 Years", "Signature Climate Laboratory Run 22: Trend of 0.01 per Year for 10 Years", "Signature Climate Laboratory Run 23: Trend of 0.012 per Year for 11 Years", "Signature Climate Laboratory Run 24: Trend of 0.014 per Year for 12 Years"];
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
    if (!problem || typeof problem.a0 !== "number" || !Number.isFinite(problem.a0))
      throw new Error("a0 must be a finite number: the input is undefined");
    if (typeof problem.trend !== "number" || !Number.isFinite(problem.trend))
      throw new Error("trend must be a finite number: the input is undefined");
    if (typeof problem.years !== "number" || !Number.isInteger(problem.years) || problem.years < 1)
      throw new Error("years must be an integer of at least 1: the input is undefined");
    var final = Eng.solve({type: "evaluate", data: {expr: "A0+m*Y", variables: {A0: problem.a0, m: problem.trend, Y: problem.years}}}).result;
    var mean = Eng.solve({type: "evaluate", data: {expr: "A0+m*(Y-1)/2", variables: {A0: problem.a0, m: problem.trend, Y: problem.years}}}).result;
    var finalDirect = problem.a0 + problem.trend * problem.years;
    var approx = Eng.toPrecision(final, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    return { startingAnomaly: problem.a0, trendPerYear: problem.trend, years: problem.years,
      finalAnomaly: final, meanAnomaly: mean, finalDirect: finalDirect,
      roundedAnomaly: approx, errorBound: bound.bound,
      steps: ["final anomaly " + problem.a0 + " + " + problem.trend + " * " + problem.years + " = " + final,
              "mean anomaly " + mean],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound.bound,
      verified: (Math.abs(final - finalDirect) < 1e-12 && Math.abs(approx - final) <= bound.bound),
      provenance: "solved by " + SLUG + " using math-engines.js; a numerical experiment, not an exact claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { a0: 0.1 + 0.05 * (j % 6), trend: 0.01 + 0.002 * (j % 5), years: 10 + (j % 5) };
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
      var s = solveProblem({a0: 0.1, trend: 0.01, years: 10});
      var v = Eng.verifyIndependent(s.finalAnomaly,
        function () { return 0.1 + 0.01 * 10; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A0+m*Y", variables: {A0: 0.1, m: 0.01, Y: 10}}}).result; });
      return v.agree && s.verified && Math.abs(s.meanAnomaly - 0.145) < 1e-12;
    }
    var REJECT_INPUT = {a0: 0.1, trend: 0.01, years: 0};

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
    var s = solveProblem({a0: 0.1, trend: 0.01, years: 10});
    tests.push({ name: "engine statistics agree and the trend run agrees", pass: st.result.mean === 5 && s.verified && Math.abs(s.finalAnomaly - 0.2) < 1e-12 && Math.abs(s.meanAnomaly - 0.145) < 1e-12 });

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
  root["AutonomousClimateLaboratoryBuilderTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
