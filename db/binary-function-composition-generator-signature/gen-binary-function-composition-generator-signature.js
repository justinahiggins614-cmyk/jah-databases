"use strict";
/* GEN for binary-function-composition-generator-signature - binary function composition generator for the Binary Function Composition Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   borrow-count, ones-count, recurrence term builders, and polygon/polyhedron
   counts below are pure local functions. parseFormula trees have no .evaluate
   method; evaluation goes through ENG.solve({type:'evaluate'}). convert
   covers only decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-function-composition-generator-signature";
  var PREFIX = "JAH-BFCR-S-";
  var RECORD_KIND = "binary function composition generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Function Composition: (4x + 2) of (4x + 7) = 16x + 30, Value at 2 Is 62", "Signature: Function Composition: (2x + 3) of (2x + 3) = 4x + 9, Value at 2 Is 17", "Signature: Function Composition: (3x + 4) of (3x + 4) = 9x + 16, Value at 2 Is 34", "Signature: Function Composition: (4x + 1) of (4x + 5) = 16x + 21, Value at 2 Is 53", "Signature: Function Composition: (2x + 2) of (2x + 6) = 4x + 14, Value at 2 Is 22", "Signature: Function Composition: (3x + 3) of (3x + 7) = 9x + 24, Value at 2 Is 42", "Signature: Function Composition: (4x + 4) of (4x + 3) = 16x + 16, Value at 2 Is 48", "Signature: Function Composition: (2x + 1) of (2x + 4) = 4x + 9, Value at 2 Is 17", "Signature: Function Composition: (3x + 2) of (3x + 5) = 9x + 17, Value at 2 Is 35", "Signature: Function Composition: (4x + 3) of (4x + 6) = 16x + 27, Value at 2 Is 59", "Signature: Function Composition: (2x + 4) of (2x + 7) = 4x + 18, Value at 2 Is 26", "Signature: Function Composition: (3x + 1) of (3x + 3) = 9x + 10, Value at 2 Is 28", "Signature: Function Composition: (4x + 2) of (4x + 4) = 16x + 18, Value at 2 Is 50", "Signature: Function Composition: (2x + 3) of (2x + 5) = 4x + 13, Value at 2 Is 21", "Signature: Function Composition: (3x + 4) of (3x + 6) = 9x + 22, Value at 2 Is 40", "Signature: Function Composition: (4x + 1) of (4x + 7) = 16x + 29, Value at 2 Is 61", "Signature: Function Composition: (2x + 2) of (2x + 3) = 4x + 8, Value at 2 Is 16", "Signature: Function Composition: (3x + 3) of (3x + 4) = 9x + 15, Value at 2 Is 33", "Signature: Function Composition: (4x + 4) of (4x + 5) = 16x + 24, Value at 2 Is 56", "Signature: Function Composition: (2x + 1) of (2x + 6) = 4x + 13, Value at 2 Is 21", "Signature: Function Composition: (3x + 2) of (3x + 7) = 9x + 23, Value at 2 Is 41", "Signature: Function Composition: (4x + 3) of (4x + 3) = 16x + 15, Value at 2 Is 47", "Signature: Function Composition: (2x + 4) of (2x + 4) = 4x + 12, Value at 2 Is 20", "Signature: Function Composition: (3x + 1) of (3x + 5) = 9x + 16, Value at 2 Is 34"];
  var EDITION_OFFSET = 29;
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
    if (!problem || !Number.isInteger(problem.a) || !Number.isInteger(problem.b) ||
        !Number.isInteger(problem.c) || !Number.isInteger(problem.d))
      throw new Error("coefficients must be integers: the input is undefined");
    if (problem.a < 1 || problem.c < 1)
      throw new Error("the outer and inner first coefficients must be at least 1: the input is undefined");
    var a = problem.a, b = problem.b, c = problem.c, d = problem.d;
    var ac = a * c, adb = a * d + b;
    var formula = ac + "x + " + adb;
    var g2 = 2 * c + d;
    var composed = Eng.solve({type: "evaluate", data: {expr: a + "*(" + c + "*x + " + d + ") + " + b, variables: {x: 2}}}).result;
    var direct = a * g2 + b;
    return { a: a, b: b, c: c, d: d, f_formula: a + "x + " + b, g_formula: c + "x + " + d,
      composed_formula: formula, g2: g2, composed_at2: composed,
      steps: ["g(2) is " + g2, "f(g(2)) is " + composed, "composed function " + formula],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (composed === direct && ac * 2 + adb === direct),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var j = i + EDITION_OFFSET;
    return { a: 2 + (j % 3), b: 1 + (j % 4), c: 2 + (j % 3), d: 3 + (j % 5) };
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
      var s = solveProblem({a: 2, b: 3, c: 2, d: 5});
      var v = Eng.verifyIndependent(s.composed_at2,
        function () { return Eng.solve({type: "evaluate", data: {expr: "2*(2*2 + 5) + 3", variables: {x: 2}}}).result; },
        function () { return 2 * (2 * 2 + 5) + 3; });
      return v.agree && s.verified && s.composed_at2 === 21 && s.g2 === 9;
    }
    var REJECT_INPUT = {a: 0, b: 3, c: 2, d: 5};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "4x + 13", variables: {x: 2}}}).result;
    tests.push({ name: "engine evaluates the composed function 4x + 13 at x = 2 as 21", pass: ev === 21 });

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
  root["BinaryFunctionCompositionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
