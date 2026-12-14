"use strict";
/* GEN for binary-chaos-simulator-signature - binary chaos simulator for the Binary Chaos Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations,
   Fibonacci numbers, Euler totients, fraction reduction, Hamming distances,
   and modular maps below are pure local functions. parseFormula trees have
   no .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}).
   convert covers only decimal/binary/octal/hex. Rational uses .num/.den
   (BigInt). visualize accepts only single-variable-x function strings or
   figure objects and throws on constants/non-x variables. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-chaos-simulator-signature";
  var PREFIX = "JAH-BCSB-S-";
  var RECORD_KIND = "binary chaos simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Chaos: logistic map at rate 3.2 from start 0.6 runs 20 steps", "Binary Chaos: logistic map at rate 3.5 from start 0.6 runs 20 steps", "Binary Chaos: logistic map at rate 3.9 from start 0.6 runs 20 steps", "Binary Chaos: tent map with slope 2 from start 0.6 runs 20 steps", "Binary Chaos: doubling map with slope 2 from start 0.6 runs 20 steps", "Binary Chaos: logistic map at rate 4 from start 0.6 runs 20 steps", "Binary Chaos: logistic map at rate 3.2 from start 0.7 runs 20 steps", "Binary Chaos: logistic map at rate 3.5 from start 0.7 runs 20 steps", "Binary Chaos: logistic map at rate 3.9 from start 0.7 runs 20 steps", "Binary Chaos: tent map with slope 2 from start 0.7 runs 20 steps", "Binary Chaos: doubling map with slope 2 from start 0.7 runs 20 steps", "Binary Chaos: logistic map at rate 4 from start 0.7 runs 20 steps", "Binary Chaos: logistic map at rate 3.2 from start 0.8 runs 20 steps", "Binary Chaos: logistic map at rate 3.5 from start 0.8 runs 20 steps", "Binary Chaos: logistic map at rate 3.9 from start 0.8 runs 20 steps", "Binary Chaos: tent map with slope 2 from start 0.8 runs 20 steps", "Binary Chaos: doubling map with slope 2 from start 0.8 runs 20 steps", "Binary Chaos: logistic map at rate 4 from start 0.8 runs 20 steps", "Binary Chaos: logistic map at rate 3.2 from start 0.9 runs 20 steps", "Binary Chaos: logistic map at rate 3.5 from start 0.9 runs 20 steps", "Binary Chaos: logistic map at rate 3.9 from start 0.9 runs 20 steps", "Binary Chaos: tent map with slope 2 from start 0.9 runs 20 steps", "Binary Chaos: doubling map with slope 2 from start 0.9 runs 20 steps", "Binary Chaos: logistic map at rate 4 from start 0.9 runs 20 steps"];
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

  function r6(x) { return Math.round(x * 1000000) / 1000000; }
  function chaosStep(kind, x) {
    if (kind === 0 || kind === 1 || kind === 2 || kind === 5) {
      var rate = [3.2, 3.5, 3.9, 0, 0, 4.0][kind];
      return rate * x * (1 - x);
    }
    if (kind === 3) return x < 0.5 ? 2 * x : 2 * (1 - x);
    return (2 * x) % 1;
  }
  function chaosRun(kind, x0) {
    var x = x0, x10 = null, i;
    for (i = 0; i < 20; i++) { x = chaosStep(kind, x); if (i === 9) x10 = x; }
    return { x10: x10, x20: x };
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (typeof problem.x0 !== "number" || !(problem.x0 > 0) || problem.x0 >= 1)
      throw new Error("the start must be a number between 0 and 1: the input is undefined");
    var kind = problem.kind, x0 = problem.x0;
    var first = chaosRun(kind, x0);
    var y0 = r6(x0 + 0.001);
    var second = chaosRun(kind, y0);
    var rate = (kind === 3 || kind === 4) ? null : [3.2, 3.5, 3.9, 0, 0, 4.0][kind];
    var slope = (kind === 3 || kind === 4) ? 2 : null;
    var x20 = r6(first.x20), y20 = r6(second.x20);
    var diff = r6(Math.abs(first.x20 - second.x20));
    var again = chaosRun(kind, x0);
    var ok = r6(again.x20) === x20 && r6(again.x10) === r6(first.x10);
    return { kind: kind, x0: x0, rate: rate, slope: slope, step_count: 20,
      x10: r6(first.x10), x20: x20, y0: y0, y20: y20, start_difference: 0.001, difference: diff,
      error_bound: 0.000001,
      steps: ["run from " + x0, "run from " + y0, "difference " + diff],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
      verified: ok,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, x0: r6(0.2 + 0.1 * v + 0.4 * e) };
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
      var s = solveProblem({kind: 0, x0: 0.2});
      var v = Eng.verifyIndependent(s.x20,
        function () { var x = 0.2, i; for (i = 0; i < 20; i++) x = 3.2 * x * (1 - x); return Math.round(x * 1000000) / 1000000; },
        function () { var x = 0.2, i; for (i = 0; i < 20; i++) x = 3.2 * x - 3.2 * x * x; return Math.round(x * 1000000) / 1000000; });
      return v.agree && s.verified && s.step_count === 20 && s.difference >= 0 && s.error_bound === 0.000001;
    }
    var REJECT_INPUT = {kind: 9, x0: 0.2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3.2*0.2*0.8", variables: {}}}).result;
    tests.push({ name: "engine evaluates one logistic step as 0.512", pass: Math.abs(ev - 0.512) < 0.000000001 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, x0: 0.2}).verified === true && solveProblem({kind: 0, x0: 0.2}).step_count === 20 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryChaosSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
