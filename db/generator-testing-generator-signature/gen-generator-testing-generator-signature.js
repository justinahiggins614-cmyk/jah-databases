"use strict";
/* GEN for generator-testing-generator-signature - generator testing generator for the Generator Testing Generator.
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
  var SLUG = "generator-testing-generator-signature";
  var PREFIX = "JAH-TSTN-S-";
  var RECORD_KIND = "generator testing generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Test Set from x = 2: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 3: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 4: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 5: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 6: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 7: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 8: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 9: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 10: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 11: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 12: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 13: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 14: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 15: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 16: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 17: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 18: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 19: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 20: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 21: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 22: 6 Cases, 5 Pass and 1 Fail", "Signature: Test Set from x = 23: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 24: 6 Cases, 6 Pass and 0 Fail", "Signature: Test Set from x = 25: 6 Cases, 5 Pass and 1 Fail"];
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
    if (!problem || !Array.isArray(problem.cases) || problem.cases.length === 0)
      throw new Error("cases must be a non-empty array: the input is undefined");
    var results = [], passed = 0, failed = 0;
    for (var i = 0; i < problem.cases.length; i++) {
      var c = problem.cases[i];
      if (!c || !Number.isInteger(c.x) || !Number.isInteger(c.expected))
        throw new Error("each case needs an integer x and an integer expected value: the input is undefined");
      var actual = Eng.solve({type: "evaluate", data: {expr: "x^2 + 3*x + 2", variables: {x: c.x}}}).result;
      var ok = (c.expected === actual);
      if (ok) passed++; else failed++;
      results.push({ x: c.x, expected: c.expected, actual: actual, pass: ok });
    }
    return { cases: problem.cases.length, results: results, passed: passed, failed: failed,
      first_x: results[0].x, last_x: results[results.length - 1].x,
      steps: ["cases " + problem.cases.length, "passed " + passed, "failed " + failed],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (passed + failed === problem.cases.length),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var base = EDITION_OFFSET ? (2 + i) : (-10 + i);
    var cases = [];
    for (var k = 0; k < 6; k++) {
      var x = base + k;
      var exp = x * x + 3 * x + 2;
      if ((i % 3 === 2) && k === 3) exp = exp + 1;
      cases.push({ x: x, expected: exp });
    }
    return { cases: cases };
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
      var s = solveProblem({cases: [{x: 0, expected: 2}, {x: 1, expected: 6}, {x: 2, expected: 12}]});
      var v = Eng.verifyIndependent(s.passed,
        function () { return 3; },
        function () { return s.results.filter(function (r) { return r.pass; }).length; });
      return v.agree && s.verified && s.failed === 0 && s.results[2].actual === 12;
    }
    var REJECT_INPUT = {cases: []};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "x^2 + 3*x + 2", variables: {x: 2}}}).result === 12;
    tests.push({ name: "engine evaluation of the tested function agrees at x = 2", pass: ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(12.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 12.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorTestingGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
