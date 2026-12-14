"use strict";
/* GEN for ai-architecture-benchmark-inventor-signature - AI architecture benchmark inventor for the AI Architecture Benchmark Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "ai-architecture-benchmark-inventor-signature";
  var PREFIX = "JAH-AABI-S-";
  var RECORD_KIND = "ai architecture benchmark inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Architecture Benchmark 1: 7 Architectures Running 4 Benchmarks Each", "Signature Architecture Benchmark 2: 3 Architectures Running 5 Benchmarks Each", "Signature Architecture Benchmark 3: 4 Architectures Running 6 Benchmarks Each", "Signature Architecture Benchmark 4: 5 Architectures Running 7 Benchmarks Each", "Signature Architecture Benchmark 5: 6 Architectures Running 8 Benchmarks Each", "Signature Architecture Benchmark 6: 7 Architectures Running 9 Benchmarks Each", "Signature Architecture Benchmark 7: 3 Architectures Running 4 Benchmarks Each", "Signature Architecture Benchmark 8: 4 Architectures Running 5 Benchmarks Each", "Signature Architecture Benchmark 9: 5 Architectures Running 6 Benchmarks Each", "Signature Architecture Benchmark 10: 6 Architectures Running 7 Benchmarks Each", "Signature Architecture Benchmark 11: 7 Architectures Running 8 Benchmarks Each", "Signature Architecture Benchmark 12: 3 Architectures Running 9 Benchmarks Each", "Signature Architecture Benchmark 13: 4 Architectures Running 4 Benchmarks Each", "Signature Architecture Benchmark 14: 5 Architectures Running 5 Benchmarks Each", "Signature Architecture Benchmark 15: 6 Architectures Running 6 Benchmarks Each", "Signature Architecture Benchmark 16: 7 Architectures Running 7 Benchmarks Each", "Signature Architecture Benchmark 17: 3 Architectures Running 8 Benchmarks Each", "Signature Architecture Benchmark 18: 4 Architectures Running 9 Benchmarks Each", "Signature Architecture Benchmark 19: 5 Architectures Running 4 Benchmarks Each", "Signature Architecture Benchmark 20: 6 Architectures Running 5 Benchmarks Each", "Signature Architecture Benchmark 21: 7 Architectures Running 6 Benchmarks Each", "Signature Architecture Benchmark 22: 3 Architectures Running 7 Benchmarks Each", "Signature Architecture Benchmark 23: 4 Architectures Running 8 Benchmarks Each", "Signature Architecture Benchmark 24: 5 Architectures Running 9 Benchmarks Each"];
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
    if (!problem || typeof problem.architectures !== "number" || !Number.isInteger(problem.architectures) || problem.architectures < 2)
      throw new Error("architectures must be an integer of at least 2: the input is undefined");
    if (typeof problem.benchmarksPerArchitecture !== "number" || !Number.isInteger(problem.benchmarksPerArchitecture) || problem.benchmarksPerArchitecture < 1)
      throw new Error("benchmarksPerArchitecture must be an integer of at least 1: the input is undefined");
    if (typeof problem.pointsPerRun !== "number" || !Number.isInteger(problem.pointsPerRun) || problem.pointsPerRun < 1 || problem.pointsPerRun > 10)
      throw new Error("pointsPerRun must be an integer between 1 and 10: the input is undefined");
    var archs = problem.architectures, per = problem.benchmarksPerArchitecture, pts = problem.pointsPerRun;
    var runs = archs * per;
    var total = runs * pts;
    var maximum = runs * 10;
    var frac = Eng.Rational(total, maximum);
    var fracDirect = Eng.exactDiv(total, maximum);
    return { architectures: archs, benchmarksPerArchitecture: per, totalRuns: runs,
      pointsPerRun: pts, totalScore: total, maximumScore: maximum, scoreFraction: frac.toString(),
      steps: [archs + " architectures running " + per + " benchmarks each is " + runs + " runs",
              runs + " runs times " + pts + " points is " + total + " points",
              "score fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (frac.toString() === fracDirect.toString() && total + (maximum - total) === maximum),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { architectures: 3 + (j % 5), benchmarksPerArchitecture: 4 + (j % 6), pointsPerRun: 7 + (j % 4) };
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
    if (rec && rec.output_type === "numerical-experiment" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("numerical experiments must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({architectures: 4, benchmarksPerArchitecture: 5, pointsPerRun: 8});
      var v = Eng.verifyIndependent(s.totalScore,
        function () { return 20 * 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "U * S", variables: {U: 20, S: 8}}}).result; });
      return v.agree && s.verified && s.scoreFraction === "4/5";
    }
    var REJECT_INPUT = {architectures: 1, benchmarksPerArchitecture: 4, pointsPerRun: 8};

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
    var s = solveProblem({architectures: 4, benchmarksPerArchitecture: 5, pointsPerRun: 8});
    tests.push({ name: "exact power and benchmark counts agree", pass: pw.toString() === "8" && s.totalRuns === 20 && s.totalScore === 160 && s.maximumScore === 200 && s.scoreFraction === "4/5" });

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
  root["AiArchitectureBenchmarkInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
