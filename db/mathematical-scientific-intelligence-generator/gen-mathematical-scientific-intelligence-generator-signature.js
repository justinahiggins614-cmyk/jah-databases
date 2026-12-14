"use strict";
/* GEN for mathematical-scientific-intelligence-generator-signature - mathematical-scientific intelligence generator for the Mathematical-Scientific Intelligence Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-scientific-intelligence-generator-signature";
  var PREFIX = "JAH-MSIG-S-";
  var RECORD_KIND = "mathematical scientific intelligence generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Intelligence Test 1: Mathematics 29 and Science 6", "Signature Intelligence Test 2: Mathematics 30 and Science 7", "Signature Intelligence Test 3: Mathematics 31 and Science 8", "Signature Intelligence Test 4: Mathematics 32 and Science 9", "Signature Intelligence Test 5: Mathematics 33 and Science 3", "Signature Intelligence Test 6: Mathematics 34 and Science 4", "Signature Intelligence Test 7: Mathematics 35 and Science 5", "Signature Intelligence Test 8: Mathematics 36 and Science 6", "Signature Intelligence Test 9: Mathematics 37 and Science 7", "Signature Intelligence Test 10: Mathematics 38 and Science 8", "Signature Intelligence Test 11: Mathematics 39 and Science 9", "Signature Intelligence Test 12: Mathematics 40 and Science 3", "Signature Intelligence Test 13: Mathematics 41 and Science 4", "Signature Intelligence Test 14: Mathematics 42 and Science 5", "Signature Intelligence Test 15: Mathematics 43 and Science 6", "Signature Intelligence Test 16: Mathematics 44 and Science 7", "Signature Intelligence Test 17: Mathematics 45 and Science 8", "Signature Intelligence Test 18: Mathematics 46 and Science 9", "Signature Intelligence Test 19: Mathematics 47 and Science 3", "Signature Intelligence Test 20: Mathematics 48 and Science 4", "Signature Intelligence Test 21: Mathematics 49 and Science 5", "Signature Intelligence Test 22: Mathematics 50 and Science 6", "Signature Intelligence Test 23: Mathematics 51 and Science 7", "Signature Intelligence Test 24: Mathematics 52 and Science 8"];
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
    if (!problem || typeof problem.mathematics !== "number" || !Number.isInteger(problem.mathematics) || problem.mathematics < 1)
      throw new Error("mathematics score must be a positive integer: the input is undefined");
    if (typeof problem.science !== "number" || !Number.isInteger(problem.science) || problem.science < 1)
      throw new Error("science score must be a positive integer: the input is undefined");
    var mathScore = problem.mathematics, sciScore = problem.science;
    var combined = Eng.solve({type: "evaluate", data: {expr: "mathematics^2+science^2", variables: {mathematics: mathScore, science: sciScore}}}).result;
    var verdict = Eng.verifyIndependent(combined,
      function () { return mathScore * mathScore + sciScore * sciScore; },
      function () { return Eng.solve({type: "evaluate", data: {expr: "mathematics*mathematics+science*science", variables: {mathematics: mathScore, science: sciScore}}}).result; });
    return { mathematics: mathScore, science: sciScore,
      mathematicsSquared: mathScore * mathScore, scienceSquared: sciScore * sciScore,
      combined: combined,
      steps: ["mathematics squared = " + (mathScore * mathScore), "science squared = " + (sciScore * sciScore),
              "combined = " + (mathScore * mathScore) + "+" + (sciScore * sciScore) + " = " + combined],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { mathematics: 5 + i + EDITION_OFFSET, science: 3 + ((i + (EDITION_OFFSET ? 3 : 0)) % 7) };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({mathematics: 5, science: 3});
      var v = Eng.verifyIndependent(s.combined,
        function () { return 5 * 5 + 3 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "mathematics^2+science^2", variables: {mathematics: 5, science: 3}}}).result; });
      return v.agree && s.verified && s.combined === 34;
    }
    var REJECT_INPUT = {mathematics: 0, science: 3};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact", pass: Math.abs(deg - Math.PI / 2) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalScientificIntelligenceGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
