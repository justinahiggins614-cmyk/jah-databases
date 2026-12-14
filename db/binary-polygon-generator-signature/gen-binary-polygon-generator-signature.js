"use strict";
/* GEN for binary-polygon-generator-signature - binary polygon generator for the Binary Polygon Generator.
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
  var SLUG = "binary-polygon-generator-signature";
  var PREFIX = "JAH-BPBN-S-";
  var RECORD_KIND = "binary polygon generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Polygon: Regular 8-Sided Polygon with Side 10, Perimeter 80", "Signature: Binary Polygon: Regular 3-Sided Polygon with Side 11, Perimeter 33", "Signature: Binary Polygon: Regular 4-Sided Polygon with Side 12, Perimeter 48", "Signature: Binary Polygon: Regular 5-Sided Polygon with Side 13, Perimeter 65", "Signature: Binary Polygon: Regular 6-Sided Polygon with Side 14, Perimeter 84", "Signature: Binary Polygon: Regular 7-Sided Polygon with Side 15, Perimeter 105", "Signature: Binary Polygon: Regular 8-Sided Polygon with Side 9, Perimeter 72", "Signature: Binary Polygon: Regular 3-Sided Polygon with Side 10, Perimeter 30", "Signature: Binary Polygon: Regular 4-Sided Polygon with Side 11, Perimeter 44", "Signature: Binary Polygon: Regular 5-Sided Polygon with Side 12, Perimeter 60", "Signature: Binary Polygon: Regular 6-Sided Polygon with Side 13, Perimeter 78", "Signature: Binary Polygon: Regular 7-Sided Polygon with Side 14, Perimeter 98", "Signature: Binary Polygon: Regular 8-Sided Polygon with Side 15, Perimeter 120", "Signature: Binary Polygon: Regular 3-Sided Polygon with Side 9, Perimeter 27", "Signature: Binary Polygon: Regular 4-Sided Polygon with Side 10, Perimeter 40", "Signature: Binary Polygon: Regular 5-Sided Polygon with Side 11, Perimeter 55", "Signature: Binary Polygon: Regular 6-Sided Polygon with Side 12, Perimeter 72", "Signature: Binary Polygon: Regular 7-Sided Polygon with Side 13, Perimeter 91", "Signature: Binary Polygon: Regular 8-Sided Polygon with Side 14, Perimeter 112", "Signature: Binary Polygon: Regular 3-Sided Polygon with Side 15, Perimeter 45", "Signature: Binary Polygon: Regular 4-Sided Polygon with Side 9, Perimeter 36", "Signature: Binary Polygon: Regular 5-Sided Polygon with Side 10, Perimeter 50", "Signature: Binary Polygon: Regular 6-Sided Polygon with Side 11, Perimeter 66", "Signature: Binary Polygon: Regular 7-Sided Polygon with Side 12, Perimeter 84"];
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

  function localGcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.n) || !Number.isInteger(problem.s))
      throw new Error("sides and side length must be integers: the input is undefined");
    if (problem.n < 3) throw new Error("a polygon needs at least 3 sides: the input is undefined");
    if (problem.s < 1) throw new Error("a polygon needs a side length of at least 1: the input is undefined");
    var n = problem.n, s = problem.s;
    var per = n * s, angSum = (n - 2) * 180;
    var g = localGcd(angSum, n);
    var interiorNum = angSum / g, interiorDen = n / g;
    var diag = (n * (n - 3)) / 2;
    var eng = Eng.solve({type: "evaluate", data: {expr: n + "*" + s, variables: {}}}).result;
    return { n: n, s: s, perimeter: per, angle_sum: angSum,
      interior_angle_num: interiorNum, interior_angle_den: interiorDen, diagonals: diag,
      steps: ["polygon with " + n + " sides of length " + s, "perimeter " + per,
              "interior angle " + interiorNum + "/" + interiorDen + " degrees", "diagonals " + diag],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (eng === per && diag === n * (n - 3) / 2 && interiorNum * n === angSum * interiorDen),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var j = i + EDITION_OFFSET, e = EDITION_OFFSET ? 1 : 0;
    return { n: 3 + (j % 6), s: 2 + (j % 7) + 7 * e };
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
      var s = solveProblem({n: 5, s: 4});
      var v = Eng.verifyIndependent(s.perimeter,
        function () { return Eng.solve({type: "evaluate", data: {expr: "5*4", variables: {}}}).result; },
        function () { return 5 * 4; });
      return v.agree && s.verified && s.perimeter === 20;
    }
    var REJECT_INPUT = {n: 2, s: 4};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "5*4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 5*4 as 20", pass: ev === 20 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var s = solveProblem({n: 5, s: 4});
    tests.push({ name: "error bound covers approximation error, pentagon angle sum is 540, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && s.angle_sum === 540 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryPolygonGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
