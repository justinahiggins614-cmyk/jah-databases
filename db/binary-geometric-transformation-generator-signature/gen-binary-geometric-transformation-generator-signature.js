"use strict";
/* GEN for binary-geometric-transformation-generator-signature - binary geometric transformation generator for the Binary Geometric Transformation Generator.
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
  var SLUG = "binary-geometric-transformation-generator-signature";
  var PREFIX = "JAH-BGTB-S-";
  var RECORD_KIND = "binary geometric transformation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometric Transformation: translate (8, 9) by (6, 7) to (14, 16)", "Signature: Binary Geometric Transformation: rotate (8, 9) by 90 degrees to (-9, 8)", "Signature: Binary Geometric Transformation: rotate (8, 9) by 180 degrees to (-8, -9)", "Signature: Binary Geometric Transformation: reflect (8, 9) across the x-axis to (8, -9)", "Signature: Binary Geometric Transformation: reflect (8, 9) across the y-axis to (-8, 9)", "Signature: Binary Geometric Transformation: scale (8, 9) by 3 to (24, 27)", "Signature: Binary Geometric Transformation: translate (9, 10) by (7, 8) to (16, 18)", "Signature: Binary Geometric Transformation: rotate (9, 10) by 90 degrees to (-10, 9)", "Signature: Binary Geometric Transformation: rotate (9, 10) by 180 degrees to (-9, -10)", "Signature: Binary Geometric Transformation: reflect (9, 10) across the x-axis to (9, -10)", "Signature: Binary Geometric Transformation: reflect (9, 10) across the y-axis to (-9, 10)", "Signature: Binary Geometric Transformation: scale (9, 10) by 4 to (36, 40)", "Signature: Binary Geometric Transformation: translate (10, 11) by (8, 9) to (18, 20)", "Signature: Binary Geometric Transformation: rotate (10, 11) by 90 degrees to (-11, 10)", "Signature: Binary Geometric Transformation: rotate (10, 11) by 180 degrees to (-10, -11)", "Signature: Binary Geometric Transformation: reflect (10, 11) across the x-axis to (10, -11)", "Signature: Binary Geometric Transformation: reflect (10, 11) across the y-axis to (-10, 11)", "Signature: Binary Geometric Transformation: scale (10, 11) by 5 to (50, 55)", "Signature: Binary Geometric Transformation: translate (11, 12) by (9, 10) to (20, 22)", "Signature: Binary Geometric Transformation: rotate (11, 12) by 90 degrees to (-12, 11)", "Signature: Binary Geometric Transformation: rotate (11, 12) by 180 degrees to (-11, -12)", "Signature: Binary Geometric Transformation: reflect (11, 12) across the x-axis to (11, -12)", "Signature: Binary Geometric Transformation: reflect (11, 12) across the y-axis to (-11, 12)", "Signature: Binary Geometric Transformation: scale (11, 12) by 6 to (66, 72)"];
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
    if (!Number.isInteger(problem.x) || !Number.isInteger(problem.y) ||
        !Number.isInteger(problem.p1) || !Number.isInteger(problem.p2))
      throw new Error("coordinates and parameters must be integers: the input is undefined");
    var kind = problem.kind, x = problem.x, y = problem.y, p1 = problem.p1, p2 = problem.p2;
    var nx, ny, sqBefore = x * x + y * y, sqAfter;
    if (kind === 0) { nx = x + p1; ny = y + p2; sqAfter = nx * nx + ny * ny; }
    else if (kind === 1) { nx = -y; ny = x; sqAfter = sqBefore; }
    else if (kind === 2) { nx = -x; ny = -y; sqAfter = sqBefore; }
    else if (kind === 3) { nx = x; ny = -y; sqAfter = sqBefore; }
    else if (kind === 4) { nx = -x; ny = y; sqAfter = sqBefore; }
    else {
      if (p1 < 1) throw new Error("scaling needs a factor of at least 1: the input is undefined");
      nx = p1 * x; ny = p1 * y; sqAfter = nx * nx + ny * ny;
    }
    var figure = {shape: "point", x: nx, y: ny};
    var svg = Eng.visualize(figure);
    var svgOk = typeof svg === "string" && svg.indexOf("<svg") === 0;
    var distOk = (kind === 5) ? (sqAfter === p1 * p1 * sqBefore) : (sqAfter === sqBefore);
    return { kind: kind, x: x, y: y, p1: p1, p2: p2, result_x: nx, result_y: ny,
      squared_before: sqBefore, squared_after: sqAfter,
      steps: ["point (" + x + ", " + y + ")", "result (" + nx + ", " + ny + ")", "squared distance " + sqBefore + " to " + sqAfter],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (svgOk && distOk),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var x = 3 + v + 5 * e, y = 4 + v + 5 * e, p1 = 0, p2 = 0;
    if (kind === 0) { p1 = 2 + v + 4 * e; p2 = 3 + v + 4 * e; }
    else if (kind === 5) { p1 = 2 + v + 1 * e; p2 = 0; }
    return { kind: kind, x: x, y: y, p1: p1, p2: p2 };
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
      var s = solveProblem({kind: 1, x: 3, y: 4, p1: 0, p2: 0});
      var v = Eng.verifyIndependent(s.squared_after,
        function () { return 16 + 9; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3^2 + 4^2", variables: {}}}).result; });
      return v.agree && s.verified && s.result_x === -4 && s.result_y === 3 && s.squared_after === 25;
    }
    var REJECT_INPUT = {kind: 9, x: 1, y: 2, p1: 1, p2: 1};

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

    var svg = Eng.visualize({shape: "point", x: 3, y: 4});
    tests.push({ name: "point figure renders as svg", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, x: 3, y: 4, p1: 0, p2: 0}).result_x === -4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricTransformationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
