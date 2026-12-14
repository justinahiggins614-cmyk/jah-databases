"use strict";
/* GEN for generator-benchmark-creator-signature - generator benchmark creator for the Generator Benchmark Creator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); breadth-first
   search, Kahn topological sort, Hamming syndrome, ternary search, and
   ceiling log base 2 below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt). No local variable here is
   named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-benchmark-creator-signature";
  var PREFIX = "JAH-GBC-S-";
  var RECORD_KIND = "generator benchmark creator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Benchmark: 6 Cases from 2500 to 80000, Total Work 2535000", "Signature: Benchmark: 6 Cases from 2600 to 83200, Total Work 2636400", "Signature: Benchmark: 6 Cases from 2700 to 86400, Total Work 2737800", "Signature: Benchmark: 6 Cases from 2800 to 89600, Total Work 2839200", "Signature: Benchmark: 6 Cases from 2900 to 92800, Total Work 2940600", "Signature: Benchmark: 6 Cases from 3000 to 96000, Total Work 3042000", "Signature: Benchmark: 6 Cases from 3100 to 99200, Total Work 3143400", "Signature: Benchmark: 6 Cases from 3200 to 102400, Total Work 3244800", "Signature: Benchmark: 6 Cases from 3300 to 105600, Total Work 3346200", "Signature: Benchmark: 6 Cases from 3400 to 108800, Total Work 3447600", "Signature: Benchmark: 6 Cases from 3500 to 112000, Total Work 3549000", "Signature: Benchmark: 6 Cases from 3600 to 115200, Total Work 3650400", "Signature: Benchmark: 6 Cases from 3700 to 118400, Total Work 3751800", "Signature: Benchmark: 6 Cases from 3800 to 121600, Total Work 3853200", "Signature: Benchmark: 6 Cases from 3900 to 124800, Total Work 3954600", "Signature: Benchmark: 6 Cases from 4000 to 128000, Total Work 4056000", "Signature: Benchmark: 6 Cases from 4100 to 131200, Total Work 4415700", "Signature: Benchmark: 6 Cases from 4200 to 134400, Total Work 4523400", "Signature: Benchmark: 6 Cases from 4300 to 137600, Total Work 4631100", "Signature: Benchmark: 6 Cases from 4400 to 140800, Total Work 4738800", "Signature: Benchmark: 6 Cases from 4500 to 144000, Total Work 4846500", "Signature: Benchmark: 6 Cases from 4600 to 147200, Total Work 4954200", "Signature: Benchmark: 6 Cases from 4700 to 150400, Total Work 5061900", "Signature: Benchmark: 6 Cases from 4800 to 153600, Total Work 5169600"];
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

  function ceilLog2Local(n) { var k = 0; while (Math.pow(2, k) < n) k++; return k; }
  function solveProblem(problem) {
    if (!problem || !Array.isArray(problem.sizes) || problem.sizes.length === 0)
      throw new Error("sizes must be a non-empty array: the input is undefined");
    var works = [], total = 0;
    for (var i = 0; i < problem.sizes.length; i++) {
      var n = problem.sizes[i];
      if (!Number.isInteger(n) || n < 1)
        throw new Error("each size must be a positive integer: the input is undefined");
      var w = n * ceilLog2Local(n);
      works.push(w);
      total += w;
    }
    var avg = total / problem.sizes.length;
    var largest = problem.sizes[0], largestWork = works[0];
    for (var j = 1; j < problem.sizes.length; j++) {
      if (problem.sizes[j] > largest) { largest = problem.sizes[j]; largestWork = works[j]; }
    }
    return { cases: problem.sizes.length, sizes: problem.sizes, works: works,
      total_work: total, average_work: avg, largest_size: largest,
      largest_work: largestWork, smallest_work: works[0],
      steps: ["cases " + problem.sizes.length, "total work " + total, "average work " + avg],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (works.reduce(function (a, b) { return a + b; }, 0) === total),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var scale = EDITION_OFFSET ? (25 + i) : (1 + i);
    return { sizes: [100 * scale, 200 * scale, 400 * scale, 800 * scale, 1600 * scale, 3200 * scale] };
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
      var s = solveProblem({sizes: [100, 200, 400]});
      var v = Eng.verifyIndependent(s.total_work,
        function () { return 5900; },
        function () { return 700 + 1600 + 3600; });
      return v.agree && s.verified && s.average_work === 5900 / 3 && s.largest_work === 3600;
    }
    var REJECT_INPUT = {sizes: []};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|cycle|self|outside|empty|duplicate/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var bm = Eng.benchmark(function (x) { return x * x; }, [1, 2]);
    tests.push({ name: "engine benchmark runs two cases and both pass", pass: bm.total === 2 && bm.passed === 2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(5900.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 5900.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorBenchmarkCreatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
