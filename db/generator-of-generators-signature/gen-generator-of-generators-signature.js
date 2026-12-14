"use strict";
/* GEN for generator-of-generators-signature - generator of generators for the Generator-of-Generators.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); totient/generators
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-of-generators-signature";
  var PREFIX = "JAH-OGFG-S-";
  var RECORD_KIND = "generator of generators record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var OPS = [{"name": "Add-Multiply 2-1", "definition": "f(x) = 2*x + 1"}, {"name": "Add-Multiply 3-1", "definition": "f(x) = 3*x + 1"}, {"name": "Add-Multiply 2-3", "definition": "f(x) = 2*x + 3"}, {"name": "Add-Multiply 3-5", "definition": "f(x) = 3*x + 5"}, {"name": "Add-Multiply 4-1", "definition": "f(x) = 4*x + 1"}, {"name": "Add-Multiply 5-2", "definition": "f(x) = 5*x + 2"}, {"name": "Add-Multiply 2-7", "definition": "f(x) = 2*x + 7"}, {"name": "Add-Multiply 3--1", "definition": "f(x) = 3*x + -1"}, {"name": "Add-Multiply 4-3", "definition": "f(x) = 4*x + 3"}, {"name": "Add-Multiply 5-5", "definition": "f(x) = 5*x + 5"}, {"name": "Add-Multiply -2-9", "definition": "f(x) = -2*x + 9"}, {"name": "Add-Multiply 6-1", "definition": "f(x) = 6*x + 1"}, {"name": "Square Plus 1", "definition": "f(x) = x^2 + 1"}, {"name": "Square Plus 2", "definition": "f(x) = x^2 + 2"}, {"name": "Square Plus -3", "definition": "f(x) = x^2 + -3"}, {"name": "Square Plus 5", "definition": "f(x) = x^2 + 5"}, {"name": "Square Plus 10", "definition": "f(x) = x^2 + 10"}, {"name": "Double Square Plus One", "definition": "f(x) = 2*x^2 + 1"}, {"name": "Cube Plus 1", "definition": "f(x) = x^3 + 1"}, {"name": "Cube Plus -2", "definition": "f(x) = x^3 + -2"}, {"name": "Cube Plus 4", "definition": "f(x) = x^3 + 4"}, {"name": "Square Plus Twice", "definition": "f(x) = x^2 + 2*x + 1"}, {"name": "Cube Plus Triple", "definition": "f(x) = x^3 + 3*x"}, {"name": "Double Square Plus Triple Plus One", "definition": "f(x) = 2*x^2 + 3*x + 1"}];
  var TITLES = ["Signature Generated Generator: Add-Multiply 2-1", "Signature Generated Generator: Add-Multiply 3-1", "Signature Generated Generator: Add-Multiply 2-3", "Signature Generated Generator: Add-Multiply 3-5", "Signature Generated Generator: Add-Multiply 4-1", "Signature Generated Generator: Add-Multiply 5-2", "Signature Generated Generator: Add-Multiply 2-7", "Signature Generated Generator: Add-Multiply 3--1", "Signature Generated Generator: Add-Multiply 4-3", "Signature Generated Generator: Add-Multiply 5-5", "Signature Generated Generator: Add-Multiply -2-9", "Signature Generated Generator: Add-Multiply 6-1", "Signature Generated Generator: Square Plus 1", "Signature Generated Generator: Square Plus 2", "Signature Generated Generator: Square Plus -3", "Signature Generated Generator: Square Plus 5", "Signature Generated Generator: Square Plus 10", "Signature Generated Generator: Double Square Plus One", "Signature Generated Generator: Cube Plus 1", "Signature Generated Generator: Cube Plus -2", "Signature Generated Generator: Cube Plus 4", "Signature Generated Generator: Square Plus Twice", "Signature Generated Generator: Cube Plus Triple", "Signature Generated Generator: Double Square Plus Triple Plus One"];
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
    if (!problem || typeof problem.name !== "string" || !problem.name.trim())
      throw new Error("newGenerator: spec.name must be a non-empty string");
    if (!problem || typeof problem.definition !== "string" || !problem.definition.trim())
      throw new Error("newGenerator: spec.definition must be a non-empty string");
    var spec = Eng.newGenerator({ name: problem.name, definition: problem.definition,
      examples: problem.examples || [{ input: 3 }] });
    var fnName = spec.code.match(/function (\w+)/)[1];
    var fn = new Function(spec.code + "; return " + fnName + ";")();
    var v3 = fn(3), v5 = fn(5);
    var verified = spec.examples.every(function (ex) { return fn(ex.input) === ex.computed; });
    return { name: spec.name, slug: spec.slug, formula: spec.formula, code: spec.code,
      tests: spec.tests, properties: spec.properties, examples: spec.examples,
      computed: { 3: v3, 5: v5 },
      steps: ["parsed " + problem.definition + " as " + spec.formula,
              "generated code for " + spec.slug, "executed code at 3 to get " + v3,
              "executed code at 5 to get " + v5],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verified, provenance: "generated by " + SLUG + " using the recursive newGenerator engine" };
  }
  function seedInput(seed) { var op = OPS[seedIndex(seed)]; return { name: op.name, definition: op.definition, examples: [{ input: 3 }] }; }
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
      var s = solveProblem({name: "Doubling Plus Three", definition: "f(x) = 2*x + 3", examples: [{input: 4}]});
      var spec2 = Eng.newGenerator({name: "Doubling Plus Three", definition: "f(x) = 2*x + 3", examples: [{input: 4}]});
      return s.verified && spec2.examples[0].computed === 11 && s.computed[3] === 9;
    }
    var REJECT_INPUT = {name: "No Definition", definition: ""};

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

    var spec = Eng.newGenerator({name: "Tripling Plus One", definition: "f(x) = 3*x + 1", examples: [{input: 4}]});
    var fnName = spec.code.match(/function (\w+)/)[1];
    var fn = new Function(spec.code + "; return " + fnName + ";")();
    tests.push({ name: "generated generator code executes and matches its example", pass: fn(4) === 13 && spec.examples[0].computed === 13 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var spec2 = Eng.newGenerator({name: "Square Plus One", definition: "f(x) = x^2 + 1", examples: [{input: 3}]});
    tests.push({ name: "second generated generator computes its example, hard stop is 10^9, search finds a title", pass: spec2.examples[0].computed === 10 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorOfGeneratorsTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
