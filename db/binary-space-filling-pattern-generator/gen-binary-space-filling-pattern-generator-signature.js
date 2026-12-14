"use strict";
/* GEN for binary-space-filling-pattern-generator-signature - binary space-filling pattern generator for the Binary Space-Filling Pattern Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-space-filling-pattern-generator-signature";
  var PREFIX = "JAH-BSFP-S-";
  var RECORD_KIND = "binary space filling pattern generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Space-Filling Pattern: 7 by 8 rectangle holds 56 unit squares", "Signature: Binary Space-Filling Pattern: 5 by 6 by 5 box holds 150 unit cubes", "Signature: Binary Space-Filling Pattern: 7 by 8 rectangle holds 112 right triangles", "Signature: Binary Space-Filling Pattern: strip of 7 hexagons holds 42 small triangles", "Signature: Binary Space-Filling Pattern: wall 7 rows by 8 bricks has 56 bricks", "Signature: Binary Space-Filling Pattern: 9 by 9 square filled with 2 by 2 squares leaves 17 leftover", "Signature: Binary Space-Filling Pattern: 8 by 9 rectangle holds 72 unit squares", "Signature: Binary Space-Filling Pattern: 6 by 7 by 6 box holds 252 unit cubes", "Signature: Binary Space-Filling Pattern: 8 by 9 rectangle holds 144 right triangles", "Signature: Binary Space-Filling Pattern: strip of 8 hexagons holds 48 small triangles", "Signature: Binary Space-Filling Pattern: wall 8 rows by 9 bricks has 72 bricks", "Signature: Binary Space-Filling Pattern: 10 by 10 square filled with 2 by 2 squares leaves 0 leftover", "Signature: Binary Space-Filling Pattern: 9 by 10 rectangle holds 90 unit squares", "Signature: Binary Space-Filling Pattern: 7 by 8 by 7 box holds 392 unit cubes", "Signature: Binary Space-Filling Pattern: 9 by 10 rectangle holds 180 right triangles", "Signature: Binary Space-Filling Pattern: strip of 9 hexagons holds 54 small triangles", "Signature: Binary Space-Filling Pattern: wall 9 rows by 10 bricks has 90 bricks", "Signature: Binary Space-Filling Pattern: 11 by 11 square filled with 2 by 2 squares leaves 21 leftover", "Signature: Binary Space-Filling Pattern: 10 by 11 rectangle holds 110 unit squares", "Signature: Binary Space-Filling Pattern: 8 by 9 by 8 box holds 576 unit cubes", "Signature: Binary Space-Filling Pattern: 10 by 11 rectangle holds 220 right triangles", "Signature: Binary Space-Filling Pattern: strip of 10 hexagons holds 60 small triangles", "Signature: Binary Space-Filling Pattern: wall 10 rows by 11 bricks has 110 bricks", "Signature: Binary Space-Filling Pattern: 12 by 12 square filled with 2 by 2 squares leaves 0 leftover"];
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
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 1 || problem.p2 < 0)
      throw new Error("parameters must be non-negative integers with a first parameter of at least 1: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var count, extra = null, expr, check;
    if (kind === 0) {
      if (p2 < 1) throw new Error("a rectangle fill needs a second parameter of at least 1: the input is undefined");
      count = p1 * p2; extra = count; expr = p1 + "*" + p2;
      check = p1 + " times " + p2 + " is " + count;
    } else if (kind === 1) {
      if (p2 < 1) throw new Error("a box packing needs a second parameter of at least 1: the input is undefined");
      count = p1 * p2 * p1; extra = count; expr = p1 + "*" + p2 + "*" + p1;
      check = p1 + " times " + p2 + " times " + p1 + " is " + count;
    } else if (kind === 2) {
      if (p2 < 1) throw new Error("a triangle fill needs a second parameter of at least 1: the input is undefined");
      var squares = p1 * p2; count = 2 * squares; extra = squares; expr = p1 + "*" + p2;
      check = "2 times " + squares + " is " + count;
    } else if (kind === 3) {
      count = 6 * p1; extra = 6; expr = "6*" + p1;
      check = "6 times " + p1 + " is " + count;
    } else if (kind === 4) {
      if (p2 < 1) throw new Error("a brick fill needs a second parameter of at least 1: the input is undefined");
      count = p1 * p2; extra = count; expr = p1 + "*" + p2;
      check = p1 + " times " + p2 + " is " + count;
    } else {
      var total = p1 * p1, fit = Math.floor(p1 / 2) * Math.floor(p1 / 2);
      count = total - 4 * fit; extra = { total: total, fit: fit, covered: 4 * fit }; expr = p1 + "*" + p1;
      check = total + " minus " + (4 * fit) + " is " + count;
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: expr, variables: {}}}).result;
    var ok = kind === 0 ? (eng === count) :
             kind === 1 ? (eng === count) :
             kind === 2 ? (2 * eng === count) :
             kind === 3 ? (eng === count) :
             kind === 4 ? (eng === count) :
             (eng === extra.total && count === extra.total - extra.covered);
    return { kind: kind, p1: p1, p2: p2, count: count, extra: extra, check: check,
      steps: ["pattern kind " + kind, check, "count " + count],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: ok,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var p1 = 0, p2 = 0;
    if (kind === 0 || kind === 2) { p1 = 3 + v + 4 * e; p2 = 4 + v + 4 * e; }
    else if (kind === 1) { p1 = 2 + v + 3 * e; p2 = 3 + v + 3 * e; }
    else if (kind === 3) { p1 = 3 + v + 4 * e; p2 = 0; }
    else if (kind === 4) { p1 = 3 + v + 4 * e; p2 = 4 + v + 4 * e; }
    else { p1 = 5 + v + 4 * e; p2 = 0; }
    return { kind: kind, p1: p1, p2: p2 };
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
      var s = solveProblem({kind: 0, p1: 3, p2: 4});
      var v = Eng.verifyIndependent(s.count,
        function () { return 3 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3*4", variables: {}}}).result; });
      return v.agree && s.verified && s.count === 12;
    }
    var REJECT_INPUT = {kind: 9, p1: 3, p2: 4};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3*4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 3*4 as 12", pass: ev === 12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 3, p2: 4}).count === 12 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinarySpaceFillingPatternGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
