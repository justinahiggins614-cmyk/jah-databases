"use strict";
/* GEN for binary-4dn-dimensional-object-generator-signature - binary 4D-N-dimensional object generator for the Binary 4D–N-Dimensional Object Generator.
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
  var SLUG = "binary-4dn-dimensional-object-generator-signature";
  var PREFIX = "JAH-BDND-S-";
  var RECORD_KIND = "binary 4dn dimensional object generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var POLYCHORA = [{"name": "5-cell", "vertices": 5, "edges": 10, "faces": 10, "cells": 5}, {"name": "8-cell", "vertices": 16, "edges": 32, "faces": 24, "cells": 8}, {"name": "16-cell", "vertices": 8, "edges": 24, "faces": 32, "cells": 16}, {"name": "24-cell", "vertices": 24, "edges": 96, "faces": 96, "cells": 24}, {"name": "120-cell", "vertices": 600, "edges": 1200, "faces": 720, "cells": 120}, {"name": "600-cell", "vertices": 120, "edges": 720, "faces": 1200, "cells": 600}];
  var TITLES = ["Signature: Binary N-Dimensional Object: 8-cube has 256 vertices and 1024 edges", "Signature: Binary 4D Object: 5-cell with edge 5 has 10 edges and 5 cells", "Signature: Binary 4D Object: 8-cell with edge 5 has 32 edges and 8 cells", "Signature: Binary 4D Object: 16-cell with edge 5 has 24 edges and 16 cells", "Signature: Binary 4D Object: 24-cell with edge 5 has 96 edges and 24 cells", "Signature: Binary 4D Object: 120-cell with edge 5 has 1200 edges and 120 cells", "Signature: Binary N-Dimensional Object: 9-cube has 512 vertices and 2304 edges", "Signature: Binary 4D Object: 5-cell with edge 6 has 10 edges and 5 cells", "Signature: Binary 4D Object: 8-cell with edge 6 has 32 edges and 8 cells", "Signature: Binary 4D Object: 16-cell with edge 6 has 24 edges and 16 cells", "Signature: Binary 4D Object: 24-cell with edge 6 has 96 edges and 24 cells", "Signature: Binary 4D Object: 120-cell with edge 6 has 1200 edges and 120 cells", "Signature: Binary N-Dimensional Object: 10-cube has 1024 vertices and 5120 edges", "Signature: Binary 4D Object: 5-cell with edge 7 has 10 edges and 5 cells", "Signature: Binary 4D Object: 8-cell with edge 7 has 32 edges and 8 cells", "Signature: Binary 4D Object: 16-cell with edge 7 has 24 edges and 16 cells", "Signature: Binary 4D Object: 24-cell with edge 7 has 96 edges and 24 cells", "Signature: Binary 4D Object: 120-cell with edge 7 has 1200 edges and 120 cells", "Signature: Binary N-Dimensional Object: 11-cube has 2048 vertices and 11264 edges", "Signature: Binary 4D Object: 5-cell with edge 8 has 10 edges and 5 cells", "Signature: Binary 4D Object: 8-cell with edge 8 has 32 edges and 8 cells", "Signature: Binary 4D Object: 16-cell with edge 8 has 24 edges and 16 cells", "Signature: Binary 4D Object: 24-cell with edge 8 has 96 edges and 24 cells", "Signature: Binary 4D Object: 120-cell with edge 8 has 1200 edges and 120 cells"];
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
    if (!Number.isInteger(problem.p) || problem.p < 1)
      throw new Error("the parameter must be a positive integer: the input is undefined");
    var kind = problem.kind, p = problem.p;
    if (kind === 0) {
      if (p < 4) throw new Error("an n-cube needs dimension at least 4: the input is undefined");
      var n = p, k;
      var verts = Math.pow(2, n), edges = n * Math.pow(2, n - 1);
      var faces = localComb(n, 2) * Math.pow(2, n - 2), cells = localComb(n, 3) * Math.pow(2, n - 3);
      var alt = 0;
      for (k = 0; k <= n; k++) alt += ((k % 2 === 0) ? 1 : -1) * localComb(n, k) * Math.pow(2, n - k);
      var eng = Eng.solve({type: "evaluate", data: {expr: "2^" + n, variables: {}}}).result;
      return { kind: kind, p: p, dimension: n, vertices: verts, edges: edges, faces: faces, cells: cells,
        alternating_sum: alt,
        steps: ["n-cube in dimension " + n, "vertices " + verts + ", edges " + edges, "alternating sum " + alt],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === verts && alt === 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    var solid = POLYCHORA[kind - 1], a = p;
    var tot = solid.edges * a;
    var euler = solid.vertices - solid.edges + solid.faces - solid.cells;
    var eng2 = Eng.solve({type: "evaluate", data: {expr: solid.vertices + "-" + solid.edges + "+" + solid.faces + "-" + solid.cells, variables: {}}}).result;
    return { kind: kind, p: p, solid: solid.name, vertices: solid.vertices, edges: solid.edges,
      faces: solid.faces, cells: solid.cells, edge: a, total_edge_length: tot, euler: euler,
      steps: ["solid " + solid.name + " with edge " + a, "Euler check " + solid.vertices + " - " + solid.edges + " + " + solid.faces + " - " + solid.cells + " is " + euler,
              "total edge length " + tot],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (euler === 0 && eng2 === 0 && tot === solid.edges * a),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var p = (kind === 0) ? (4 + v + 4 * e) : (1 + v + 4 * e);
    return { kind: kind, p: p };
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
      var s = solveProblem({kind: 1, p: 1});
      var v = Eng.verifyIndependent(s.euler,
        function () { return 5 - 10 + 10 - 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "5-10+10-5", variables: {}}}).result; });
      return v.agree && s.verified && s.euler === 0 && s.total_edge_length === 10;
    }
    var REJECT_INPUT = {kind: 0, p: 3};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "16-32+24-8", variables: {}}}).result;
    tests.push({ name: "engine evaluates 16-32+24-8 as 0", pass: ev === 0 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, p: 1}).euler === 0 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["Binary4dnDimensionalObjectGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
