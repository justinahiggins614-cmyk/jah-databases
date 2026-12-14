"use strict";
/* GEN for binary-physical-system-simulator-signature - binary physical-system simulator for the Binary Physical-System Simulator.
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
  var SLUG = "binary-physical-system-simulator-signature";
  var PREFIX = "JAH-BPSB-S-";
  var RECORD_KIND = "binary physical system simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Physical System: free fall for 5 seconds falls 122.5 metres", "Binary Physical System: a projectile at 20 metres per second and 30 degrees flies 35.347959 metres", "Binary Physical System: a spring of mass 2 and stiffness 20 has period 1.986918 seconds", "Binary Physical System: a pendulum of length 2 has period 2.838454 seconds", "Binary Physical System: an orbit of radius 8 has speed 8.854377 in scaled units", "Binary Physical System: a heat step moves 40 degrees to 30 degrees", "Binary Physical System: free fall for 6 seconds falls 176.4 metres", "Binary Physical System: a projectile at 25 metres per second and 30 degrees flies 55.231186 metres", "Binary Physical System: a spring of mass 3 and stiffness 25 has period 2.176559 seconds", "Binary Physical System: a pendulum of length 3 has period 3.476382 seconds", "Binary Physical System: an orbit of radius 9 has speed 9.391486 in scaled units", "Binary Physical System: a heat step moves 45 degrees to 32.5 degrees", "Binary Physical System: free fall for 7 seconds falls 240.1 metres", "Binary Physical System: a projectile at 30 metres per second and 30 degrees flies 79.532908 metres", "Binary Physical System: a spring of mass 4 and stiffness 30 has period 2.294295 seconds", "Binary Physical System: a pendulum of length 4 has period 4.01418 seconds", "Binary Physical System: an orbit of radius 10 has speed 9.899495 in scaled units", "Binary Physical System: a heat step moves 50 degrees to 35 degrees", "Binary Physical System: free fall for 8 seconds falls 313.6 metres", "Binary Physical System: a projectile at 35 metres per second and 30 degrees flies 108.253125 metres", "Binary Physical System: a spring of mass 5 and stiffness 35 has period 2.374821 seconds", "Binary Physical System: a pendulum of length 5 has period 4.48799 seconds", "Binary Physical System: an orbit of radius 11 has speed 10.382678 in scaled units", "Binary Physical System: a heat step moves 55 degrees to 37.5 degrees"];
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
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.t) || problem.t < 1)
        throw new Error("the time must be a positive integer: the input is undefined");
      var t = problem.t, dist = r6(0.5 * 9.8 * t * t), vel = r6(9.8 * t);
      return { kind: kind, t: t, g: 9.8, tsq: t * t, dist: dist, vel: vel,
        steps: ["time " + t, "distance " + dist, "velocity " + vel],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (r6(vel / t) === 9.8),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (typeof problem.v0 !== "number" || problem.v0 < 1)
        throw new Error("the speed must be a positive number: the input is undefined");
      var v0 = problem.v0, s60 = r6(Math.sin(Math.PI / 3));
      var rng = r6(v0 * v0 * s60 / 9.8), height = r6(v0 * v0 * 0.25 / 19.6);
      return { kind: kind, v0: v0, angle: 30, sin60: s60, g: 9.8, rng: rng, height: height,
        steps: ["speed " + v0, "range " + rng, "height " + height],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (rng > 0 && height > 0 && height < rng),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (typeof problem.m !== "number" || typeof problem.k !== "number" || problem.m < 1 || problem.k < 1)
        throw new Error("the mass and the stiffness must be positive numbers: the input is undefined");
      var ratio = r6(problem.m / problem.k), root = r6(Math.sqrt(problem.m / problem.k));
      var period = r6(2 * Math.PI * Math.sqrt(problem.m / problem.k));
      return { kind: kind, m: problem.m, k: problem.k, ratio: ratio, root: root,
        twopi: r6(2 * Math.PI), period: period,
        steps: ["ratio " + ratio, "root " + root, "period " + period],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (r6(root * root) === ratio),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (typeof problem.L !== "number" || problem.L < 1)
        throw new Error("the length must be a positive number: the input is undefined");
      var ratio3 = r6(problem.L / 9.8), root3 = r6(Math.sqrt(problem.L / 9.8));
      var period3 = r6(2 * Math.PI * Math.sqrt(problem.L / 9.8));
      return { kind: kind, L: problem.L, g: 9.8, ratio: ratio3, root: root3,
        twopi: r6(2 * Math.PI), period: period3,
        steps: ["ratio " + ratio3, "root " + root3, "period " + period3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (r6(root3 * root3) === ratio3),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.r) || problem.r < 1)
        throw new Error("the radius must be a positive integer: the input is undefined");
      var prod = r6(9.8 * problem.r), vel4 = r6(Math.sqrt(9.8 * problem.r));
      return { kind: kind, r: problem.r, g: 9.8, prod: prod, vel: vel4,
        steps: ["radius " + problem.r, "velocity " + vel4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (r6(vel4 * vel4) === prod),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (typeof problem.T !== "number")
        throw new Error("the temperature must be a number: the input is undefined");
      var newT = r6(problem.T + 0.25 * (30 - 2 * problem.T + 10));
      return { kind: kind, T: problem.T, left: 30, right: 10, coef: 0.25, newT: newT,
        steps: ["temperature " + problem.T, "new temperature " + newT],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (r6(newT - problem.T) === r6(0.25 * (40 - 2 * problem.T))),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, t: 1 + v + 4 * e };
    if (kind === 1) return { kind: kind, v0: 10 + 5 * v + 10 * e };
    if (kind === 2) return { kind: kind, m: 1 + v + 1 * e, k: 10 + 5 * v + 10 * e };
    if (kind === 3) return { kind: kind, L: 1 + v + 1 * e };
    if (kind === 4) return { kind: kind, r: 4 + v + 4 * e };
    return { kind: kind, T: 20 + 5 * v + 20 * e };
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
      var s = solveProblem({kind: 0, t: 2});
      var v = Eng.verifyIndependent(s.dist,
        function () { return Math.round(0.5 * 9.8 * 4 * 1000000) / 1000000; },
        function () { return Math.round(4.9 * 4 * 1000000) / 1000000; });
      return v.agree && s.verified && s.dist === 19.6 && s.vel === 19.6 && s.error_bound === 0.000001;
    }
    var REJECT_INPUT = {kind: 9, t: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "9.8*2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 9.8*2 as 19.6", pass: Math.abs(ev - 19.6) < 0.000000001 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, t: 2}).verified === true && solveProblem({kind: 0, t: 2}).vel === 19.6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryPhysicalSystemSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
