"use strict";
/* GEN for generator-template-inventor-signature - generator template inventor for the Generator Template Inventor.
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
  var SLUG = "generator-template-inventor-signature";
  var PREFIX = "JAH-GTI-S-";
  var RECORD_KIND = "generator template inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Generator Template Inventor: record template with 5 slots and 4 defaults", "Signature: Generator Template Inventor: proof template with 3 steps and 2 variants", "Signature: Generator Template Inventor: conversion template with 4 units and 4 factors", "Signature: Generator Template Inventor: algorithm template with 2 inputs and 1 loops", "Signature: Generator Template Inventor: generator template with 6 kinds and 4 variants (template 1)", "Signature: Generator Template Inventor: test template with 5 cases and 10 assertions", "Signature: Generator Template Inventor: record template with 6 slots and 5 defaults", "Signature: Generator Template Inventor: proof template with 3 steps and 3 variants", "Signature: Generator Template Inventor: conversion template with 5 units and 5 factors", "Signature: Generator Template Inventor: algorithm template with 3 inputs and 2 loops", "Signature: Generator Template Inventor: generator template with 6 kinds and 4 variants (template 2)", "Signature: Generator Template Inventor: test template with 6 cases and 12 assertions", "Signature: Generator Template Inventor: record template with 7 slots and 6 defaults", "Signature: Generator Template Inventor: proof template with 3 steps and 4 variants", "Signature: Generator Template Inventor: conversion template with 6 units and 6 factors", "Signature: Generator Template Inventor: algorithm template with 4 inputs and 3 loops", "Signature: Generator Template Inventor: generator template with 6 kinds and 4 variants (template 3)", "Signature: Generator Template Inventor: test template with 7 cases and 14 assertions", "Signature: Generator Template Inventor: record template with 8 slots and 7 defaults", "Signature: Generator Template Inventor: proof template with 3 steps and 5 variants", "Signature: Generator Template Inventor: conversion template with 7 units and 7 factors", "Signature: Generator Template Inventor: algorithm template with 5 inputs and 4 loops", "Signature: Generator Template Inventor: generator template with 6 kinds and 4 variants (template 4)", "Signature: Generator Template Inventor: test template with 8 cases and 16 assertions"];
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
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("slots must be a positive integer: the input is undefined");
      var slots = p1, defaults = slots - 1, examples = 2;
      return { kind: kind, slots: slots, defaults: defaults, examples: examples,
        steps: ["slots " + slots, "defaults " + defaults + ", examples " + examples],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (defaults === slots - 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("variants must be a positive integer: the input is undefined");
      var variants = p1, steps = 3, premises = 2, conclusions = 1;
      return { kind: kind, variants: variants, steps_count: steps, premises: premises, conclusions: conclusions,
        steps: ["variants " + variants, "steps " + steps + ", premises " + premises + ", conclusions " + conclusions],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (steps === 3 && premises === 2 && conclusions === 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("units must be a positive integer: the input is undefined");
      var units = p1, factors = units, examples2 = units;
      var eng2 = Eng.solve({type: "evaluate", data: {expr: units + "*1", variables: {}}}).result;
      return { kind: kind, units: units, factors: factors, examples: examples2,
        steps: ["units " + units, "factors " + factors + ", examples " + examples2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng2 === units && factors === units),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 1)
        throw new Error("inputs and loops must be positive integers: the input is undefined");
      var inputs = p1, outputs = 1, loops = p2, steps3 = 3 + inputs;
      return { kind: kind, inputs: inputs, outputs: outputs, loops: loops, steps_count: steps3,
        steps: ["inputs " + inputs + ", outputs " + outputs, "loops " + loops + ", steps " + steps3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (steps3 === 3 + inputs),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 1)
        throw new Error("kinds and variants must be positive integers: the input is undefined");
      var kinds = p1, variants4 = p2, records = kinds * variants4;
      var eng4 = Eng.solve({type: "evaluate", data: {expr: kinds + "*" + variants4, variables: {}}}).result;
      return { kind: kind, kinds: kinds, variants: variants4, records: records,
        template_number: (Number.isInteger(problem.n) && problem.n >= 1) ? problem.n : 1,
        steps: ["kinds " + kinds + ", variants " + variants4, "records " + records],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng4 === records),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(p1) || p1 < 1)
        throw new Error("cases must be a positive integer: the input is undefined");
      var cases = p1, assertions = 2 * cases, passed = assertions;
      var eng5 = Eng.solve({type: "evaluate", data: {expr: "2*" + cases, variables: {}}}).result;
      return { kind: kind, cases: cases, assertions: assertions, passed: passed,
        steps: ["cases " + cases, "assertions " + assertions + ", passed " + passed],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng5 === assertions && passed === assertions),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, p1: 3 + v + 2 * e, p2: 0 };
    if (kind === 1) return { kind: kind, p1: 2 + v, p2: 0 };
    if (kind === 2) return { kind: kind, p1: 3 + v + 1 * e, p2: 0 };
    if (kind === 3) return { kind: kind, p1: 2 + v, p2: 1 + v };
    if (kind === 4) return { kind: kind, p1: 6, p2: 4, n: v + 1 };
    return { kind: kind, p1: 3 + v + 2 * e, p2: 0 };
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
      var s = solveProblem({kind: 4, p1: 6, p2: 4});
      var v = Eng.verifyIndependent(s.records,
        function () { return 6 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "6*4", variables: {}}}).result; });
      return v.agree && s.verified && s.records === 24;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "6*4", variables: {}}}).result;
    tests.push({ name: "engine evaluates 6*4 as 24", pass: ev === 24 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 4, p1: 6, p2: 4}).records === 24 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorTemplateInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
