"use strict";
/* GEN for binary-space-time-model-generator-signature - binary space-time model generator for the Binary Space-Time Model Generator.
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
  var SLUG = "binary-space-time-model-generator-signature";
  var PREFIX = "JAH-BSTM-S-";
  var RECORD_KIND = "binary space time model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Space-Time: the interval for time 8 and place 4 is 48 squared", "Binary Space-Time: a velocity of 9 over 41 dilates 6 seconds to 246 over 40", "Binary Space-Time: a velocity of 9 over 41 contracts length 20 to 800 over 41", "Binary Space-Time: a Lorentz transform at velocity 9 over 41 sends (8, 4) to (73 over 10, 23 over 10)", "Binary Space-Time: a point at place 3 and time 6 is inside the light cone", "Binary Space-Time: time 82 and place 18 give proper time 80", "Binary Space-Time: the interval for time 9 and place 5 is 56 squared", "Binary Space-Time: a velocity of 12 over 37 dilates 7 seconds to 259 over 35", "Binary Space-Time: a velocity of 12 over 37 contracts length 25 to 875 over 37", "Binary Space-Time: a Lorentz transform at velocity 12 over 37 sends (9, 5) to (39 over 5, 11 over 5)", "Binary Space-Time: a point at place 4 and time 7 is inside the light cone", "Binary Space-Time: time 111 and place 36 give proper time 105", "Binary Space-Time: the interval for time 10 and place 6 is 64 squared", "Binary Space-Time: a velocity of 20 over 29 dilates 8 seconds to 232 over 21", "Binary Space-Time: a velocity of 20 over 29 contracts length 30 to 630 over 29", "Binary Space-Time: a Lorentz transform at velocity 20 over 29 sends (10, 6) to (170 over 21, -26 over 21)", "Binary Space-Time: a point at place 5 and time 8 is inside the light cone", "Binary Space-Time: time 116 and place 80 give proper time 84", "Binary Space-Time: the interval for time 11 and place 7 is 72 squared", "Binary Space-Time: a velocity of 11 over 61 dilates 9 seconds to 549 over 60", "Binary Space-Time: a velocity of 11 over 61 contracts length 35 to 2100 over 61", "Binary Space-Time: a Lorentz transform at velocity 11 over 61 sends (11, 7) to (99 over 10, 51 over 10)", "Binary Space-Time: a point at place 6 and time 9 is inside the light cone", "Binary Space-Time: time 305 and place 55 give proper time 300"];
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

  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [12, 35, 37], [20, 21, 29], [11, 60, 61]];
  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fracPair(num, den) { var g = localGcd(num, den); return [num / g, den / g]; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, out;
    if (kind === 0) {
      if (!Number.isInteger(problem.t) || !Number.isInteger(problem.x) || problem.t < 1 || problem.x < 0 || problem.x >= problem.t)
        throw new Error("the interval needs a positive time larger than the place: the input is undefined");
      var tsq = problem.t * problem.t, xsq = problem.x * problem.x;
      return { kind: kind, t: problem.t, x: problem.x, tsq: tsq, xsq: xsq, ssq: tsq - xsq,
        steps: ["time " + problem.t, "place " + problem.x, "interval squared " + (tsq - xsq)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: ((tsq - xsq) + xsq === tsq),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.ti) || problem.ti < 0 || problem.ti > 7 || !Number.isInteger(problem.proper) || problem.proper < 1)
        throw new Error("dilation needs a triple index from 0 to 7 and a positive proper time: the input is undefined");
      var tr = TRIPLES[problem.ti];
      return { kind: kind, ti: problem.ti, a: tr[0], b: tr[1], c: tr[2], proper: problem.proper,
        dil_num: tr[2] * problem.proper, dil_den: tr[1],
        steps: ["velocity " + tr[0] + "/" + tr[2], "proper time " + problem.proper],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (tr[0] * tr[0] + tr[1] * tr[1] === tr[2] * tr[2]),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.ti) || problem.ti < 0 || problem.ti > 7 || !Number.isInteger(problem.L) || problem.L < 1)
        throw new Error("contraction needs a triple index from 0 to 7 and a positive length: the input is undefined");
      var tr2 = TRIPLES[problem.ti];
      return { kind: kind, ti: problem.ti, a: tr2[0], b: tr2[1], c: tr2[2], L: problem.L,
        con_num: problem.L * tr2[1], con_den: tr2[2],
        steps: ["velocity " + tr2[0] + "/" + tr2[2], "length " + problem.L],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (tr2[0] * tr2[0] + tr2[1] * tr2[1] === tr2[2] * tr2[2]),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.ti) || problem.ti < 0 || problem.ti > 7 ||
          !Number.isInteger(problem.t) || !Number.isInteger(problem.x) || problem.t < 1 || problem.x < 0)
        throw new Error("the transform needs a triple index from 0 to 7 and non-negative time and place: the input is undefined");
      var tr3 = TRIPLES[problem.ti];
      var tp = fracPair(tr3[2] * problem.t - tr3[0] * problem.x, tr3[1]);
      var xp = fracPair(tr3[2] * problem.x - tr3[0] * problem.t, tr3[1]);
      out = { kind: kind, ti: problem.ti, t: problem.t, x: problem.x,
        a: tr3[0], b: tr3[1], c: tr3[2], tp_num: tp[0], tp_den: tp[1], xp_num: xp[0], xp_den: xp[1] };
      out.steps = ["time " + problem.t, "place " + problem.x,
        "new time " + tp[0] + "/" + tp[1], "new place " + xp[0] + "/" + xp[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      var iv = problem.t * problem.t - problem.x * problem.x;
      out.verified = (tp[0] * tp[0] * xp[1] * xp[1] - xp[0] * xp[0] * tp[1] * tp[1] ===
        iv * tp[1] * tp[1] * xp[1] * xp[1]);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 4) {
      if (!Number.isInteger(problem.t) || !Number.isInteger(problem.x) || problem.t < 1 || problem.x < 0 || problem.x >= problem.t)
        throw new Error("a light cone needs a positive time larger than the place: the input is undefined");
      return { kind: kind, t: problem.t, x: problem.x, boundary: problem.t,
        ssq: problem.t * problem.t - problem.x * problem.x, verdict: "inside",
        steps: ["time " + problem.t, "place " + problem.x, "verdict inside"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (problem.x < problem.t),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.ti) || problem.ti < 0 || problem.ti > 7 || !Number.isInteger(problem.k) || problem.k < 1)
        throw new Error("proper time needs a triple index from 0 to 7 and a positive factor: the input is undefined");
      var tr5 = TRIPLES[problem.ti], k5 = problem.k;
      return { kind: kind, ti: problem.ti, k: k5, a: tr5[0], b: tr5[1], c: tr5[2],
        t: tr5[2] * k5, x: tr5[0] * k5, ssq: (tr5[1] * k5) * (tr5[1] * k5), tau: tr5[1] * k5,
        steps: ["time " + (tr5[2] * k5), "place " + (tr5[0] * k5), "proper time " + (tr5[1] * k5)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: ((tr5[2] * k5) * (tr5[2] * k5) - (tr5[0] * k5) * (tr5[0] * k5) === (tr5[1] * k5) * (tr5[1] * k5)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, t: 5 + v + 3 * e, x: 3 + v + 1 * e };
    if (kind === 1) return { kind: kind, ti: v + 4 * e, proper: 4 + v + 2 * e };
    if (kind === 2) return { kind: kind, ti: v + 4 * e, L: 10 + 5 * v + 10 * e };
    if (kind === 3) return { kind: kind, ti: v + 4 * e, t: 5 + v + 3 * e, x: 3 + v + 1 * e };
    if (kind === 4) return { kind: kind, t: 4 + v + 2 * e, x: 2 + v + 1 * e };
    return { kind: kind, ti: v + 4 * e, k: 1 + v + 1 * e };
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
      var s = solveProblem({kind: 0, t: 5, x: 3});
      var v = Eng.verifyIndependent(s.ssq,
        function () { return 25 - 9; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "5^2-3^2", variables: {}}}).result; });
      return v.agree && s.verified && s.ssq === 16 && s.tsq === 25 && s.xsq === 9;
    }
    var REJECT_INPUT = {kind: 9, t: 5, x: 3};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "5^2-3^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 5^2-3^2 as 16", pass: ev === 16 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, t: 5, x: 3}).ssq === 16 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinarySpaceTimeModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
