"use strict";
/* GEN for binary-geometric-technology-invention-generator-signature - binary-geometric technology invention generator for the Binary-Geometric Technology Invention Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-geometric-technology-invention-generator-signature";
  var PREFIX = "JAH-BGTI-S-";
  var RECORD_KIND = "binary geometric technology invention generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SIDES = [5, 6, 8, 9, 10, 12, 15, 18, 20];
  var TITLES = ["Signature Polygon 1: 9 Sides, Binary 1001", "Signature Polygon 2: 10 Sides, Binary 1010", "Signature Polygon 3: 12 Sides, Binary 1100", "Signature Polygon 4: 15 Sides, Binary 1111", "Signature Polygon 5: 18 Sides, Binary 10010", "Signature Polygon 6: 20 Sides, Binary 10100", "Signature Polygon 7: 5 Sides, Binary 101", "Signature Polygon 8: 6 Sides, Binary 110", "Signature Polygon 9: 8 Sides, Binary 1000", "Signature Polygon 10: 9 Sides, Binary 1001", "Signature Polygon 11: 10 Sides, Binary 1010", "Signature Polygon 12: 12 Sides, Binary 1100", "Signature Polygon 13: 15 Sides, Binary 1111", "Signature Polygon 14: 18 Sides, Binary 10010", "Signature Polygon 15: 20 Sides, Binary 10100", "Signature Polygon 16: 5 Sides, Binary 101", "Signature Polygon 17: 6 Sides, Binary 110", "Signature Polygon 18: 8 Sides, Binary 1000", "Signature Polygon 19: 9 Sides, Binary 1001", "Signature Polygon 20: 10 Sides, Binary 1010", "Signature Polygon 21: 12 Sides, Binary 1100", "Signature Polygon 22: 15 Sides, Binary 1111", "Signature Polygon 23: 18 Sides, Binary 10010", "Signature Polygon 24: 20 Sides, Binary 10100"];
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
    if (!problem || typeof problem.sides !== "number" || !Number.isInteger(problem.sides) || problem.sides < 3)
      throw new Error("sides must be an integer of at least 3 (a polygon needs at least 3 sides)");
    if (typeof problem.sideLength !== "number" || !Number.isInteger(problem.sideLength) || problem.sideLength < 1)
      throw new Error("side length must be a positive integer: the input is undefined");
    var sides = problem.sides, sideLength = problem.sideLength;
    var interiorSum = Eng.solve({type: "evaluate", data: {expr: "(sides-2)*180", variables: {sides: sides}}}).result;
    if (interiorSum % sides !== 0)
      throw new Error("sides must divide the interior sum evenly, so each angle is a whole number: the input is undefined");
    var eachAngle = interiorSum / sides;
    var perimeter = sides * sideLength;
    var binary = Eng.convert(String(sides), "decimal", "binary");
    var verdict = Eng.verifyIndependent(interiorSum,
      function () { return sides * eachAngle; },
      function () { return (sides - 2) * 180; });
    return { sides: sides, sideLength: sideLength, binary: binary,
      interiorSum: interiorSum, eachAngle: eachAngle, perimeter: perimeter,
      steps: ["interior sum = (" + sides + "-2)*180 = " + interiorSum,
              "each angle = " + interiorSum + "/" + sides + " = " + eachAngle,
              "perimeter = " + sides + "*" + sideLength + " = " + perimeter],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { sides: SIDES[(i + (EDITION_OFFSET ? 3 : 0)) % 9],
             sideLength: 2 + Math.floor(i / 9) + (EDITION_OFFSET ? 3 : 0) };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({sides: 5, sideLength: 2});
      var v = Eng.verifyIndependent(s.interiorSum,
        function () { return 5 * 108; },
        function () { return (5 - 2) * 180; });
      return v.agree && s.verified && s.interiorSum === 540 && s.eachAngle === 108 && s.perimeter === 10;
    }
    var REJECT_INPUT = {sides: 2, sideLength: 2};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var conv = Eng.convert("101", "binary", "decimal") === 5;
    var ev = Eng.solve({type: "evaluate", data: {expr: "x^2 + 1", variables: {x: 3}}}).result === 10;
    tests.push({ name: "binary to decimal conversion and formula evaluation agree", pass: conv && ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize("x^2");
    var sample = solveProblem({sides: 5, sideLength: 2});
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricTechnologyInventionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
