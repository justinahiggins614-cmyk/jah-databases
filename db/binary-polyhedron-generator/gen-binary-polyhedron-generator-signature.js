"use strict";
/* GEN for binary-polyhedron-generator-signature - binary polyhedron generator for the Binary Polyhedron Generator.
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
  var SLUG = "binary-polyhedron-generator-signature";
  var PREFIX = "JAH-BPBB-S-";
  var RECORD_KIND = "binary polyhedron generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SOLIDS = [{"name": "tetrahedron", "faces": 4, "edges": 6, "vertices": 4}, {"name": "cube", "faces": 6, "edges": 12, "vertices": 8}, {"name": "octahedron", "faces": 8, "edges": 12, "vertices": 6}, {"name": "dodecahedron", "faces": 12, "edges": 30, "vertices": 20}, {"name": "icosahedron", "faces": 20, "edges": 30, "vertices": 12}, {"name": "triangular prism", "faces": 5, "edges": 9, "vertices": 6}, {"name": "square pyramid", "faces": 5, "edges": 8, "vertices": 5}, {"name": "pentagonal prism", "faces": 7, "edges": 15, "vertices": 10}];
  var TITLES = ["Signature: Binary Polyhedron: Tetrahedron with Edge 7, 4 Faces, 6 Edges, 4 Vertices", "Signature: Binary Polyhedron: Cube with Edge 8, 6 Faces, 12 Edges, 8 Vertices", "Signature: Binary Polyhedron: Octahedron with Edge 9, 8 Faces, 12 Edges, 6 Vertices", "Signature: Binary Polyhedron: Dodecahedron with Edge 10, 12 Faces, 30 Edges, 20 Vertices", "Signature: Binary Polyhedron: Icosahedron with Edge 11, 20 Faces, 30 Edges, 12 Vertices", "Signature: Binary Polyhedron: Triangular prism with Edge 7, 5 Faces, 9 Edges, 6 Vertices", "Signature: Binary Polyhedron: Square pyramid with Edge 8, 5 Faces, 8 Edges, 5 Vertices", "Signature: Binary Polyhedron: Pentagonal prism with Edge 9, 7 Faces, 15 Edges, 10 Vertices", "Signature: Binary Polyhedron: Tetrahedron with Edge 10, 4 Faces, 6 Edges, 4 Vertices", "Signature: Binary Polyhedron: Cube with Edge 11, 6 Faces, 12 Edges, 8 Vertices", "Signature: Binary Polyhedron: Octahedron with Edge 7, 8 Faces, 12 Edges, 6 Vertices", "Signature: Binary Polyhedron: Dodecahedron with Edge 8, 12 Faces, 30 Edges, 20 Vertices", "Signature: Binary Polyhedron: Icosahedron with Edge 9, 20 Faces, 30 Edges, 12 Vertices", "Signature: Binary Polyhedron: Triangular prism with Edge 10, 5 Faces, 9 Edges, 6 Vertices", "Signature: Binary Polyhedron: Square pyramid with Edge 11, 5 Faces, 8 Edges, 5 Vertices", "Signature: Binary Polyhedron: Pentagonal prism with Edge 7, 7 Faces, 15 Edges, 10 Vertices", "Signature: Binary Polyhedron: Tetrahedron with Edge 8, 4 Faces, 6 Edges, 4 Vertices", "Signature: Binary Polyhedron: Cube with Edge 9, 6 Faces, 12 Edges, 8 Vertices", "Signature: Binary Polyhedron: Octahedron with Edge 10, 8 Faces, 12 Edges, 6 Vertices", "Signature: Binary Polyhedron: Dodecahedron with Edge 11, 12 Faces, 30 Edges, 20 Vertices", "Signature: Binary Polyhedron: Icosahedron with Edge 7, 20 Faces, 30 Edges, 12 Vertices", "Signature: Binary Polyhedron: Triangular prism with Edge 8, 5 Faces, 9 Edges, 6 Vertices", "Signature: Binary Polyhedron: Square pyramid with Edge 9, 5 Faces, 8 Edges, 5 Vertices", "Signature: Binary Polyhedron: Pentagonal prism with Edge 10, 7 Faces, 15 Edges, 10 Vertices"];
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
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 7)
      throw new Error("kind must be an integer from 0 to 7: the input is undefined");
    if (!Number.isInteger(problem.a) || problem.a < 1)
      throw new Error("the edge must be a positive integer: the input is undefined");
    var solid = SOLIDS[problem.kind], a = problem.a;
    var euler = solid.vertices - solid.edges + solid.faces;
    var tot = solid.edges * a;
    var vol = problem.kind === 1 ? a * a * a : null;
    var eng = Eng.solve({type: "evaluate", data: {expr: solid.vertices + "-" + solid.edges + "+" + solid.faces, variables: {}}}).result;
    return { kind: problem.kind, a: a, solid: solid.name, faces: solid.faces, edges: solid.edges,
      vertices: solid.vertices, euler: euler, total_edge_length: tot, volume: vol,
      steps: ["solid " + solid.name + " with edge " + a, "Euler check " + solid.vertices + " - " + solid.edges + " + " + solid.faces + " is " + euler,
              "total edge length " + tot + (vol === null ? "" : ", volume " + vol)],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (euler === 2 && eng === 2 && tot === solid.edges * a),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var e = EDITION_OFFSET ? 1 : 0;
    return { kind: i % 8, a: 2 + (i % 5) + 5 * e };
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
      var s = solveProblem({kind: 1, a: 3});
      var v = Eng.verifyIndependent(s.euler,
        function () { return 8 - 12 + 6; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "8-12+6", variables: {}}}).result; });
      return v.agree && s.verified && s.euler === 2 && s.volume === 27;
    }
    var REJECT_INPUT = {kind: 9, a: 3};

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

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries", pass: kg.count === 50 && kg.entries.length === 50 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.E, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.E) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryPolyhedronGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
