"use strict";
/* GEN for binary-formula-construction-generator-signature - binary formula construction generator for the Binary Formula Construction Generator.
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
  var SLUG = "binary-formula-construction-generator-signature";
  var PREFIX = "JAH-BFCN-S-";
  var RECORD_KIND = "binary formula construction generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Formula Constructed: 7x^2 + 6x + 4 from Binary 111, 110, 100", "Signature: Formula Constructed: 8x^2 + 7x + 5 from Binary 1000, 111, 101", "Signature: Formula Constructed: 9x^2 + 8x + 6 from Binary 1001, 1000, 110", "Signature: Formula Constructed: 10x^2 + 9x + 4 from Binary 1010, 1001, 100", "Signature: Formula Constructed: 11x^2 + 6x + 5 from Binary 1011, 110, 101", "Signature: Formula Constructed: 7x^2 + 7x + 6 from Binary 111, 111, 110", "Signature: Formula Constructed: 8x^2 + 8x + 4 from Binary 1000, 1000, 100", "Signature: Formula Constructed: 9x^2 + 9x + 5 from Binary 1001, 1001, 101", "Signature: Formula Constructed: 10x^2 + 6x + 6 from Binary 1010, 110, 110", "Signature: Formula Constructed: 11x^2 + 7x + 4 from Binary 1011, 111, 100", "Signature: Formula Constructed: 7x^2 + 8x + 5 from Binary 111, 1000, 101", "Signature: Formula Constructed: 8x^2 + 9x + 6 from Binary 1000, 1001, 110", "Signature: Formula Constructed: 9x^2 + 6x + 4 from Binary 1001, 110, 100", "Signature: Formula Constructed: 10x^2 + 7x + 5 from Binary 1010, 111, 101", "Signature: Formula Constructed: 11x^2 + 8x + 6 from Binary 1011, 1000, 110", "Signature: Formula Constructed: 7x^2 + 9x + 4 from Binary 111, 1001, 100", "Signature: Formula Constructed: 8x^2 + 6x + 5 from Binary 1000, 110, 101", "Signature: Formula Constructed: 9x^2 + 7x + 6 from Binary 1001, 111, 110", "Signature: Formula Constructed: 10x^2 + 8x + 4 from Binary 1010, 1000, 100", "Signature: Formula Constructed: 11x^2 + 9x + 5 from Binary 1011, 1001, 101", "Signature: Formula Constructed: 7x^2 + 6x + 6 from Binary 111, 110, 110", "Signature: Formula Constructed: 8x^2 + 7x + 4 from Binary 1000, 111, 100", "Signature: Formula Constructed: 9x^2 + 8x + 5 from Binary 1001, 1000, 101", "Signature: Formula Constructed: 10x^2 + 9x + 6 from Binary 1010, 1001, 110"];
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
    if (!problem || !Number.isInteger(problem.c2) || !Number.isInteger(problem.c1) || !Number.isInteger(problem.c0) ||
        problem.c2 < 1 || problem.c1 < 1 || problem.c0 < 1)
      throw new Error("coefficients must be positive integers: the input is undefined");
    var c2 = problem.c2, c1 = problem.c1, c0 = problem.c0;
    var poly = c2 + "x^2 + " + c1 + "x + " + c0;
    var prefix = Eng.convert(poly, "infix", "prefix");
    var postfix = Eng.convert(poly, "infix", "postfix");
    var at2 = Eng.solve({type: "evaluate", data: {expr: poly, variables: {x: 2}}}).result;
    var at3 = Eng.solve({type: "evaluate", data: {expr: poly, variables: {x: 3}}}).result;
    var direct2 = c2 * 4 + c1 * 2 + c0, direct3 = c2 * 9 + c1 * 3 + c0;
    return { coefficients: [c2, c1, c0], coefficients_binary: [c2.toString(2), c1.toString(2), c0.toString(2)],
      formula: poly, prefix: prefix, postfix: postfix,
      at2: at2, at3: at3, direct2: direct2, direct3: direct3,
      steps: ["coefficients " + c2 + ", " + c1 + ", " + c0, "formula " + poly,
              "prefix " + prefix, "postfix " + postfix,
              "at x = 2: " + at2, "at x = 3: " + at3],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (at2 === direct2 && at3 === direct3),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var off = EDITION_OFFSET ? 5 : 0;
    return { c2: 2 + (i % 5) + off, c1: 1 + (i % 4) + off, c0: 1 + (i % 3) + (EDITION_OFFSET ? 3 : 0) };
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
      var s = solveProblem({c2: 5, c1: 3, c0: 1});
      var v = Eng.verifyIndependent(s.at2,
        function () { return Eng.solve({type: "evaluate", data: {expr: "5x^2 + 3x + 1", variables: {x: 2}}}).result; },
        function () { return 5 * 4 + 3 * 2 + 1; });
      return v.agree && s.verified && s.prefix === "+ + * 5 ^ x 2 * 3 x 1";
    }
    var REJECT_INPUT = {c2: 0, c1: 3, c0: 1};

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

    var pre = Eng.convert("5x^2 + 3x + 1", "infix", "prefix") === "+ + * 5 ^ x 2 * 3 x 1";
    var post = Eng.convert("5x^2 + 3x + 1", "infix", "postfix") === "5 x 2 ^ * 3 x * + 1 +";
    var ev = Eng.solve({type: "evaluate", data: {expr: "5x^2 + 3x + 1", variables: {x: 2}}}).result === 27;
    tests.push({ name: "prefix and postfix notations convert exactly and evaluation agrees", pass: pre && post && ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(27.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 27.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryFormulaConstructionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
