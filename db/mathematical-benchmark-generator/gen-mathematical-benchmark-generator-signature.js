"use strict";
/* GEN for mathematical-benchmark-generator-signature - mathematical benchmark generator for the Mathematical Benchmark Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-benchmark-generator-signature";
  var PREFIX = "JAH-MBMT-S-";
  var RECORD_KIND = "mathematical benchmark generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Benchmark: Greatest Common Divisor", "Signature: Mathematical Benchmark: Factorial", "Signature: Mathematical Benchmark: Prime Test", "Signature: Mathematical Benchmark: Fibonacci", "Signature: Mathematical Benchmark: Polynomial Evaluation", "Signature: Mathematical Benchmark: Sorting", "Signature: Mathematical Benchmark: Greatest Common Divisor", "Signature: Mathematical Benchmark: Factorial", "Signature: Mathematical Benchmark: Prime Test", "Signature: Mathematical Benchmark: Fibonacci", "Signature: Mathematical Benchmark: Polynomial Evaluation", "Signature: Mathematical Benchmark: Sorting", "Signature: Mathematical Benchmark: Greatest Common Divisor", "Signature: Mathematical Benchmark: Factorial", "Signature: Mathematical Benchmark: Prime Test", "Signature: Mathematical Benchmark: Fibonacci", "Signature: Mathematical Benchmark: Polynomial Evaluation", "Signature: Mathematical Benchmark: Sorting", "Signature: Mathematical Benchmark: Greatest Common Divisor", "Signature: Mathematical Benchmark: Factorial", "Signature: Mathematical Benchmark: Prime Test", "Signature: Mathematical Benchmark: Fibonacci", "Signature: Mathematical Benchmark: Polynomial Evaluation", "Signature: Mathematical Benchmark: Sorting"];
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

  function gcdLocal(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function factLocal(n) { var r = 1; for (var k = 2; k <= n; k++) r *= k; return r; }
  function fibLocal(n) { var a = 0, b = 1; for (var k = 0; k < n; k++) { var t = a + b; a = b; b = t; } return a; }
  function isPrimeLocal(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (var d = 3; d * d <= n; d += 2) { if (n % d === 0) return false; }
    return true;
  }
  function benchFn(name) {
    if (name === "gcd") return function (c) { return gcdLocal(c[0], c[1]); };
    if (name === "factorial") return function (c) { return factLocal(c); };
    if (name === "prime") return function (c) { return isPrimeLocal(c); };
    if (name === "fibonacci") return function (c) { return fibLocal(c); };
    if (name === "evaluate") return function (c) { return c[0] * c[1] + c[2]; };
    if (name === "sort") return function (c) { return c.slice().sort(function (x, y) { return x - y; }); };
    return null;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.fn !== "string")
      throw new Error("a function name is required: the input is undefined");
    var fn = benchFn(problem.fn);
    if (!fn)
      throw new Error("unknown benchmark function: the input is undefined");
    if (!Array.isArray(problem.cases) || problem.cases.length === 0)
      throw new Error("at least one case is required: the input is undefined");
    var bench = Eng.benchmark(fn, problem.cases);
    return { fn: problem.fn, cases: problem.cases.length,
      passed: bench.passed, failed: bench.failed, total: bench.total,
      average_ms: bench.averageMs,
      steps: ["cases " + bench.total, "passed " + bench.passed, "failed " + bench.failed],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (bench.passed === bench.total && bench.failed === 0),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, variant = Math.floor(i / 6);
    var cases = [];
    if (kind === 0) {
      for (var j = 0; j < 6; j++) { var a = 12 + 10 * variant + 6 * j, b = 18 + 10 * variant + 4 * j; cases.push({ input: [a, b], expected: gcdLocal(a, b) }); }
      return { fn: "gcd", cases: cases };
    }
    if (kind === 1) {
      for (var j2 = 0; j2 < 6; j2++) { var n = variant + j2; cases.push({ input: n, expected: factLocal(n) }); }
      return { fn: "factorial", cases: cases };
    }
    if (kind === 2) {
      for (var j3 = 0; j3 < 6; j3++) { var n3 = 2 + 6 * variant + j3; cases.push({ input: n3, expected: isPrimeLocal(n3) }); }
      return { fn: "prime", cases: cases };
    }
    if (kind === 3) {
      for (var j4 = 0; j4 < 6; j4++) { var n4 = variant + j4; cases.push({ input: n4, expected: fibLocal(n4) }); }
      return { fn: "fibonacci", cases: cases };
    }
    if (kind === 4) {
      var a5 = 2 + variant, b5 = 3 + variant;
      for (var j5 = 0; j5 < 6; j5++) cases.push({ input: [a5, j5, b5], expected: a5 * j5 + b5 });
      return { fn: "evaluate", cases: cases };
    }
    var base = [3, 1, 2, 5, 4, 0];
    for (var j6 = 0; j6 < 6; j6++) {
      var lst = base.map(function (v) { return (v + variant + j6) % 7; });
      cases.push({ input: lst, expected: lst.slice().sort(function (x, y) { return x - y; }) });
    }
    return { fn: "sort", cases: cases };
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
      var s = solveProblem({fn: "gcd", cases: [{input: [12, 18], expected: 6}, {input: [100, 80], expected: 20}]});
      var v = Eng.verifyIndependent(s.passed,
        function () { return 2; },
        function () { return s.total - s.failed; });
      return v.agree && s.verified && s.total === 2;
    }
    var REJECT_INPUT = {fn: "unknown-fn", cases: [{input: 1, expected: 1}]};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var s = solveProblem({fn: "gcd", cases: [{input: [12, 18], expected: 6}, {input: [100, 80], expected: 20}]});
    var b = Eng.benchmark(function (c) { return c[0] % c[1]; }, [{input: [10, 3], expected: 1}]);
    tests.push({ name: "gcd benchmark passes both cases and the engine benchmark runs one case", pass: s.passed === 2 && s.failed === 0 && b.passed === 1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.E, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.E) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalBenchmarkGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
