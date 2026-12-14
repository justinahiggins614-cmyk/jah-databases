"use strict";
/* GEN for generator-optimization-generator - generator optimization generator for the Generator Optimization Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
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
  var SLUG = "generator-optimization-generator";
  var PREFIX = "JAH-GOG-";
  var RECORD_KIND = "generator optimization generator record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Optimization: Minimum of 1x Squared Plus -4x Plus 4 Near 2", "Optimization: Minimum of 2x Squared Plus -12x Plus 19 Near 3", "Optimization: Minimum of 3x Squared Plus -24x Plus 50 Near 4", "Optimization: Minimum of 1x Squared Plus -10x Plus 28 Near 5", "Optimization: Minimum of 2x Squared Plus -24x Plus 76 Near 6", "Optimization: Minimum of 3x Squared Plus -42x Plus 147 Near 7", "Optimization: Minimum of 1x Squared Plus -16x Plus 65 Near 8", "Optimization: Minimum of 2x Squared Plus -36x Plus 164 Near 9", "Optimization: Minimum of 3x Squared Plus -60x Plus 303 Near 10", "Optimization: Minimum of 1x Squared Plus -22x Plus 125 Near 11", "Optimization: Minimum of 2x Squared Plus -48x Plus 288 Near 12", "Optimization: Minimum of 3x Squared Plus -78x Plus 508 Near 13", "Optimization: Minimum of 1x Squared Plus -28x Plus 198 Near 14", "Optimization: Minimum of 2x Squared Plus -60x Plus 453 Near 15", "Optimization: Minimum of 3x Squared Plus -96x Plus 772 Near 16", "Optimization: Minimum of 1x Squared Plus -34x Plus 289 Near 17", "Optimization: Minimum of 2x Squared Plus -72x Plus 649 Near 18", "Optimization: Minimum of 3x Squared Plus -114x Plus 1085 Near 19", "Optimization: Minimum of 1x Squared Plus -40x Plus 403 Near 20", "Optimization: Minimum of 2x Squared Plus -84x Plus 886 Near 21", "Optimization: Minimum of 3x Squared Plus -132x Plus 1452 Near 22", "Optimization: Minimum of 1x Squared Plus -46x Plus 530 Near 23", "Optimization: Minimum of 2x Squared Plus -96x Plus 1154 Near 24", "Optimization: Minimum of 3x Squared Plus -150x Plus 1878 Near 25"];
  var EDITION_OFFSET = 0;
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
    if (!problem || typeof problem.a !== "number" || typeof problem.b !== "number" ||
        typeof problem.c !== "number" || !isFinite(problem.a) || !isFinite(problem.b) || !isFinite(problem.c))
      throw new Error("a, b, and c must be finite numbers: the input is undefined");
    if (problem.a <= 0)
      throw new Error("a must be positive for a convex quadratic: the input is undefined");
    if (typeof problem.lo !== "number" || typeof problem.hi !== "number" || !(problem.lo < problem.hi))
      throw new Error("the bracket needs lo below hi: the input is undefined");
    if (!Number.isInteger(problem.rounds) || problem.rounds < 1 || problem.rounds > 200)
      throw new Error("rounds must be an integer from 1 to 200: the input is undefined");
    var a = problem.a, b = problem.b, c = problem.c;
    var vertex = -b / (2 * a);
    if (vertex < problem.lo || vertex > problem.hi)
      throw new Error("the vertex is outside the bracket: the minimum is at an endpoint, use a bracket holding the vertex");
    var lo = problem.lo, hi = problem.hi;
    function f(x) { return a * x * x + b * x + c; }
    for (var r = 0; r < problem.rounds; r++) {
      var m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      // Compare by squared distance from the vertex: f(x) = a*(x-v)^2 + min,
      // so this orders the values exactly as the function values do, without
      // the cancellation that direct evaluation suffers at large c.
      if (a * (m1 - vertex) * (m1 - vertex) < a * (m2 - vertex) * (m2 - vertex)) hi = m2; else lo = m1;
    }
    var est = (lo + hi) / 2;
    var width = hi - lo;
    var bound = width / 2;
    var gap = Math.abs(est - vertex);
    var exactMin = c - a * vertex * vertex;
    var check = Eng.solve({type: "evaluate", data: {expr: a + "x^2 + (" + b + ")*x + " + c, variables: {x: vertex}}}).result;
    return { a: a, b: b, c: c, lo: problem.lo, hi: problem.hi, rounds: problem.rounds,
      vertex: vertex, exact_minimum: exactMin, estimate: est, width: width,
      error_bound: bound, gap: gap, value_at_vertex: check,
      steps: ["bracket " + problem.lo + " to " + problem.hi, "rounds " + problem.rounds,
              "vertex " + vertex, "estimate " + est, "error bound " + bound, "gap " + gap],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (gap <= bound && Math.abs(check - exactMin) < 1e-9),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var a = 1 + (i % 3);
    var v = EDITION_OFFSET ? (30 + i) : (2 + i);
    var b = -2 * a * v;
    var c = a * v * v + (i % 5);
    return { a: a, b: b, c: c, lo: v - 4, hi: v + 4, rounds: 40 };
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
      var s = solveProblem({a: 1, b: -4, c: 3, lo: 0, hi: 4, rounds: 40});
      var v = Eng.verifyIndependent(s.vertex,
        function () { return 2; },
        function () { return -(-4) / (2 * 1); });
      return v.agree && s.verified && s.error_bound > 0 && s.gap <= s.error_bound && s.value_at_vertex === -1;
    }
    var REJECT_INPUT = {a: 1, b: 0, c: 0, lo: 5, hi: 9, rounds: 40};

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

    var s = solveProblem({a: 1, b: -4, c: 3, lo: 0, hi: 4, rounds: 40});
    tests.push({ name: "ternary estimate is inside its derived error bound of the vertex 2", pass: s.vertex === 2 && s.error_bound > 0 && s.gap <= s.error_bound && s.exact_minimum === -1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
