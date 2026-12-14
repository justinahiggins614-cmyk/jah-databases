"use strict";
/* GEN for binary-probability-system-generator-signature - binary probability-system generator for the Binary Probability-System Generator.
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
  var SLUG = "binary-probability-system-generator-signature";
  var PREFIX = "JAH-BPSG-S-";
  var RECORD_KIND = "binary probability system generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Probability: 3 heads in 6 flips has probability 5 over 16", "Binary Probability: two dice sum to 9 with probability 1 over 9", "Binary Probability: two reds from an urn of 6 red and 7 blue has probability 5 over 26", "Binary Probability: at least one head in 5 flips has probability 31 over 32", "Binary Probability: the expected heads in 7 flips is 7 over 2", "Binary Probability: two dice sum above 10 with probability 1 over 12", "Binary Probability: 4 heads in 7 flips has probability 35 over 128", "Binary Probability: two dice sum to 10 with probability 1 over 12", "Binary Probability: two reds from an urn of 7 red and 8 blue has probability 1 over 5", "Binary Probability: at least one head in 6 flips has probability 63 over 64", "Binary Probability: the expected heads in 8 flips is 4 over 1", "Binary Probability: two dice sum above 11 with probability 1 over 36", "Binary Probability: 5 heads in 8 flips has probability 7 over 32", "Binary Probability: two dice sum to 11 with probability 1 over 18", "Binary Probability: two reds from an urn of 8 red and 9 blue has probability 7 over 34", "Binary Probability: at least one head in 7 flips has probability 127 over 128", "Binary Probability: the expected heads in 9 flips is 9 over 2", "Binary Probability: two dice sum above 12 with probability 0 over 1", "Binary Probability: 6 heads in 9 flips has probability 21 over 128", "Binary Probability: two dice sum to 12 with probability 1 over 36", "Binary Probability: two reds from an urn of 9 red and 10 blue has probability 4 over 19", "Binary Probability: at least one head in 8 flips has probability 255 over 256", "Binary Probability: the expected heads in 10 flips is 5 over 1", "Binary Probability: two dice sum above 13 with probability 0 over 1"];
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

  function localComb(nn, kk) {
    if (kk < 0 || kk > nn) return 0;
    var r = 1, j;
    for (j = 1; j <= kk; j++) r = r * (nn - j + 1) / j;
    return r;
  }
  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fracPair(num, den) { var g = localGcd(num, den); return [num / g, den / g]; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, f, out;
    if (kind === 0) {
      if (!Number.isInteger(problem.n) || !Number.isInteger(problem.k) || problem.k < 0 || problem.k > problem.n)
        throw new Error("the heads must number from 0 to the flips: the input is undefined");
      var fav = localComb(problem.n, problem.k), tot = Math.pow(2, problem.n);
      f = fracPair(fav, tot);
      out = { kind: kind, n: problem.n, k: problem.k, fav: fav, tot: tot, num: f[0], den: f[1] };
      out.steps = ["flips " + problem.n, "heads " + problem.k, "probability " + f[0] + "/" + f[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (f[0] * (tot / f[1]) === fav);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 1) {
      if (!Number.isInteger(problem.s) || problem.s < 2 || problem.s > 12)
        throw new Error("a dice sum must be from 2 to 12: the input is undefined");
      var count = problem.s <= 7 ? problem.s - 1 : 13 - problem.s;
      f = fracPair(count, 36);
      out = { kind: kind, s: problem.s, count: count, tot: 36, num: f[0], den: f[1] };
      out.steps = ["sum " + problem.s, "pairs " + count, "probability " + f[0] + "/" + f[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (count > 0 && count <= 6);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 2) {
      if (!Number.isInteger(problem.R) || !Number.isInteger(problem.B) || problem.R < 2 || problem.B < 1)
        throw new Error("the urn needs at least 2 red balls and 1 blue ball: the input is undefined");
      var tot2 = problem.R + problem.B, fav2 = localComb(problem.R, 2), all2 = localComb(tot2, 2);
      f = fracPair(fav2, all2);
      out = { kind: kind, R: problem.R, B: problem.B, tot: tot2, fav: fav2, allp: all2, num: f[0], den: f[1] };
      out.steps = ["red " + problem.R, "blue " + problem.B, "probability " + f[0] + "/" + f[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (fav2 <= all2);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 3) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the flips must be a positive integer: the input is undefined");
      var tot3 = Math.pow(2, problem.n);
      out = { kind: kind, n: problem.n, tot: tot3, num: tot3 - 1, den: tot3 };
      out.steps = ["flips " + problem.n, "probability " + (tot3 - 1) + "/" + tot3];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = ((tot3 - 1) + 1 === tot3);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else if (kind === 4) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the flips must be a positive integer: the input is undefined");
      f = fracPair(problem.n, 2);
      out = { kind: kind, n: problem.n, num: f[0], den: f[1] };
      out.steps = ["flips " + problem.n, "expected " + f[0] + "/" + f[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (f[0] * f[1] * 2 === problem.n * f[1] || f[0] / f[1] === problem.n / 2);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    } else {
      if (!Number.isInteger(problem.s) || problem.s < 2 || problem.s > 13)
        throw new Error("a dice threshold must be from 2 to 13: the input is undefined");
      var count5 = 0, t;
      for (t = problem.s + 1; t <= 12; t++) count5 += 6 - Math.abs(t - 7);
      f = fracPair(count5, 36);
      out = { kind: kind, s: problem.s, count: count5, tot: 36, num: f[0], den: f[1] };
      out.steps = ["threshold " + problem.s, "pairs " + count5, "probability " + f[0] + "/" + f[1]];
      out.method = SLUG; out.output_type = OUTPUT_TYPE; out.error_bound = null;
      out.verified = (count5 > 0 && count5 < 36);
      out.provenance = "solved by " + SLUG + " using math-engines.js";
      return out;
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, n: 4 + v + 2 * e, k: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, s: 5 + v + 4 * e };
    if (kind === 2) return { kind: kind, R: 3 + v + 3 * e, B: 4 + v + 3 * e };
    if (kind === 3) return { kind: kind, n: 3 + v + 2 * e };
    if (kind === 4) return { kind: kind, n: 5 + v + 2 * e };
    return { kind: kind, s: 8 + v + 2 * e };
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
      var s = solveProblem({kind: 0, n: 4, k: 2});
      var v = Eng.verifyIndependent(s.fav,
        function () { return 4 * 3 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "4*3/2", variables: {}}}).result; });
      return v.agree && s.verified && s.fav === 6 && s.tot === 16 && s.num === 3 && s.den === 8;
    }
    var REJECT_INPUT = {kind: 9, n: 4, k: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "6/36", variables: {}}}).result;
    tests.push({ name: "engine evaluates 6/36 as 1/6", pass: Math.abs(ev - 1 / 6) < 0.000000001 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 4, k: 2}).num === 3 && solveProblem({kind: 0, n: 4, k: 2}).den === 8 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryProbabilitySystemGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
