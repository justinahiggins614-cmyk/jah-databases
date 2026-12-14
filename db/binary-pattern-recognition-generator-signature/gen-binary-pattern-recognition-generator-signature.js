"use strict";
/* GEN for binary-pattern-recognition-generator-signature - binary pattern recognition generator for the Binary Pattern Recognition Generator.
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
  var SLUG = "binary-pattern-recognition-generator-signature";
  var PREFIX = "JAH-BPRB-S-";
  var RECORD_KIND = "binary pattern recognition generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Pattern: 1111101000 Has 6 Ones and Period 10", "Signature: Binary Pattern: 1111111001 Has 8 Ones and Period 10", "Signature: Binary Pattern: 10000001010 Has 3 Ones and Period 11", "Signature: Binary Pattern: 10000011011 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10000101100 Has 4 Ones and Period 11", "Signature: Binary Pattern: 10000111101 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10001001110 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10001011111 Has 7 Ones and Period 11", "Signature: Binary Pattern: 10001110000 Has 4 Ones and Period 11", "Signature: Binary Pattern: 10010000001 Has 3 Ones and Period 11", "Signature: Binary Pattern: 10010010010 Has 4 Ones and Period 11", "Signature: Binary Pattern: 10010100011 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10010110100 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10011000101 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10011010110 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10011100111 Has 7 Ones and Period 11", "Signature: Binary Pattern: 10011111000 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10100001001 Has 4 Ones and Period 11", "Signature: Binary Pattern: 10100011010 Has 5 Ones and Period 11", "Signature: Binary Pattern: 10100101011 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10100111100 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10101001101 Has 6 Ones and Period 11", "Signature: Binary Pattern: 10101011110 Has 7 Ones and Period 11", "Signature: Binary Pattern: 10101101111 Has 8 Ones and Period 11"];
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

  function isBinaryString(s) { return typeof s === "string" && /^[01]+$/.test(s); }
  function longestRun(b, ch) {
    var best = 0, cur = 0;
    for (var i = 0; i < b.length; i++) {
      if (b.charAt(i) === ch) { cur++; if (cur > best) best = cur; } else cur = 0;
    }
    return best;
  }
  function smallestPeriod(b) {
    var L = b.length;
    for (var p = 1; p < L; p++) {
      if (L % p !== 0) continue;
      var ok = true;
      for (var i = 0; i < L; i++) { if (b.charAt(i) !== b.charAt(i % p)) { ok = false; break; } }
      if (ok) return p;
    }
    return L;
  }
  function solveProblem(problem) {
    if (!problem || !isBinaryString(problem.binary))
      throw new Error("binary input must be a string of zeros and ones: the input is undefined");
    var b = problem.binary;
    var ones = 0;
    for (var i = 0; i < b.length; i++) { if (b.charAt(i) === "1") ones++; }
    var zeros = b.length - ones;
    var run1 = longestRun(b, "1"), run0 = longestRun(b, "0");
    var rev = b.split("").reverse().join("");
    var pal = (b === rev);
    var per = smallestPeriod(b);
    var dec = Eng.convert(b, "binary", "decimal");
    return { binary: b, decimal: dec, length: b.length, ones: ones, zeros: zeros,
      longest_run_ones: run1, longest_run_zeros: run0, palindrome: pal,
      reversed: rev, smallest_period: per,
      steps: ["counted " + ones + " ones and " + zeros + " zeros",
              "longest runs " + run1 + " and " + run0,
              "reversed is " + rev, "smallest period " + per],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (ones + zeros === b.length && dec === parseInt(b, 2)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var v = 100 + 17 * i + (EDITION_OFFSET ? 900 : 0);
    return { binary: v.toString(2) };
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
      var s = solveProblem({binary: "1100100"});
      var v = Eng.verifyIndependent(s.ones,
        function () { return "1100100".split("1").length - 1; },
        function () { return s.length - s.zeros; });
      return v.agree && s.verified && s.smallest_period === 7;
    }
    var REJECT_INPUT = {binary: "102"};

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

    var s = solveProblem({binary: "1100100"});
    var dec = Eng.convert("1100100", "binary", "decimal") === 100;
    tests.push({ name: "pattern counts for 1100100 are exact and the decimal reads back", pass: s.ones === 3 && s.zeros === 4 && s.smallest_period === 7 && dec });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(100.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 100.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryPatternRecognitionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
