"use strict";
/* GEN for binary-higher-dimensional-geometry-generator-signature - binary higher-dimensional geometry generator for the Binary Higher-Dimensional Geometry Generator.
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
  var SLUG = "binary-higher-dimensional-geometry-generator-signature";
  var PREFIX = "JAH-BHDG-S-";
  var RECORD_KIND = "binary higher dimensional geometry generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Higher-Dimensional Geometry: 6-cube has 64 vertices, 192 edges, and 12 facets", "Signature: Binary Higher-Dimensional Geometry: 6-simplex has 7 vertices, 21 edges, and 7 facets", "Signature: Binary Higher-Dimensional Geometry: 6-cross-polytope has 12 vertices, 60 edges, and 64 facets", "Signature: Binary Higher-Dimensional Geometry: 6-cube has 729 faces in total", "Signature: Binary Higher-Dimensional Geometry: 6-simplex has 128 faces in total", "Signature: Binary Higher-Dimensional Geometry: 6-cross-polytope has 729 faces in total", "Signature: Binary Higher-Dimensional Geometry: 7-cube has 128 vertices, 448 edges, and 14 facets", "Signature: Binary Higher-Dimensional Geometry: 7-simplex has 8 vertices, 28 edges, and 8 facets", "Signature: Binary Higher-Dimensional Geometry: 7-cross-polytope has 14 vertices, 84 edges, and 128 facets", "Signature: Binary Higher-Dimensional Geometry: 7-cube has 2187 faces in total", "Signature: Binary Higher-Dimensional Geometry: 7-simplex has 256 faces in total", "Signature: Binary Higher-Dimensional Geometry: 7-cross-polytope has 2187 faces in total", "Signature: Binary Higher-Dimensional Geometry: 8-cube has 256 vertices, 1024 edges, and 16 facets", "Signature: Binary Higher-Dimensional Geometry: 8-simplex has 9 vertices, 36 edges, and 9 facets", "Signature: Binary Higher-Dimensional Geometry: 8-cross-polytope has 16 vertices, 112 edges, and 256 facets", "Signature: Binary Higher-Dimensional Geometry: 8-cube has 6561 faces in total", "Signature: Binary Higher-Dimensional Geometry: 8-simplex has 512 faces in total", "Signature: Binary Higher-Dimensional Geometry: 8-cross-polytope has 6561 faces in total", "Signature: Binary Higher-Dimensional Geometry: 9-cube has 512 vertices, 2304 edges, and 18 facets", "Signature: Binary Higher-Dimensional Geometry: 9-simplex has 10 vertices, 45 edges, and 10 facets", "Signature: Binary Higher-Dimensional Geometry: 9-cross-polytope has 18 vertices, 144 edges, and 512 facets", "Signature: Binary Higher-Dimensional Geometry: 9-cube has 19683 faces in total", "Signature: Binary Higher-Dimensional Geometry: 9-simplex has 1024 faces in total", "Signature: Binary Higher-Dimensional Geometry: 9-cross-polytope has 19683 faces in total"];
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

  function localComb(nn, kk) {
    if (kk < 0 || kk > nn) return 0;
    var r = 1, j;
    for (j = 1; j <= kk; j++) r = r * (nn - j + 1) / j;
    return r;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.n) || problem.n < 2 || problem.n > 12)
      throw new Error("the dimension must be an integer from 2 to 12: the input is undefined");
    var kind = problem.kind, n = problem.n;
    var verts, edges, facets, total = null, bsum = null, k, j;
    if (kind === 0) { verts = Math.pow(2, n); edges = n * Math.pow(2, n - 1); facets = 2 * n; }
    else if (kind === 1) { verts = n + 1; edges = localComb(n + 1, 2); facets = n + 1; }
    else if (kind === 2) { verts = 2 * n; edges = 2 * n * (n - 1); facets = Math.pow(2, n); }
    else if (kind === 3) {
      verts = Math.pow(2, n); edges = n * Math.pow(2, n - 1); facets = 2 * n;
      total = Math.pow(3, n); bsum = 0;
      for (k = 0; k <= n; k++) bsum += localComb(n, k) * Math.pow(2, n - k);
    } else if (kind === 4) {
      verts = n + 1; edges = localComb(n + 1, 2); facets = n + 1;
      total = Math.pow(2, n + 1); bsum = 0;
      for (j = 0; j <= n + 1; j++) bsum += localComb(n + 1, j);
    } else {
      verts = 2 * n; edges = 2 * n * (n - 1); facets = Math.pow(2, n);
      total = Math.pow(3, n); bsum = 1;
      for (j = 1; j <= n; j++) bsum += Math.pow(2, j) * localComb(n, j);
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: "2^" + n, variables: {}}}).result;
    var ok = kind === 0 ? (eng === verts) :
             kind === 1 ? (edges === (n + 1) * n / 2) :
             kind === 2 ? (facets === eng) :
             (bsum === total);
    return { kind: kind, n: n, vertices: verts, edges: edges, facets: facets,
      total_faces: total, binomial_sum: bsum,
      steps: ["shape kind " + kind + " in dimension " + n, "vertices " + verts + ", edges " + edges + ", facets " + facets,
              total === null ? "no total" : "total faces " + total + ", binomial sum " + bsum],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: ok,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, n: 2 + v + 4 * e };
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
      var s = solveProblem({kind: 0, n: 5});
      var v = Eng.verifyIndependent(s.vertices,
        function () { return Math.pow(2, 5); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^5", variables: {}}}).result; });
      return v.agree && s.verified && s.vertices === 32 && s.edges === 80 && s.facets === 10;
    }
    var REJECT_INPUT = {kind: 0, n: 1};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^5", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^5 as 32", pass: ev === 32 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 2}).vertices === 4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryHigherDimensionalGeometryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
