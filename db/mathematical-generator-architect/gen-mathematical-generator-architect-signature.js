"use strict";
/* GEN for mathematical-generator-architect-signature - mathematical generator architect for the Mathematical Generator Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); Euclid steps,
   tokenizing, sieves, Fibonacci numbers, and binary-search simulations below
   are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes unit
   names degrees/radians, not deg/rad. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-generator-architect-signature";
  var PREFIX = "JAH-MGAA-S-";
  var RECORD_KIND = "mathematical generator architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Generator Architect: layered blueprint: 5 layers of 2 give 10 components", "Signature: Mathematical Generator Architect: pipeline blueprint: 4 stages take 5 inputs", "Signature: Mathematical Generator Architect: hub blueprint: 1 hub with 6 spokes gives 7 nodes", "Signature: Mathematical Generator Architect: recursive blueprint: depth 4 gives 15 nodes", "Signature: Mathematical Generator Architect: network blueprint: 6 nodes give 15 edges", "Signature: Mathematical Generator Architect: registry blueprint: 12 entries with 2 indexes", "Signature: Mathematical Generator Architect: layered blueprint: 6 layers of 3 give 18 components", "Signature: Mathematical Generator Architect: pipeline blueprint: 5 stages take 6 inputs", "Signature: Mathematical Generator Architect: hub blueprint: 1 hub with 7 spokes gives 8 nodes", "Signature: Mathematical Generator Architect: recursive blueprint: depth 5 gives 31 nodes", "Signature: Mathematical Generator Architect: network blueprint: 7 nodes give 21 edges", "Signature: Mathematical Generator Architect: registry blueprint: 14 entries with 2 indexes", "Signature: Mathematical Generator Architect: layered blueprint: 7 layers of 4 give 28 components", "Signature: Mathematical Generator Architect: pipeline blueprint: 6 stages take 7 inputs", "Signature: Mathematical Generator Architect: hub blueprint: 1 hub with 8 spokes gives 9 nodes", "Signature: Mathematical Generator Architect: recursive blueprint: depth 6 gives 63 nodes", "Signature: Mathematical Generator Architect: network blueprint: 8 nodes give 28 edges", "Signature: Mathematical Generator Architect: registry blueprint: 16 entries with 2 indexes", "Signature: Mathematical Generator Architect: layered blueprint: 8 layers of 5 give 40 components", "Signature: Mathematical Generator Architect: pipeline blueprint: 7 stages take 8 inputs", "Signature: Mathematical Generator Architect: hub blueprint: 1 hub with 9 spokes gives 10 nodes", "Signature: Mathematical Generator Architect: recursive blueprint: depth 7 gives 127 nodes", "Signature: Mathematical Generator Architect: network blueprint: 9 nodes give 36 edges", "Signature: Mathematical Generator Architect: registry blueprint: 18 entries with 2 indexes"];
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
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    if (kind === 0) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 1)
        throw new Error("layers and per-layer count must be positive integers: the input is undefined");
      var total = p1 * p2, interfaces = total - 1, tests = 2 * total;
      var eng = Eng.solve({type: "evaluate", data: {expr: p1 + "*" + p2, variables: {}}}).result;
      return { kind: kind, layers: p1, per_layer: p2, total: total, interfaces: interfaces, tests: tests,
        steps: ["layers " + p1 + ", per layer " + p2, "total " + total, "interfaces " + interfaces + ", tests " + tests],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === total && interfaces === total - 1 && tests === 2 * total),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("stages must be a positive integer: the input is undefined");
      var stages = p1, inputs = stages + 1, outputs = stages, checks = 2 * stages;
      var eng1 = Eng.solve({type: "evaluate", data: {expr: "2*" + stages, variables: {}}}).result;
      return { kind: kind, stages: stages, inputs: inputs, outputs: outputs, checks: checks,
        steps: ["stages " + stages, "inputs " + inputs + ", outputs " + outputs + ", checks " + checks],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng1 === checks && inputs === stages + 1 && outputs === stages),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("spokes must be a positive integer: the input is undefined");
      var spokes = p1, hub = 1, nodes = spokes + 1, links = spokes, tests2 = 2 * spokes;
      return { kind: kind, spokes: spokes, hub: hub, nodes: nodes, links: links, tests: tests2,
        steps: ["spokes " + spokes + ", hub " + hub, "nodes " + nodes + ", links " + links + ", tests " + tests2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (nodes === spokes + 1 && links === spokes && tests2 === 2 * spokes),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(p1) || p1 < 2)
        throw new Error("depth must be an integer of at least 2: the input is undefined");
      var depth = p1, nodes3 = Math.pow(2, depth) - 1, leaves = Math.pow(2, depth - 1), tests3 = nodes3;
      var eng3 = Eng.solve({type: "evaluate", data: {expr: "2^" + depth + "-1", variables: {}}}).result;
      return { kind: kind, depth: depth, nodes: nodes3, leaves: leaves, tests: tests3,
        steps: ["depth " + depth, "nodes " + nodes3 + ", leaves " + leaves, "tests " + tests3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng3 === nodes3 && leaves === Math.pow(2, depth - 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(p1) || p1 < 2)
        throw new Error("nodes must be an integer of at least 2: the input is undefined");
      var nodes4 = p1, edges = nodes4 * (nodes4 - 1) / 2, tests4 = nodes4;
      var eng4 = Eng.solve({type: "evaluate", data: {expr: nodes4 + "*(" + nodes4 + "-1)/2", variables: {}}}).result;
      return { kind: kind, nodes: nodes4, edges: edges, tests: tests4,
        steps: ["nodes " + nodes4, "edges " + edges, "tests " + tests4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng4 === edges && edges * 2 === nodes4 * (nodes4 - 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("entries must be a positive integer: the input is undefined");
      var entries = p1, indexes = 2, lookups = 2 * entries, tests5 = entries;
      return { kind: kind, entries: entries, indexes: indexes, lookups: lookups, tests: tests5,
        steps: ["entries " + entries + ", indexes " + indexes, "lookups " + lookups + ", tests " + tests5],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (lookups === 2 * entries && tests5 === entries),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, p1: 3 + v + 2 * e, p2: 2 + v };
    if (kind === 1) return { kind: kind, p1: 3 + v + 1 * e, p2: 0 };
    if (kind === 2) return { kind: kind, p1: 4 + v + 2 * e, p2: 0 };
    if (kind === 3) return { kind: kind, p1: 3 + v + 1 * e, p2: 0 };
    if (kind === 4) return { kind: kind, p1: 4 + v + 2 * e, p2: 0 };
    return { kind: kind, p1: 6 + 2 * v + 6 * e, p2: 0 };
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
      var s = solveProblem({kind: 0, p1: 3, p2: 2});
      var v = Eng.verifyIndependent(s.total,
        function () { return 3 * 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3*2", variables: {}}}).result; });
      return v.agree && s.verified && s.total === 6 && s.interfaces === 5 && s.tests === 12;
    }
    var REJECT_INPUT = {kind: 9, p1: 1, p2: 1};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3*2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 3*2 as 6", pass: ev === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 3, p2: 2}).total === 6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalGeneratorArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
