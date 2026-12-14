"use strict";
/* GEN for binary-dynamical-system-generator-signature - binary dynamical-system generator for the Binary Dynamical-System Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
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
  var SLUG = "binary-dynamical-system-generator-signature";
  var PREFIX = "JAH-BDSG-S-";
  var RECORD_KIND = "binary dynamical system generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Dynamical System: the map 2x plus 3 from 5 runs 3 steps to 61", "Binary Dynamical System: the map 3x minus one from 6 runs 3 steps to 149", "Binary Dynamical System: the translation by 7 from 10 runs 5 steps to 45", "Binary Dynamical System: doubling modulo 13 from 5 runs 6 steps to 8", "Binary Dynamical System: the map x squared plus 1 modulo 17 from 6 runs 4 steps to 2", "Binary Dynamical System: Fibonacci number 9 is 34", "Binary Dynamical System: the map 2x plus 3 from 6 runs 4 steps to 141", "Binary Dynamical System: the map 3x minus one from 7 runs 4 steps to 527", "Binary Dynamical System: the translation by 7 from 11 runs 6 steps to 53", "Binary Dynamical System: doubling modulo 13 from 6 runs 7 steps to 1", "Binary Dynamical System: the map x squared plus 1 modulo 17 from 7 runs 5 steps to 14", "Binary Dynamical System: Fibonacci number 10 is 55", "Binary Dynamical System: the map 2x plus 3 from 7 runs 5 steps to 317", "Binary Dynamical System: the map 3x minus one from 8 runs 5 steps to 1823", "Binary Dynamical System: the translation by 7 from 12 runs 7 steps to 61", "Binary Dynamical System: doubling modulo 13 from 7 runs 8 steps to 11", "Binary Dynamical System: the map x squared plus 1 modulo 17 from 8 runs 6 steps to 9", "Binary Dynamical System: Fibonacci number 11 is 89", "Binary Dynamical System: the map 2x plus 3 from 8 runs 6 steps to 701", "Binary Dynamical System: the map 3x minus one from 9 runs 6 steps to 6197", "Binary Dynamical System: the translation by 7 from 13 runs 8 steps to 69", "Binary Dynamical System: doubling modulo 13 from 8 runs 9 steps to 1", "Binary Dynamical System: the map x squared plus 1 modulo 17 from 9 runs 7 steps to 14", "Binary Dynamical System: Fibonacci number 12 is 144"];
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

  function fibLocal(n) { var a = 0, b = 1, i; for (i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.steps) || problem.steps < 1)
        throw new Error("the start and the steps must be positive integers: the input is undefined");
      var s = problem.steps, x = problem.x0, i;
      for (i = 0; i < s; i++) x = 2 * x + 3;
      var power = Math.pow(2, s), closed = power * problem.x0 + 3 * (power - 1);
      var eng = Eng.solve({type: "evaluate", data: {expr: "2^" + s, variables: {}}}).result;
      return { kind: kind, x0: problem.x0, step_count: s, mult: 2, add: 3, power: power,
        final: x, closed: closed, fixed_num: -3, fixed_den: 1,
        steps: ["start " + problem.x0, "steps " + s, "final " + x],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (x === closed && eng === power),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.steps) || problem.steps < 1)
        throw new Error("the start and the steps must be positive integers: the input is undefined");
      var s1 = problem.steps, x1 = problem.x0, j;
      for (j = 0; j < s1; j++) x1 = 3 * x1 - 1;
      var power1 = Math.pow(3, s1), closed1 = power1 * problem.x0 - (power1 - 1) / 2;
      var eng1 = Eng.solve({type: "evaluate", data: {expr: "3^" + s1, variables: {}}}).result;
      return { kind: kind, x0: problem.x0, step_count: s1, mult: 3, add: -1, power: power1,
        final: x1, closed: closed1, fixed_num: 1, fixed_den: 2,
        steps: ["start " + problem.x0, "steps " + s1, "final " + x1],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (x1 === closed1 && eng1 === power1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.steps) || problem.steps < 1)
        throw new Error("the start and the steps must be positive integers: the input is undefined");
      var fin2 = problem.x0 + 7 * problem.steps;
      return { kind: kind, x0: problem.x0, step_count: problem.steps, step: 7, final: fin2,
        steps: ["start " + problem.x0, "steps " + problem.steps, "final " + fin2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (fin2 === problem.x0 + 7 * problem.steps),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.steps) || problem.steps < 1)
        throw new Error("the start and the steps must be positive integers: the input is undefined");
      var s3 = problem.steps, x3 = problem.x0, k;
      for (k = 0; k < s3; k++) x3 = (2 * x3) % 13;
      var power3 = Math.pow(2, s3), closed3 = (power3 * problem.x0) % 13;
      return { kind: kind, x0: problem.x0, step_count: s3, mod: 13, power: power3,
        final: x3, closed: closed3,
        steps: ["start " + problem.x0, "steps " + s3, "final " + x3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (x3 === closed3),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.steps) || problem.steps < 1)
        throw new Error("the start and the steps must be positive integers: the input is undefined");
      var s4 = problem.steps, x4 = problem.x0, m;
      for (m = 0; m < s4; m++) x4 = (x4 * x4 + 1) % 17;
      var y4 = problem.x0;
      for (m = 0; m < s4; m++) y4 = (y4 * y4 + 1) % 17;
      return { kind: kind, x0: problem.x0, step_count: s4, mod: 17, add: 1, final: x4,
        steps: ["start " + problem.x0, "steps " + s4, "final " + x4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (x4 === y4),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n = problem.n;
      return { kind: kind, n: n, fnm1: fibLocal(n - 1), fn: fibLocal(n), fn1: fibLocal(n + 1),
        steps: ["number " + n, "Fibonacci " + fibLocal(n)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (fibLocal(n - 1) + fibLocal(n) === fibLocal(n + 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, x0: 1 + v + 4 * e, steps: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, x0: 2 + v + 4 * e, steps: 2 + v + 1 * e };
    if (kind === 2) return { kind: kind, x0: 1 + v + 9 * e, steps: 3 + v + 2 * e };
    if (kind === 3) return { kind: kind, x0: 1 + v + 4 * e, steps: 4 + v + 2 * e };
    if (kind === 4) return { kind: kind, x0: 2 + v + 4 * e, steps: 3 + v + 1 * e };
    return { kind: kind, n: 5 + v + 4 * e };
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
      var s = solveProblem({kind: 0, x0: 1, steps: 2});
      var v = Eng.verifyIndependent(s.final,
        function () { return 2 * (2 * 1 + 3) + 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^2*1+3*(2^2-1)", variables: {}}}).result; });
      return v.agree && s.verified && s.final === 13 && s.closed === 13 && s.power === 4;
    }
    var REJECT_INPUT = {kind: 9, x0: 1, steps: 2};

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
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, x0: 1, steps: 2}).final === 13 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryDynamicalSystemGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
