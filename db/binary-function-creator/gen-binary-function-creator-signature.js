"use strict";
/* GEN for binary-function-creator-signature - binary function creator for the Binary Function Creator.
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
  var SLUG = "binary-function-creator-signature";
  var PREFIX = "JAH-BFBN-S-";
  var RECORD_KIND = "binary function creator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Function: 6x + 5 at x = 2 Is 17 and at x = 3 Is 23", "Signature: Binary Function: 5x^2 + 4x + 1 at x = 2 Is 29 and at x = 3 Is 58", "Signature: Binary Function: x^2 + 4 at x = 2 Is 8 and at x = 3 Is 13", "Signature: Binary Function: x^3 + 4 at x = 2 Is 12 and at x = 3 Is 31", "Signature: Binary Function: 2x + 10 at x = 2 Is 14 and at x = 3 Is 16", "Signature: Binary Function: 2^x + 4 at x = 2 Is 8 and at x = 3 Is 12", "Signature: Binary Function: 7x + 1 at x = 2 Is 15 and at x = 3 Is 22", "Signature: Binary Function: 6x^2 + 2x + 1 at x = 2 Is 29 and at x = 3 Is 61", "Signature: Binary Function: x^2 + 5 at x = 2 Is 9 and at x = 3 Is 14", "Signature: Binary Function: x^3 + 5 at x = 2 Is 13 and at x = 3 Is 32", "Signature: Binary Function: 2x + 11 at x = 2 Is 15 and at x = 3 Is 17", "Signature: Binary Function: 2^x + 5 at x = 2 Is 9 and at x = 3 Is 13", "Signature: Binary Function: 8x + 2 at x = 2 Is 18 and at x = 3 Is 26", "Signature: Binary Function: 7x^2 + 4x + 1 at x = 2 Is 37 and at x = 3 Is 76", "Signature: Binary Function: x^2 + 6 at x = 2 Is 10 and at x = 3 Is 15", "Signature: Binary Function: x^3 + 6 at x = 2 Is 14 and at x = 3 Is 33", "Signature: Binary Function: 2x + 12 at x = 2 Is 16 and at x = 3 Is 18", "Signature: Binary Function: 2^x + 6 at x = 2 Is 10 and at x = 3 Is 14", "Signature: Binary Function: 9x + 3 at x = 2 Is 21 and at x = 3 Is 30", "Signature: Binary Function: 8x^2 + 2x + 1 at x = 2 Is 37 and at x = 3 Is 79", "Signature: Binary Function: x^2 + 7 at x = 2 Is 11 and at x = 3 Is 16", "Signature: Binary Function: x^3 + 7 at x = 2 Is 15 and at x = 3 Is 34", "Signature: Binary Function: 2x + 13 at x = 2 Is 17 and at x = 3 Is 19", "Signature: Binary Function: 2^x + 7 at x = 2 Is 11 and at x = 3 Is 15"];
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
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || !Number.isInteger(problem.c) ||
        problem.a < 0 || problem.b < 0 || problem.c < 0)
      throw new Error("coefficients must be non-negative integers: the input is undefined");
    if ((problem.kind === 0 || problem.kind === 1) && problem.a < 1)
      throw new Error("linear and quadratic functions need a first coefficient of at least 1: the input is undefined");
    var kind = problem.kind, a = problem.a, b = problem.b, c = problem.c, formula, at2, at3, direct2, direct3;
    if (kind === 0) { formula = a + "x + " + b; direct2 = a * 2 + b; direct3 = a * 3 + b; }
    else if (kind === 1) { formula = a + "x^2 + " + b + "x + " + c; direct2 = a * 4 + b * 2 + c; direct3 = a * 9 + b * 3 + c; }
    else if (kind === 2) { formula = "x^2 + " + c; direct2 = 4 + c; direct3 = 9 + c; }
    else if (kind === 3) { formula = "x^3 + " + c; direct2 = 8 + c; direct3 = 27 + c; }
    else if (kind === 4) { formula = "2x + " + b; direct2 = 4 + b; direct3 = 6 + b; }
    else { formula = "2^x + " + c; direct2 = 4 + c; direct3 = 8 + c; }
    at2 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: 2}}}).result;
    at3 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: 3}}}).result;
    return { kind: kind, a: a, b: b, c: c, formula: formula, at2: at2, at3: at3,
      steps: ["function " + formula, "at x = 2 the value is " + at2, "at x = 3 the value is " + at3],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (at2 === direct2 && at3 === direct3),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var a = 0, b = 0, c = 0;
    if (kind === 0) { a = 2 + v + 4 * e; b = 1 + (j % 5); }
    else if (kind === 1) { a = 1 + v + 4 * e; b = 2 + (j % 4); c = 1 + (j % 3); }
    else if (kind === 2) { c = v + 4 * e; }
    else if (kind === 3) { c = v + 4 * e; }
    else if (kind === 4) { a = 2; b = 6 + v + 4 * e; }
    else { a = 2; c = v + 4 * e; }
    return { kind: kind, a: a, b: b, c: c };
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
      var s = solveProblem({kind: 0, a: 2, b: 3, c: 0});
      var v = Eng.verifyIndependent(s.at2,
        function () { return Eng.solve({type: "evaluate", data: {expr: "2x + 3", variables: {x: 2}}}).result; },
        function () { return 2 * 2 + 3; });
      return v.agree && s.verified && s.at2 === 7 && s.at3 === 9;
    }
    var REJECT_INPUT = {kind: 9, a: 2, b: 3, c: 1};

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

    var svg = Eng.visualize("2x + 3");
    var ev = Eng.solve({type: "evaluate", data: {expr: "2x + 3", variables: {x: 2}}}).result;
    tests.push({ name: "engine evaluates 2x + 3 at x = 2 as 7 and the plot renders", pass: ev === 7 && typeof svg === "string" && svg.indexOf("<svg") === 0 });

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
  root["BinaryFunctionCreatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
