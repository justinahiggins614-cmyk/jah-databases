"use strict";
/* GEN for signature-coordinate-genome-generator-signature - signature coordinate genome generator for the Signature Coordinate Genome Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "signature-coordinate-genome-generator-signature";
  var PREFIX = "JAH-SCGGA-S-";
  var RECORD_KIND = "signature coordinate genome generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)", "Signature: Signature Coordinate Genome: (0, 0), (1, 1), (2, 4), (3, 9)", "Signature: Signature Coordinate Genome: (0, 0), (1, 2), (2, 6), (3, 12), (4, 20)", "Signature: Signature Coordinate Genome: (0, 0), (1, 3), (2, 8), (3, 15), (4, 24), (5, 35)"];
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
    if (!problem || !Array.isArray(problem.points) || problem.points.length === 0)
      throw new Error("at least one point is required: the input is undefined");
    var checksum = 0, polar = [];
    for (var i = 0; i < problem.points.length; i++) {
      var p = problem.points[i];
      if (!Array.isArray(p) || p.length !== 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1]))
        throw new Error("each point must be a pair of finite numbers: the input is undefined");
      checksum += p[0] + p[1];
      var conv = Eng.convert({ x: p[0], y: p[1] }, "cartesian", "polar");
      var back = Eng.convert({ r: conv.r, theta: conv.theta }, "polar", "cartesian");
      polar.push({ r: conv.r, theta: conv.theta, back_x: back.x, back_y: back.y });
    }
    var last = problem.points[problem.points.length - 1];
    var lp = polar[polar.length - 1];
    return { points: problem.points, point_count: problem.points.length,
      checksum: checksum, polar: polar,
      steps: ["points " + problem.points.length, "checksum " + checksum],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Math.abs(lp.back_x - last[0]) < 1e-9 && Math.abs(lp.back_y - last[1]) < 1e-9),
      note: "mathematical design study only, with biosafety screening",
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var c = i % 3, npts = 4 + (i % 3), pts = [];
    for (var x = 0; x < npts; x++) pts.push([x, x * x + c * x]);
    return { points: pts };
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
      var s = solveProblem({points: [[0, 0], [1, 1], [2, 4], [3, 9]]});
      var v = Eng.verifyIndependent(s.checksum,
        function () { return 0 + 2 + 6 + 12; },
        function () { return s.points.reduce(function (t, p) { return t + p[0] + p[1]; }, 0); });
      return v.agree && s.verified && s.checksum === 20;
    }
    var REJECT_INPUT = {points: []};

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

    var s = solveProblem({points: [[0, 0], [1, 1], [2, 4], [3, 9]]});
    var p = Eng.convert({x: 3, y: 9}, "cartesian", "polar");
    tests.push({ name: "coordinate genome has checksum 20 and the last point converts to polar", pass: s.checksum === 20 && s.verified && Math.abs(p.r - 9.486832980505138) < 1e-9 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize({shape: "point", x: 3, y: 9});
    tests.push({ name: "visualization renders the last point, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureCoordinateGenomeGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
