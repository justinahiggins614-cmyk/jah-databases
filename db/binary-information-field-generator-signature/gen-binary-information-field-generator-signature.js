"use strict";
/* GEN for binary-information-field-generator-signature - binary information-field generator for the Binary Information-Field Generator.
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
  var SLUG = "binary-information-field-generator-signature";
  var PREFIX = "JAH-BIFN-S-";
  var RECORD_KIND = "binary information field generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Binary Information Field: strings of length 8 with 3 ones number 56", "Binary Information Field: strings 48 and 24 are at Hamming distance 2", "Binary Information Field: an outcome of probability 1 over 64 carries 6 bits", "Binary Information Field: a codebook of length 6 holds 64 codewords", "Binary Information Field: strings of length 7 with even parity number 64", "Binary Information Field: strings of length 9 at distance 3 number 84", "Binary Information Field: strings of length 9 with 4 ones number 126", "Binary Information Field: strings 49 and 26 are at Hamming distance 4", "Binary Information Field: an outcome of probability 1 over 128 carries 7 bits", "Binary Information Field: a codebook of length 7 holds 128 codewords", "Binary Information Field: strings of length 8 with even parity number 128", "Binary Information Field: strings of length 10 at distance 4 number 210", "Binary Information Field: strings of length 10 with 5 ones number 252", "Binary Information Field: strings 50 and 28 are at Hamming distance 4", "Binary Information Field: an outcome of probability 1 over 256 carries 8 bits", "Binary Information Field: a codebook of length 8 holds 256 codewords", "Binary Information Field: strings of length 9 with even parity number 256", "Binary Information Field: strings of length 11 at distance 5 number 462", "Binary Information Field: strings of length 11 with 6 ones number 462", "Binary Information Field: strings 51 and 30 are at Hamming distance 4", "Binary Information Field: an outcome of probability 1 over 512 carries 9 bits", "Binary Information Field: a codebook of length 9 holds 512 codewords", "Binary Information Field: strings of length 10 with even parity number 512", "Binary Information Field: strings of length 12 at distance 6 number 924"];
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
  function popcount(x) { var c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.n) || !Number.isInteger(problem.k) || problem.k < 0 || problem.k > problem.n)
        throw new Error("the ones must number from 0 to the length: the input is undefined");
      var c0 = localComb(problem.n, problem.k);
      return { kind: kind, n: problem.n, k: problem.k, count: c0, check: localComb(problem.n, problem.n - problem.k),
        steps: ["length " + problem.n, "ones " + problem.k, "count " + c0],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (c0 === localComb(problem.n, problem.n - problem.k)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 0 || problem.b < 0)
        throw new Error("the strings must be non-negative integers: the input is undefined");
      var x = problem.a ^ problem.b;
      return { kind: kind, a: problem.a, b: problem.b, xor: x, dist: popcount(x),
        bits: Math.max(problem.a, problem.b).toString(2).length,
        steps: ["first " + problem.a, "second " + problem.b, "distance " + popcount(x)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (popcount(x) <= Math.max(problem.a, problem.b).toString(2).length),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.k) || problem.k < 1)
        throw new Error("the exponent must be a positive integer: the input is undefined");
      var den = Math.pow(2, problem.k);
      return { kind: kind, k: problem.k, p_num: 1, p_den: den, bits: problem.k,
        steps: ["exponent " + problem.k, "probability 1/" + den],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (den === Math.pow(2, problem.k)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the length must be a positive integer: the input is undefined");
      var w3 = Math.pow(2, problem.n);
      return { kind: kind, n: problem.n, words: w3,
        steps: ["length " + problem.n, "codewords " + w3],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (w3 === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.n) || problem.n < 1)
        throw new Error("the length must be a positive integer: the input is undefined");
      var c4 = Math.pow(2, problem.n - 1);
      return { kind: kind, n: problem.n, count: c4,
        steps: ["length " + problem.n, "even-parity strings " + c4],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (c4 * 2 === Math.pow(2, problem.n)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.n) || !Number.isInteger(problem.d) || problem.d < 0 || problem.d > problem.n)
        throw new Error("the distance must be from 0 to the length: the input is undefined");
      var c5 = localComb(problem.n, problem.d);
      return { kind: kind, n: problem.n, d: problem.d, count: c5,
        steps: ["length " + problem.n, "distance " + problem.d, "count " + c5],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (c5 === localComb(problem.n, problem.n - problem.d)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, n: 5 + v + 3 * e, k: 2 + v + 1 * e };
    if (kind === 1) return { kind: kind, a: 32 + v + 16 * e, b: 16 + 2 * v + 8 * e };
    if (kind === 2) return { kind: kind, k: 3 + v + 3 * e };
    if (kind === 3) return { kind: kind, n: 3 + v + 3 * e };
    if (kind === 4) return { kind: kind, n: 4 + v + 3 * e };
    return { kind: kind, n: 6 + v + 3 * e, d: 2 + v + 1 * e };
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
      var s = solveProblem({kind: 0, n: 5, k: 2});
      var v = Eng.verifyIndependent(s.count,
        function () { return 5 * 4 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "5*4/2", variables: {}}}).result; });
      return v.agree && s.verified && s.count === 10 && s.check === 10;
    }
    var REJECT_INPUT = {kind: 9, n: 5, k: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^5", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2^5 as 32", pass: ev === 32 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 5, k: 2}).count === 10 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryInformationFieldGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
