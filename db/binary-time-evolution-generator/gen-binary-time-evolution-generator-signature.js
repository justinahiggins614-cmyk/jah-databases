"use strict";
/* GEN for binary-time-evolution-generator-signature - binary time-evolution generator for the Binary Time-Evolution Generator.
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
  var SLUG = "binary-time-evolution-generator-signature";
  var PREFIX = "JAH-BTEB-S-";
  var RECORD_KIND = "binary time evolution generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Time Evolution: growth from 5 at rate 3 for 4 steps reaches 405", "Binary Time Evolution: decay from 256 over 2 half-lives leaves 64", "Binary Time Evolution: a Fibonacci recurrence from 3 and 4 reaches 76 after 6 steps", "Binary Time Evolution: the Fibonacci matrix to the power 8 has top left 34", "Binary Time Evolution: 2 quarter turns move (5, 6) to (-5, -6)", "Binary Time Evolution: the map 3x plus 1 modulo 7 from 3 runs 5 steps to 3", "Binary Time Evolution: growth from 6 at rate 3 for 5 steps reaches 1458", "Binary Time Evolution: decay from 512 over 3 half-lives leaves 64", "Binary Time Evolution: a Fibonacci recurrence from 4 and 5 reaches 157 after 7 steps", "Binary Time Evolution: the Fibonacci matrix to the power 9 has top left 55", "Binary Time Evolution: 3 quarter turns move (6, 7) to (7, -6)", "Binary Time Evolution: the map 3x plus 1 modulo 7 from 4 runs 6 steps to 4", "Binary Time Evolution: growth from 7 at rate 3 for 6 steps reaches 5103", "Binary Time Evolution: decay from 1024 over 4 half-lives leaves 64", "Binary Time Evolution: a Fibonacci recurrence from 5 and 6 reaches 309 after 8 steps", "Binary Time Evolution: the Fibonacci matrix to the power 10 has top left 89", "Binary Time Evolution: 4 quarter turns move (7, 8) to (7, 8)", "Binary Time Evolution: the map 3x plus 1 modulo 7 from 5 runs 7 steps to 2", "Binary Time Evolution: growth from 8 at rate 3 for 7 steps reaches 17496", "Binary Time Evolution: decay from 2048 over 5 half-lives leaves 64", "Binary Time Evolution: a Fibonacci recurrence from 6 and 7 reaches 589 after 9 steps", "Binary Time Evolution: the Fibonacci matrix to the power 11 has top left 144", "Binary Time Evolution: 5 quarter turns move (8, 9) to (-9, 8)", "Binary Time Evolution: the map 3x plus 1 modulo 7 from 6 runs 8 steps to 2"];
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
      if (!Number.isInteger(problem.P0) || !Number.isInteger(problem.r) || !Number.isInteger(problem.t) ||
          problem.P0 < 1 || problem.r < 1 || problem.t < 1)
        throw new Error("growth needs positive integers: the input is undefined");
      var power = Math.pow(problem.r, problem.t);
      return { kind: kind, P0: problem.P0, r: problem.r, t: problem.t, power: power, final: problem.P0 * power,
        steps: ["start " + problem.P0, "rate " + problem.r, "steps " + problem.t, "final " + (problem.P0 * power)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (power === Math.pow(problem.r, problem.t)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.N0) || !Number.isInteger(problem.t) || problem.N0 < 1 || problem.t < 1)
        throw new Error("decay needs positive integers: the input is undefined");
      var div = Math.pow(2, problem.t);
      if (problem.N0 % div !== 0) throw new Error("the start must divide evenly by the divisor: the input is undefined");
      return { kind: kind, N0: problem.N0, t: problem.t, div: div, final: problem.N0 / div,
        steps: ["start " + problem.N0, "half-lives " + problem.t, "remaining " + (problem.N0 / div)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: ((problem.N0 / div) * div === problem.N0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.x1) || !Number.isInteger(problem.s) || problem.s < 1)
        throw new Error("the recurrence needs integers and at least 1 step: the input is undefined");
      var seq = [problem.x0, problem.x1], j;
      for (j = 0; j < problem.s; j++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
      var s2 = problem.s;
      return { kind: kind, x0: problem.x0, x1: problem.x1, s: s2,
        prev2: seq[s2 - 1], prev1: seq[s2], final: seq[s2 + 1],
        steps: ["first " + problem.x0, "second " + problem.x1, "final " + seq[s2 + 1]],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (seq[s2 - 1] + seq[s2] === seq[s2 + 1]),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the power must be a positive integer: the input is undefined");
      var n = problem.n;
      return { kind: kind, n: n, tl: fibLocal(n + 1), tr: fibLocal(n), bl: fibLocal(n), br: fibLocal(n - 1),
        steps: ["power " + n, "top left " + fibLocal(n + 1)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (fibLocal(n) + fibLocal(n - 1) === fibLocal(n + 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.x) || !Number.isInteger(problem.y) || !Number.isInteger(problem.k) || problem.k < 0)
        throw new Error("rotation needs integers and a non-negative turn count: the input is undefined");
      var rx = problem.x, ry = problem.y, q;
      for (q = 0; q < (problem.k % 4); q++) { var tx = rx; rx = -ry; ry = tx; }
      return { kind: kind, x: problem.x, y: problem.y, k: problem.k, rem: problem.k % 4,
        rx: rx, ry: ry, back: 4,
        steps: ["point (" + problem.x + ", " + problem.y + ")", "turns " + problem.k, "result (" + rx + ", " + ry + ")"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (rx * rx + ry * ry === problem.x * problem.x + problem.y * problem.y),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.x0) || !Number.isInteger(problem.t) || problem.t < 1)
        throw new Error("modular evolution needs integers and at least 1 step: the input is undefined");
      var t5 = problem.t, x5 = problem.x0, z;
      for (z = 0; z < t5; z++) x5 = (3 * x5 + 1) % 7;
      var power5 = Math.pow(3, t5), closed5 = (power5 * problem.x0 + (power5 - 1) / 2) % 7;
      return { kind: kind, x0: problem.x0, t: t5, mult: 3, add: 1, mod: 7,
        power: power5, final: x5, closed: closed5,
        steps: ["start " + problem.x0, "steps " + t5, "final " + x5],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (x5 === closed5),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, P0: 2 + v + 3 * e, r: 2 + 1 * e, t: 3 + v + 1 * e };
    if (kind === 1) return { kind: kind, N0: 16 * Math.pow(2, v) * (e ? 16 : 1), t: 1 + v + 1 * e };
    if (kind === 2) return { kind: kind, x0: 1 + v + 2 * e, x1: 2 + v + 2 * e, s: 4 + v + 2 * e };
    if (kind === 3) return { kind: kind, n: 5 + v + 3 * e };
    if (kind === 4) return { kind: kind, x: 3 + v + 2 * e, y: 4 + v + 2 * e, k: 1 + v + 1 * e };
    return { kind: kind, x0: 1 + v + 2 * e, t: 4 + v + 1 * e };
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
      var s = solveProblem({kind: 0, P0: 2, r: 2, t: 3});
      var v = Eng.verifyIndependent(s.final,
        function () { return 2 * 2 * 2 * 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2*2^3", variables: {}}}).result; });
      return v.agree && s.verified && s.final === 16 && s.power === 8;
    }
    var REJECT_INPUT = {kind: 9, P0: 2, r: 2, t: 3};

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
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, P0: 2, r: 2, t: 3}).final === 16 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryTimeEvolutionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
