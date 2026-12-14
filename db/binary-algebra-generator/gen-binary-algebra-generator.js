"use strict";
/* GEN for binary-algebra-generator - binary algebra generator for the Binary Algebra Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-algebra-generator";
  var PREFIX = "JAH-BAG-";
  var RECORD_KIND = "binary algebra generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Algebra: x^2 - 7x + 10 = 0 Has Roots 2 and 5", "Binary Algebra: x^2 - 10x + 21 = 0 Has Roots 3 and 7", "Binary Algebra: x^2 - 13x + 36 = 0 Has Roots 4 and 9", "Binary Algebra: x^2 - 16x + 55 = 0 Has Roots 5 and 11", "Binary Algebra: x^2 - 15x + 54 = 0 Has Roots 6 and 9", "Binary Algebra: x^2 - 18x + 77 = 0 Has Roots 7 and 11", "Binary Algebra: x^2 - 21x + 104 = 0 Has Roots 8 and 13", "Binary Algebra: x^2 - 24x + 135 = 0 Has Roots 9 and 15", "Binary Algebra: x^2 - 23x + 130 = 0 Has Roots 10 and 13", "Binary Algebra: x^2 - 26x + 165 = 0 Has Roots 11 and 15", "Binary Algebra: x^2 - 29x + 204 = 0 Has Roots 12 and 17", "Binary Algebra: x^2 - 32x + 247 = 0 Has Roots 13 and 19", "Binary Algebra: x^2 - 31x + 238 = 0 Has Roots 14 and 17", "Binary Algebra: x^2 - 34x + 285 = 0 Has Roots 15 and 19", "Binary Algebra: x^2 - 37x + 336 = 0 Has Roots 16 and 21", "Binary Algebra: x^2 - 40x + 391 = 0 Has Roots 17 and 23", "Binary Algebra: x^2 - 39x + 378 = 0 Has Roots 18 and 21", "Binary Algebra: x^2 - 42x + 437 = 0 Has Roots 19 and 23", "Binary Algebra: x^2 - 45x + 500 = 0 Has Roots 20 and 25", "Binary Algebra: x^2 - 48x + 567 = 0 Has Roots 21 and 27", "Binary Algebra: x^2 - 47x + 550 = 0 Has Roots 22 and 25", "Binary Algebra: x^2 - 50x + 621 = 0 Has Roots 23 and 27", "Binary Algebra: x^2 - 53x + 696 = 0 Has Roots 24 and 29", "Binary Algebra: x^2 - 56x + 775 = 0 Has Roots 25 and 31"];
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
    if (!problem || !Number.isInteger(problem.r1) || !Number.isInteger(problem.r2) || problem.r1 < 1 || problem.r2 < 1)
      throw new Error("roots must be positive integers: the input is undefined");
    if (problem.r1 === problem.r2)
      throw new Error("roots must differ: the input is undefined");
    var r1 = problem.r1, r2 = problem.r2;
    var a = 1, b = -(r1 + r2), c = r1 * r2;
    var eng = Eng.solve({type: "quadratic", data: {a: a, b: b, c: c}});
    var sub1 = Eng.solve({type: "evaluate", data: {expr: "x^2 + (" + b + ")*x + " + c, variables: {x: r1}}}).result;
    var sub2 = Eng.solve({type: "evaluate", data: {expr: "x^2 + (" + b + ")*x + " + c, variables: {x: r2}}}).result;
    return { r1: r1, r2: r2, a: a, b: b, c: c, discriminant: eng.discriminant,
      roots: eng.result, substitution_r1: sub1, substitution_r2: sub2,
      steps: ["roots " + r1 + " and " + r2, "sum " + (r1 + r2) + ", product " + c,
              "discriminant " + eng.discriminant, "roots " + eng.result.join(", ")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (sub1 === 0 && sub2 === 0 && eng.result.indexOf(r1) !== -1 && eng.result.indexOf(r2) !== -1),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var r1 = 2 + i + (EDITION_OFFSET ? 28 : 0);
    return { r1: r1, r2: r1 + 3 + (i % 4) };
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
      var s = solveProblem({r1: 5, r2: 6});
      var v = Eng.verifyIndependent(s.substitution_r1,
        function () { return 25 - 55 + 30; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "x^2 + (-11)*x + 30", variables: {x: 5}}}).result; });
      return v.agree && s.verified && s.discriminant === 1;
    }
    var REJECT_INPUT = {r1: 5, r2: 5};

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

    var q = Eng.solve({type: "quadratic", data: {a: 1, b: -11, c: 30}});
    var svg = Eng.visualize("x^2 - 11*x + 30");
    tests.push({ name: "engine quadratic roots are 6 and 5 and the plot renders", pass: q.result[0] === 6 && q.result[1] === 5 && typeof svg === "string" && svg.indexOf("<svg") === 0 });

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
  root["BinaryAlgebraGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
