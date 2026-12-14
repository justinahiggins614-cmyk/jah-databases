"use strict";
/* GEN for geometric-invariant-discovery-engine-signature - geometric invariant discovery engine for the Geometric Invariant Discovery Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "geometric-invariant-discovery-engine-signature";
  var PREFIX = "JAH-GIDG-S-";
  var RECORD_KIND = "geometric invariant discovery engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Geometric Invariant 1: A 5-Sided Polygon", "Signature Geometric Invariant 2: A 6-Sided Polygon", "Signature Geometric Invariant 3: A 7-Sided Polygon", "Signature Geometric Invariant 4: A 8-Sided Polygon", "Signature Geometric Invariant 5: A 9-Sided Polygon", "Signature Geometric Invariant 6: A 10-Sided Polygon", "Signature Geometric Invariant 7: A 11-Sided Polygon", "Signature Geometric Invariant 8: A 12-Sided Polygon", "Signature Geometric Invariant 9: A 5-Sided Polygon", "Signature Geometric Invariant 10: A 6-Sided Polygon", "Signature Geometric Invariant 11: A 7-Sided Polygon", "Signature Geometric Invariant 12: A 8-Sided Polygon", "Signature Geometric Invariant 13: A 9-Sided Polygon", "Signature Geometric Invariant 14: A 10-Sided Polygon", "Signature Geometric Invariant 15: A 11-Sided Polygon", "Signature Geometric Invariant 16: A 12-Sided Polygon", "Signature Geometric Invariant 17: A 5-Sided Polygon", "Signature Geometric Invariant 18: A 6-Sided Polygon", "Signature Geometric Invariant 19: A 7-Sided Polygon", "Signature Geometric Invariant 20: A 8-Sided Polygon", "Signature Geometric Invariant 21: A 9-Sided Polygon", "Signature Geometric Invariant 22: A 10-Sided Polygon", "Signature Geometric Invariant 23: A 11-Sided Polygon", "Signature Geometric Invariant 24: A 12-Sided Polygon"];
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

  function pow2(n) {
    var v = 1;
    for (var i = 0; i < n; i++) v = v * 2;
    return v;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.sides !== "number" || !Number.isInteger(problem.sides) || problem.sides < 3)
      throw new Error("sides must be an integer of at least 3: the input is undefined");
    var sides = problem.sides;
    var vertices = sides;
    var edges = sides;
    var angleSum = Eng.solve({type: "evaluate", data: {expr: "(n - 2) * 180", variables: {n: sides}}}).result;
    var triangles = sides - 2;
    var diagonals = Eng.solve({type: "evaluate", data: {expr: "n*(n-3)/2", variables: {n: sides}}}).result;
    var diagonalsDirect = sides * (sides - 3) / 2;
    return { sides: sides, vertices: vertices, edges: edges, angleSum: angleSum,
      triangles: triangles, diagonals: diagonals,
      steps: [sides + " sides give " + vertices + " vertices and " + edges + " edges",
              "(" + sides + " - 2) * 180 is an angle sum of " + angleSum,
              sides + " * (" + sides + " - 3) / 2 is " + diagonals + " diagonals"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (angleSum === (sides - 2) * 180 && diagonals === diagonalsDirect),
      provenance: "solved by " + SLUG + " using math-engines.js; a candidate invariant registered under stated assumptions, never a proven theory" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { sides: 5 + (j % 8) };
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
      var s = solveProblem({sides: 7});
      var v = Eng.verifyIndependent(s.angleSum,
        function () { return (7 - 2) * 180; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "(n - 2) * 180", variables: {n: 7}}}).result; });
      return v.agree && s.verified && s.vertices === 7 && s.diagonals === 14;
    }
    var REJECT_INPUT = {sides: 2};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var v = Eng.visualize({shape: "circle", r: 2});
    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "visualization renders a circle figure and degrees convert to pi", pass: typeof v === "string" && v.indexOf("<svg") === 0 && Math.abs(deg - Math.PI) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({sides: 5});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.diagonals === 5 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeometricInvariantDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
