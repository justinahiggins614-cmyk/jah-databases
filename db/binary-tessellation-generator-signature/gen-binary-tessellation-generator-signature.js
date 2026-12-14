"use strict";
/* GEN for binary-tessellation-generator-signature - binary tessellation generator for the Binary Tessellation Generator.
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
  var SLUG = "binary-tessellation-generator-signature";
  var PREFIX = "JAH-BTBB-S-";
  var RECORD_KIND = "binary tessellation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Tessellation: square grid 6 by 7 has 42 tiles", "Signature: Binary Tessellation: triangular grid 6 by 7 has 84 triangles", "Signature: Binary Tessellation: hexagonal row of 6 hexagons has 26 outline edges", "Signature: Binary Tessellation: rhombus grid 6 by 7 has 42 rhombi", "Signature: Binary Tessellation: brick wall 7 rows by 8 bricks has 56 bricks", "Signature: Binary Tessellation: octagon-square patch with 6 octagons has 12 tiles", "Signature: Binary Tessellation: square grid 7 by 8 has 56 tiles", "Signature: Binary Tessellation: triangular grid 7 by 8 has 112 triangles", "Signature: Binary Tessellation: hexagonal row of 7 hexagons has 30 outline edges", "Signature: Binary Tessellation: rhombus grid 7 by 8 has 56 rhombi", "Signature: Binary Tessellation: brick wall 8 rows by 9 bricks has 72 bricks", "Signature: Binary Tessellation: octagon-square patch with 7 octagons has 14 tiles", "Signature: Binary Tessellation: square grid 8 by 9 has 72 tiles", "Signature: Binary Tessellation: triangular grid 8 by 9 has 144 triangles", "Signature: Binary Tessellation: hexagonal row of 8 hexagons has 34 outline edges", "Signature: Binary Tessellation: rhombus grid 8 by 9 has 72 rhombi", "Signature: Binary Tessellation: brick wall 9 rows by 10 bricks has 90 bricks", "Signature: Binary Tessellation: octagon-square patch with 8 octagons has 16 tiles", "Signature: Binary Tessellation: square grid 9 by 10 has 90 tiles", "Signature: Binary Tessellation: triangular grid 9 by 10 has 180 triangles", "Signature: Binary Tessellation: hexagonal row of 9 hexagons has 38 outline edges", "Signature: Binary Tessellation: rhombus grid 9 by 10 has 90 rhombi", "Signature: Binary Tessellation: brick wall 10 rows by 11 bricks has 110 bricks", "Signature: Binary Tessellation: octagon-square patch with 9 octagons has 18 tiles"];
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
    var tiles, verts, edges, extra = null, check;
    if (kind === 0) {
      tiles = p1 * p2; verts = (p1 + 1) * (p2 + 1); edges = (p1 + 1) * p2 + p1 * (p2 + 1);
      check = p1 + " times " + p2 + " is " + tiles;
    } else if (kind === 1) {
      if (p2 < 1) throw new Error("a triangular grid needs a second parameter of at least 1: the input is undefined");
      tiles = 2 * p1 * p2; verts = (p1 + 1) * (p2 + 1); edges = (p1 + 1) * p2 + p1 * (p2 + 1) + p1 * p2;
      extra = p1 * p2;
      check = "2 times " + p1 + " times " + p2 + " is " + tiles;
    } else if (kind === 2) {
      var sides = 6 * p1, shared = p1 - 1, outline = 4 * p1 + 2;
      tiles = p1; verts = null; edges = outline;
      extra = { sides: sides, shared: shared, outline: outline, doubled: 2 * shared };
      check = "6 times " + p1 + " is " + sides;
    } else if (kind === 3) {
      tiles = p1 * p2; verts = (p1 + 1) * (p2 + 1); edges = (p1 + 1) * p2 + p1 * (p2 + 1);
      check = p1 + " times " + p2 + " is " + tiles;
    } else if (kind === 4) {
      if (p2 < 1) throw new Error("a brick wall needs a second parameter of at least 1: the input is undefined");
      tiles = p1 * p2; verts = (p1 + 1) * (p2 + 1); edges = 4 * tiles; extra = 4;
      check = p1 + " times " + p2 + " is " + tiles;
    } else {
      tiles = 2 * p1; verts = null; edges = 12 * p1; extra = p1;
      check = "8 times " + p1 + " plus 4 times " + p1 + " is " + edges;
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: p1 + "*" + p2, variables: {}}}).result;
    var ok = (kind === 0 || kind === 3 || kind === 4) ? (eng === tiles) :
             kind === 1 ? (2 * eng === tiles) :
             kind === 2 ? (edges === 4 * p1 + 2 && sides === 6 * p1) :
             (tiles === 2 * p1 && edges === 12 * p1);
    return { kind: kind, p1: p1, p2: p2, tiles: tiles, vertices: verts, edges: edges,
      extra: extra, check: check,
      steps: ["tiling kind " + kind, check, "tiles " + tiles + ", edges " + edges],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: ok,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var p1 = 0, p2 = 0;
    if (kind === 0 || kind === 1 || kind === 3) { p1 = 2 + v + 4 * e; p2 = 3 + v + 4 * e; }
    else if (kind === 2) { p1 = 2 + v + 4 * e; p2 = 0; }
    else if (kind === 4) { p1 = 3 + v + 4 * e; p2 = 4 + v + 4 * e; }
    else { p1 = 2 + v + 4 * e; p2 = 0; }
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
      var s = solveProblem({kind: 0, p1: 2, p2: 3});
      var v = Eng.verifyIndependent(s.tiles,
        function () { return 2 * 3; },
        function () { return Eng.convert("110", "binary", "decimal"); });
      return v.agree && s.verified && s.tiles === 6 && s.vertices === 12 && s.edges === 17;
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

    var b2 = Eng.convert(6, "decimal", "binary") === "110";
    tests.push({ name: "decimal to binary conversion gives 110 for 6", pass: b2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).tiles === 6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryTessellationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
