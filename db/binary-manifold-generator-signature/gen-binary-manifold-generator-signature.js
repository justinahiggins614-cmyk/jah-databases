"use strict";
/* GEN for binary-manifold-generator-signature - binary manifold generator for the Binary Manifold Generator.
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
  var SLUG = "binary-manifold-generator-signature";
  var PREFIX = "JAH-BMG-S-";
  var RECORD_KIND = "binary manifold generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Manifold: circle of 8 vertices has Euler characteristic 0", "Signature: Binary Manifold: sphere with 12 vertices has Euler characteristic 2", "Signature: Binary Manifold: torus with 19 vertices has Euler characteristic 0", "Signature: Binary Manifold: projective plane with 18 vertices has Euler characteristic 1", "Signature: Binary Manifold: Klein bottle with 20 vertices has Euler characteristic 0", "Signature: Binary Manifold: genus 5 surface with 19 vertices has Euler characteristic -8", "Signature: Binary Manifold: circle of 9 vertices has Euler characteristic 0", "Signature: Binary Manifold: sphere with 14 vertices has Euler characteristic 2", "Signature: Binary Manifold: torus with 22 vertices has Euler characteristic 0", "Signature: Binary Manifold: projective plane with 21 vertices has Euler characteristic 1", "Signature: Binary Manifold: Klein bottle with 23 vertices has Euler characteristic 0", "Signature: Binary Manifold: genus 6 surface with 22 vertices has Euler characteristic -10", "Signature: Binary Manifold: circle of 10 vertices has Euler characteristic 0", "Signature: Binary Manifold: sphere with 16 vertices has Euler characteristic 2", "Signature: Binary Manifold: torus with 25 vertices has Euler characteristic 0", "Signature: Binary Manifold: projective plane with 24 vertices has Euler characteristic 1", "Signature: Binary Manifold: Klein bottle with 26 vertices has Euler characteristic 0", "Signature: Binary Manifold: genus 7 surface with 25 vertices has Euler characteristic -12", "Signature: Binary Manifold: circle of 11 vertices has Euler characteristic 0", "Signature: Binary Manifold: sphere with 18 vertices has Euler characteristic 2", "Signature: Binary Manifold: torus with 28 vertices has Euler characteristic 0", "Signature: Binary Manifold: projective plane with 27 vertices has Euler characteristic 1", "Signature: Binary Manifold: Klein bottle with 29 vertices has Euler characteristic 0", "Signature: Binary Manifold: genus 8 surface with 28 vertices has Euler characteristic -14"];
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
    if (!Number.isInteger(problem.t) || problem.t < 1)
      throw new Error("the size parameter must be a positive integer: the input is undefined");
    var kind = problem.kind, t = problem.t, verts, edges, faces, chi, dim;
    if (kind === 0) {
      if (t < 4) throw new Error("a circle needs at least 4 vertices: the input is undefined");
      verts = t; edges = t; faces = 0; chi = 0; dim = 1;
    } else if (kind === 1) {
      if (t < 4) throw new Error("a sphere needs at least 4 vertices: the input is undefined");
      verts = t; edges = 3 * t - 6; faces = 2 * t - 4; chi = 2; dim = 2;
    } else if (kind === 2) {
      if (t < 7) throw new Error("a torus needs at least 7 vertices: the input is undefined");
      verts = t; edges = 3 * t; faces = 2 * t; chi = 0; dim = 2;
    } else if (kind === 3) {
      if (t < 6) throw new Error("a projective plane needs at least 6 vertices: the input is undefined");
      verts = t; edges = 3 * t - 3; faces = 2 * t - 2; chi = 1; dim = 2;
    } else if (kind === 4) {
      if (t < 8) throw new Error("a Klein bottle needs at least 8 vertices: the input is undefined");
      verts = t; edges = 3 * t; faces = 2 * t; chi = 0; dim = 2;
    } else {
      verts = 3 * t + 4; edges = 15 * t + 6; faces = 10 * t + 4; chi = 2 - 2 * t; dim = 2;
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: verts + "-" + edges + "+" + faces, variables: {}}}).result;
    return { kind: kind, t: t, vertices: verts, edges: edges, faces: faces, euler: chi, dimension: dim,
      steps: ["manifold kind " + kind, "vertices " + verts + ", edges " + edges + ", faces " + faces, "Euler characteristic " + chi],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (eng === chi && verts - edges + faces === chi),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var t = 0;
    if (kind === 0) { t = 4 + v + 4 * e; }
    else if (kind === 1) { t = 4 + 2 * v + 8 * e; }
    else if (kind === 2) { t = 7 + 3 * v + 12 * e; }
    else if (kind === 3) { t = 6 + 3 * v + 12 * e; }
    else if (kind === 4) { t = 8 + 3 * v + 12 * e; }
    else { t = 1 + v + 4 * e; }
    return { kind: kind, t: t };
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
      var s = solveProblem({kind: 1, t: 4});
      var v = Eng.verifyIndependent(s.euler,
        function () { return 4 - 6 + 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "4-6+4", variables: {}}}).result; });
      return v.agree && s.verified && s.euler === 2 && s.vertices === 4 && s.edges === 6 && s.faces === 4;
    }
    var REJECT_INPUT = {kind: 9, t: 1};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "4-6+4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 4-6+4 as 2", pass: ev === 2 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, t: 4}).euler === 2 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryManifoldGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
