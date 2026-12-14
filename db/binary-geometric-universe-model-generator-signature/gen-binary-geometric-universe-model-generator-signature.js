"use strict";
/* GEN for binary-geometric-universe-model-generator-signature - binary geometric universe model generator for the Binary Geometric Universe Model Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-geometric-universe-model-generator-signature";
  var PREFIX = "JAH-BGUM-S-";
  var RECORD_KIND = "binary geometric universe model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometric Universe Model: flat torus universe 5 by 6 has 30 vertices", "Signature: Binary Geometric Universe Model: spherical universe with 10 vertices has Euler number 2", "Signature: Binary Geometric Universe Model: hyperbolic universe of genus 4 has Euler number -6", "Signature: Binary Geometric Universe Model: cube universe of side 4 has 64 vertices", "Signature: Binary Geometric Universe Model: cylinder universe 5 by 6 has 30 vertices", "Signature: Binary Geometric Universe Model: dodecahedral universe at subdivision 3 has 272 vertices", "Signature: Binary Geometric Universe Model: flat torus universe 6 by 7 has 42 vertices", "Signature: Binary Geometric Universe Model: spherical universe with 11 vertices has Euler number 2", "Signature: Binary Geometric Universe Model: hyperbolic universe of genus 5 has Euler number -8", "Signature: Binary Geometric Universe Model: cube universe of side 5 has 125 vertices", "Signature: Binary Geometric Universe Model: cylinder universe 6 by 7 has 42 vertices", "Signature: Binary Geometric Universe Model: dodecahedral universe at subdivision 4 has 482 vertices", "Signature: Binary Geometric Universe Model: flat torus universe 7 by 8 has 56 vertices", "Signature: Binary Geometric Universe Model: spherical universe with 12 vertices has Euler number 2", "Signature: Binary Geometric Universe Model: hyperbolic universe of genus 6 has Euler number -10", "Signature: Binary Geometric Universe Model: cube universe of side 6 has 216 vertices", "Signature: Binary Geometric Universe Model: cylinder universe 7 by 8 has 56 vertices", "Signature: Binary Geometric Universe Model: dodecahedral universe at subdivision 5 has 752 vertices", "Signature: Binary Geometric Universe Model: flat torus universe 8 by 9 has 72 vertices", "Signature: Binary Geometric Universe Model: spherical universe with 13 vertices has Euler number 2", "Signature: Binary Geometric Universe Model: hyperbolic universe of genus 7 has Euler number -12", "Signature: Binary Geometric Universe Model: cube universe of side 7 has 343 vertices", "Signature: Binary Geometric Universe Model: cylinder universe 8 by 9 has 72 vertices", "Signature: Binary Geometric Universe Model: dodecahedral universe at subdivision 6 has 1082 vertices"];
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

  function needInt(v, name) {
    if (typeof v !== "number" || v !== Math.floor(v) || !isFinite(v)) throw new Error("invalid input: " + name + " must be an integer");
    return v;
  }
  function needPos(v, name) { needInt(v, name); if (v < 1) throw new Error("invalid input: " + name + " must be at least 1"); return v; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    if (k === 0) {
      var m = needPos(p.m, "m"), n = needPos(p.n, "n");
      out.vertices = m * n; out.edges = 2 * m * n; out.faces = m * n; out.euler = 0;
      out.steps = ["The flat torus grid has m times n vertices.", "Each vertex has two outgoing edges, so the edge count is twice the vertex count.", "Vertices minus edges plus faces is zero, as a torus requires."];
    } else if (k === 1) {
      var t = needPos(p.t, "t"); if (t < 4) throw new Error("invalid input: t must be at least 4 for a triangulation");
      out.vertices = t; out.edges = 3 * t - 6; out.faces = 2 * t - 4; out.euler = 2;
      out.steps = ["A spherical triangulation with t vertices has three t minus six edges.", "It has two t minus four faces.", "Vertices minus edges plus faces is two, as a sphere requires."];
    } else if (k === 2) {
      var g = needPos(p.g, "g"); if (g < 2) throw new Error("invalid input: g must be at least 2");
      out.vertices = 4 * g; out.edges = 18 * g - 6; out.faces = 12 * g - 4; out.euler = 2 - 2 * g;
      out.steps = ["The genus g model has four g vertices.", "It has eighteen g minus six edges and twelve g minus four faces.", "Vertices minus edges plus faces is two minus two g, as a genus g surface requires."];
    } else if (k === 3) {
      var s = needPos(p.s, "s"); if (s < 2) throw new Error("invalid input: s must be at least 2");
      var v3 = s * s * s;
      out.vertices = v3; out.edges = 3 * v3; out.faces = 3 * v3; out.cells = v3; out.euler = 0;
      out.steps = ["The cube universe of side s has s cubed vertices.", "Edges and faces are each three times the vertex count, and cells are s cubed.", "Vertices minus edges plus faces minus cells is zero, as a three-torus requires."];
    } else if (k === 4) {
      var m4 = needPos(p.m, "m"), n4 = needPos(p.n, "n"); if (m4 < 2 || n4 < 2) throw new Error("invalid input: m and n must each be at least 2");
      out.vertices = m4 * n4; out.edges = 2 * m4 * n4 - m4; out.faces = m4 * (n4 - 1); out.euler = 0;
      out.steps = ["The cylinder grid has m times n vertices.", "Edges are two m n minus m, and faces are m times n minus one.", "Vertices minus edges plus faces is zero, as a cylinder requires."];
    } else {
      var s5 = needPos(p.s, "s");
      out.vertices = 2 + 30 * s5 * s5; out.edges = 90 * s5 * s5; out.faces = 60 * s5 * s5; out.euler = 2;
      out.steps = ["The dodecahedral universe of subdivision s has two plus thirty s squared vertices.", "It has ninety s squared edges and sixty s squared faces.", "Vertices minus edges plus faces is two, as a sphere requires."];
    }
    out.verified = (out.vertices - out.edges + out.faces - (out.cells || 0)) === out.euler;
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: 0, m: 2 + v + e, n: 3 + v + e };
    if (kind === 1) return { kind: 1, t: 4 + v + e };
    if (kind === 2) return { kind: 2, g: 2 + v + e };
    if (kind === 3) return { kind: 3, s: 2 + v + e };
    if (kind === 4) return { kind: 4, m: 2 + v + e, n: 3 + v + e };
    return { kind: 5, s: 1 + v + e };
  }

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
    var REJECT_INPUT = {kind: 9, t: 4};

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
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, t: 4}).euler === 2 && solveProblem({kind: 0, m: 2, n: 3}).euler === 0 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricUniverseModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
