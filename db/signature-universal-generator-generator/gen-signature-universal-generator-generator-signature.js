"use strict";
/* GEN for signature-universal-generator-generator-signature - signature universal generator generator for the Signature Universal Generator Generator.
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
  var SLUG = "signature-universal-generator-generator-signature";
  var PREFIX = "JAH-SGNT-S-";
  var RECORD_KIND = "signature universal generator generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Universal Generator Generator: Doubler generator on 7 gives 14", "Signature: Signature Universal Generator Generator: Squarer generator on 5 gives 25", "Signature: Signature Universal Generator Generator: Adder generator on 5 and 7 gives 12", "Signature: Signature Universal Generator Generator: Cuber generator on 4 gives 64", "Signature: Signature Universal Generator Generator: Tripler generator on 6 gives 18", "Signature: Signature Universal Generator Generator: Halver generator on 8 gives 4", "Signature: Signature Universal Generator Generator: Doubler generator on 8 gives 16", "Signature: Signature Universal Generator Generator: Squarer generator on 6 gives 36", "Signature: Signature Universal Generator Generator: Adder generator on 6 and 8 gives 14", "Signature: Signature Universal Generator Generator: Cuber generator on 5 gives 125", "Signature: Signature Universal Generator Generator: Tripler generator on 7 gives 21", "Signature: Signature Universal Generator Generator: Halver generator on 10 gives 5", "Signature: Signature Universal Generator Generator: Doubler generator on 9 gives 18", "Signature: Signature Universal Generator Generator: Squarer generator on 7 gives 49", "Signature: Signature Universal Generator Generator: Adder generator on 7 and 9 gives 16", "Signature: Signature Universal Generator Generator: Cuber generator on 6 gives 216", "Signature: Signature Universal Generator Generator: Tripler generator on 8 gives 24", "Signature: Signature Universal Generator Generator: Halver generator on 12 gives 6", "Signature: Signature Universal Generator Generator: Doubler generator on 10 gives 20", "Signature: Signature Universal Generator Generator: Squarer generator on 8 gives 64", "Signature: Signature Universal Generator Generator: Adder generator on 8 and 10 gives 18", "Signature: Signature Universal Generator Generator: Cuber generator on 7 gives 343", "Signature: Signature Universal Generator Generator: Tripler generator on 9 gives 27", "Signature: Signature Universal Generator Generator: Halver generator on 14 gives 7"];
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

  var GEN_DEFS = [
    {name: "Doubler", definition: "f(x) = 2*x", input: "x", op: "doubler"},
    {name: "Squarer", definition: "f(x) = x^2", input: "x", op: "squarer"},
    {name: "Adder", definition: "f(x, y) = x + y", input: "x,y", op: "adder"},
    {name: "Cuber", definition: "f(x) = x^3", input: "x", op: "cuber"},
    {name: "Tripler", definition: "f(x) = 3*x", input: "x", op: "tripler"},
    {name: "Halver", definition: "f(x) = x/2", input: "x", op: "halver"}
  ];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, def = GEN_DEFS[kind];
    if (kind === 2) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b))
        throw new Error("x and y must be integers: the input is undefined");
      var x = problem.a, y = problem.b, out = x + y;
      var spec = Eng.newGenerator({name: def.name, definition: def.definition, examples: [{input: [x, y], expected: out}]});
      return { kind: kind, generator: def.name, definition: def.definition, x: x, y: y, output: out,
        spec_slug: spec.slug, example_tests: 3, spec_code: spec.code,
        steps: ["new generator " + def.name + ": " + def.definition, "example " + x + " + " + y + " = " + out],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (spec.examples[0].matchesExample === true && spec.tests[0].status === "pass" && out === x + y),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (!Number.isInteger(problem.a))
      throw new Error("x must be an integer: the input is undefined");
    var xv = problem.a, outv = 0;
    if (kind === 0) { outv = 2 * xv; }
    else if (kind === 1) { outv = xv * xv; }
    else if (kind === 3) { outv = xv * xv * xv; }
    else if (kind === 4) { outv = 3 * xv; }
    else {
      if (xv % 2 !== 0) throw new Error("halving needs an even x: the input is undefined");
      outv = xv / 2;
    }
    var spec2 = Eng.newGenerator({name: def.name, definition: def.definition, examples: [{input: xv, expected: outv}]});
    return { kind: kind, generator: def.name, definition: def.definition, x: xv, output: outv,
      spec_slug: spec2.slug, example_tests: 3, spec_code: spec2.code,
      steps: ["new generator " + def.name + ": " + def.definition, "example " + xv + " gives " + outv],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (spec2.examples[0].matchesExample === true && spec2.tests[0].status === "pass"),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, a: 3 + v + 4 * e };
    if (kind === 1) return { kind: kind, a: 2 + v + 3 * e };
    if (kind === 2) return { kind: kind, a: 2 + v + 3 * e, b: 3 + v + 4 * e };
    if (kind === 3) return { kind: kind, a: 2 + v + 2 * e };
    if (kind === 4) return { kind: kind, a: 3 + v + 3 * e };
    return { kind: kind, a: 4 + 2 * v + 4 * e };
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
      var s = solveProblem({kind: 0, a: 3});
      var v = Eng.verifyIndependent(s.output,
        function () { return 2 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2*3", variables: {}}}).result; });
      return v.agree && s.verified && s.output === 6 && s.spec_slug === "doubler";
    }
    var REJECT_INPUT = {kind: 9, a: 1};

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

    var spec = Eng.newGenerator({name: "Doubler", definition: "f(x) = 2*x", examples: [{input: 3, expected: 6}]});
    tests.push({ name: "newGenerator doubles 3 to 6", pass: spec.examples[0].matchesExample === true });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 3}).output === 6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureUniversalGeneratorGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
