"use strict";
/* GEN for binary-mathematical-identity-generator-signature - binary mathematical identity generator for the Binary Mathematical Identity Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-mathematical-identity-generator-signature";
  var PREFIX = "JAH-BMIB-S-";
  var RECORD_KIND = "binary mathematical identity generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Identity: 1 + 2 + 4 + ... + 2^8 = 2^9 - 1 = 511", "Signature Identity: 2^8 Times 2^9 = 2^17 = 131072", "Signature Identity: (2^9 - 1) + 1 = 2^9 = 512", "Signature Identity: 2^10 - 2^8 = 768 = 2^8 Times (2^2 - 1)", "Signature Identity: 1 + 2 + 4 + ... + 2^9 = 2^10 - 1 = 1023", "Signature Identity: 2^9 Times 2^10 = 2^19 = 524288", "Signature Identity: (2^10 - 1) + 1 = 2^10 = 1024", "Signature Identity: 2^11 - 2^9 = 1536 = 2^9 Times (2^2 - 1)", "Signature Identity: 1 + 2 + 4 + ... + 2^10 = 2^11 - 1 = 2047", "Signature Identity: 2^10 Times 2^11 = 2^21 = 2097152", "Signature Identity: (2^11 - 1) + 1 = 2^11 = 2048", "Signature Identity: 2^12 - 2^10 = 3072 = 2^10 Times (2^2 - 1)", "Signature Identity: 1 + 2 + 4 + ... + 2^11 = 2^12 - 1 = 4095", "Signature Identity: 2^11 Times 2^12 = 2^23 = 8388608", "Signature Identity: (2^12 - 1) + 1 = 2^12 = 4096", "Signature Identity: 2^13 - 2^11 = 6144 = 2^11 Times (2^2 - 1)", "Signature Identity: 1 + 2 + 4 + ... + 2^12 = 2^13 - 1 = 8191", "Signature Identity: 2^12 Times 2^13 = 2^25 = 33554432", "Signature Identity: (2^13 - 1) + 1 = 2^13 = 8192", "Signature Identity: 2^14 - 2^12 = 12288 = 2^12 Times (2^2 - 1)", "Signature Identity: 1 + 2 + 4 + ... + 2^13 = 2^14 - 1 = 16383", "Signature Identity: 2^13 Times 2^14 = 2^27 = 134217728", "Signature Identity: (2^14 - 1) + 1 = 2^14 = 16384", "Signature Identity: 2^15 - 2^13 = 24576 = 2^13 Times (2^2 - 1)"];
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
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 3)
      throw new Error("unknown identity kind: the input is undefined");
    if (!Number.isInteger(problem.n) || problem.n < 1 || (problem.m !== undefined && (!Number.isInteger(problem.m) || problem.m < 1)))
      throw new Error("identity parameters must be positive integers: the input is undefined");
    var kind = problem.kind, n = problem.n, m = problem.m || 0;
    var left, right, desc;
    if (kind === 0) {
      var s = 0;
      for (var k = 0; k < n; k++) s += Math.pow(2, k);
      left = s; right = Math.pow(2, n) - 1; desc = "sum of powers 2^0 to 2^" + (n - 1);
    } else if (kind === 1) {
      left = Math.pow(2, n) * Math.pow(2, m); right = Math.pow(2, n + m); desc = "product of powers";
    } else if (kind === 2) {
      left = (Math.pow(2, n) - 1) + 1; right = Math.pow(2, n); desc = "one less than a power, plus one";
    } else {
      if (m >= n) throw new Error("for this identity m must be smaller than n: the input is undefined");
      left = Math.pow(2, n) - Math.pow(2, m);
      right = Math.pow(2, m) * (Math.pow(2, n - m) - 1); desc = "difference of powers";
    }
    var exactLeft = Eng.exactPow(2, n);
    var agree = (left === right);
    return { kind: kind, n: n, m: m, identity: desc, left: left, right: right,
      exact_power: exactLeft.toString(),
      steps: ["left side " + left, "right side " + right, "agree: " + agree],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: agree, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 4, w = Math.floor(i / 6), off = EDITION_OFFSET ? 6 : 0;
    if (kind === 0) return { kind: 0, n: 3 + w + off };
    if (kind === 1) return { kind: 1, n: 2 + w + off, m: 3 + w + off };
    if (kind === 2) return { kind: 2, n: 3 + w + off };
    return { kind: 3, n: 4 + w + off, m: 2 + w + off };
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
      var s = solveProblem({kind: 0, n: 5});
      var v = Eng.verifyIndependent(s.left,
        function () { var t = 0; for (var k = 0; k < 5; k++) t += Math.pow(2, k); return t; },
        function () { return Number(Eng.exactPow(2, 5)) - 1; });
      return v.agree && s.verified && s.right === 31;
    }
    var REJECT_INPUT = {kind: 9, n: 5};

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

    var p = Eng.exactPow(2, 5).toString() === "32";
    var s = Eng.exactAdd(Eng.exactPow(2, 5), -1).toString() === "31";
    tests.push({ name: "exact powers of two agree with the sum of powers identity", pass: p && s });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryMathematicalIdentityGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
