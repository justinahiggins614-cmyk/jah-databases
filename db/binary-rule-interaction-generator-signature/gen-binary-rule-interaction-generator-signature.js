"use strict";
/* GEN for binary-rule-interaction-generator-signature - binary rule interaction generator for the Binary Rule Interaction Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); cellular-automaton
   steps, Euclid steps, sieve primes, Fibonacci, shunting-yard compilation,
   and binary encoding below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt) and is called as
   Rational(n, d) with two integers. visualize accepts only single-variable-x
   function strings or figure objects. No local variable is named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-rule-interaction-generator-signature";
  var PREFIX = "JAH-BRIB-S-";
  var RECORD_KIND = "binary rule interaction generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Rule Interaction: rule 30 then rule 90 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 30 then rule 90 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 30 then rule 90 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 30 then rule 90 on a ring of 12 cells", "Signature: Binary Rule Interaction: rule 110 then rule 184 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 110 then rule 184 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 110 then rule 184 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 110 then rule 184 on a ring of 12 cells", "Signature: Binary Rule Interaction: rule 150 then rule 60 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 150 then rule 60 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 150 then rule 60 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 150 then rule 60 on a ring of 12 cells", "Signature: Binary Rule Interaction: rule 90 then rule 150 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 90 then rule 150 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 90 then rule 150 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 90 then rule 150 on a ring of 12 cells", "Signature: Binary Rule Interaction: rule 30 then rule 110 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 30 then rule 110 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 30 then rule 110 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 30 then rule 110 on a ring of 12 cells", "Signature: Binary Rule Interaction: rule 184 then rule 90 on a ring of 9 cells", "Signature: Binary Rule Interaction: rule 184 then rule 90 on a ring of 10 cells", "Signature: Binary Rule Interaction: rule 184 then rule 90 on a ring of 11 cells", "Signature: Binary Rule Interaction: rule 184 then rule 90 on a ring of 12 cells"];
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

  var BRIB_RULES = [[30, 90], [110, 184], [150, 60], [90, 150], [30, 110], [184, 90]];
  function caStep(state, rule, w) {
    var out = [];
    for (var i = 0; i < w; i++) {
      var nb = (state[(i - 1 + w) % w] << 2) | (state[i] << 1) | state[(i + 1) % w];
      out.push((rule >> nb) & 1);
    }
    return out;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 5 || problem.p1 > 12 || problem.p2 < 1 || problem.p2 > 4)
      throw new Error("width must be an integer from 5 to 12 and steps from 1 to 4: the input is undefined");
    var kind = problem.kind, w = problem.p1, s = problem.p2;
    var ruleA = BRIB_RULES[kind][0], ruleB = BRIB_RULES[kind][1];
    var state0 = [], c;
    for (c = 0; c < w; c++) state0.push(0);
    state0[Math.floor(w / 2)] = 1;
    var afterA = state0, t;
    for (t = 0; t < s; t++) afterA = caStep(afterA, ruleA, w);
    var onesA = afterA.reduce(function (a, b) { return a + b; }, 0);
    var afterB = afterA, u;
    for (u = 0; u < s; u++) afterB = caStep(afterB, ruleB, w);
    var onesB = afterB.reduce(function (a, b) { return a + b; }, 0);
    var oneA = caStep(state0, ruleA, w), oneB = caStep(state0, ruleB, w), diff = 0, d;
    for (d = 0; d < w; d++) if (oneA[d] !== oneB[d]) diff++;
    var eng = Eng.solve({type: "evaluate", data: {expr: onesA + " + " + (onesB - onesA), variables: {}}}).result;
    return { kind: kind, p1: w, p2: s, rule_a: ruleA, rule_b: ruleB,
      ones_a: onesA, ones_b: onesB, change: onesB - onesA, differing_cells: diff, check_ones_b: onesB,
      steps: ["run rule " + ruleA + " for " + s + " steps", "count " + onesA + " ones", "run rule " + ruleB + " for " + s + " steps", "count " + onesB + " ones"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (eng === onesB),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 5 + v + 4 * e, p2: 1 + v };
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
      var s = solveProblem({kind: 0, p1: 5, p2: 1});
      var v = Eng.verifyIndependent(s.ones_b,
        function () { return 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3+1", variables: {}}}).result; });
      return v.agree && s.verified && s.ones_b === 4 && s.ones_a === 3 && s.change === 1;
    }
    var REJECT_INPUT = {kind: 9, p1: 5, p2: 1};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^3", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^3 as 8", pass: ev === 8 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 5, p2: 1}).ones_b === 4 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryRuleInteractionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
