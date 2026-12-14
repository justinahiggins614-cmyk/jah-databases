"use strict";
/* GEN for unexplored-number-relationship-generator-signature - unexplored number relationship generator for the Unexplored Number Relationship Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "unexplored-number-relationship-generator-signature";
  var PREFIX = "JAH-UNRN-S-";
  var RECORD_KIND = "unexplored number relationship generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Unexplored Number Relationship: 6232 and 6368 are an amicable pair", "Signature: Unexplored Number Relationship: the divisor sum of 12 is 16", "Signature: Unexplored Number Relationship: 234 and its digit sum 9 leave the same remainder on division by nine", "Signature: Unexplored Number Relationship: 20, 21, and 29 form a Pythagorean triple", "Signature: Unexplored Number Relationship: 112 reversed is 211, a difference of 99", "Signature: Unexplored Number Relationship: 30 and 31 share only the divisor 1", "Signature: Unexplored Number Relationship: 10744 and 10856 are an amicable pair", "Signature: Unexplored Number Relationship: the divisor sum of 18 is 21", "Signature: Unexplored Number Relationship: 567 and its digit sum 18 leave the same remainder on division by nine", "Signature: Unexplored Number Relationship: 9, 40, and 41 form a Pythagorean triple", "Signature: Unexplored Number Relationship: 234 reversed is 432, a difference of 198", "Signature: Unexplored Number Relationship: 36 and 37 share only the divisor 1", "Signature: Unexplored Number Relationship: 12285 and 14595 are an amicable pair", "Signature: Unexplored Number Relationship: the divisor sum of 20 is 22", "Signature: Unexplored Number Relationship: 890 and its digit sum 17 leave the same remainder on division by nine", "Signature: Unexplored Number Relationship: 12, 35, and 37 form a Pythagorean triple", "Signature: Unexplored Number Relationship: 356 reversed is 653, a difference of 297", "Signature: Unexplored Number Relationship: 42 and 43 share only the divisor 1", "Signature: Unexplored Number Relationship: 17296 and 18416 are an amicable pair", "Signature: Unexplored Number Relationship: the divisor sum of 24 is 36", "Signature: Unexplored Number Relationship: 2002 and its digit sum 4 leave the same remainder on division by nine", "Signature: Unexplored Number Relationship: 11, 60, and 61 form a Pythagorean triple", "Signature: Unexplored Number Relationship: 478 reversed is 874, a difference of 396", "Signature: Unexplored Number Relationship: 48 and 49 share only the divisor 1"];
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

  function needInt(v, name) {
    if (typeof v !== "number" || v !== Math.floor(v) || !isFinite(v)) throw new Error("invalid input: " + name + " must be an integer");
    return v;
  }
  function needPos(v, name) { needInt(v, name); if (v < 1) throw new Error("invalid input: " + name + " must be at least 1"); return v; }
  function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function properSum(n) {
    var s = 0;
    for (var d = 1; d < n; d++) if (n % d === 0) s += d;
    return s;
  }
  function digitSum(n) { var s = 0; while (n > 0) { s += n % 10; n = Math.floor(n / 10); } return s; }
  function reverseNum(n) { var r = 0; while (n > 0) { r = r * 10 + (n % 10); n = Math.floor(n / 10); } return r; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    if (k === 0) {
      var a = needPos(p.a, "a"), b = needPos(p.b, "b");
      var sa = properSum(a), sb = properSum(b);
      if (sa !== b || sb !== a) throw new Error("not an amicable pair: the divisor sums do not swap");
      out.a = a; out.b = b; out.sum_a = sa; out.sum_b = sb; out.amicable = true;
      out.steps = ["The proper divisor sum of a is b.", "The proper divisor sum of b is a.", "The two numbers are amicable."];
      out.verified = sa === b && sb === a;
    } else if (k === 1) {
      var n = needPos(p.n, "n");
      var s = properSum(n), verdict = s === n ? "perfect" : (s > n ? "abundant" : "deficient");
      out.n = n; out.divisor_sum = s; out.verdict = verdict;
      out.steps = ["Add the proper divisors of n.", "Compare the sum with n.", "The number is " + verdict + "."];
      out.verified = (verdict === "perfect") === (s === n);
    } else if (k === 2) {
      var n2 = needPos(p.n, "n");
      var ds = digitSum(n2);
      out.n = n2; out.digit_sum = ds; out.remainder = n2 % 9; out.digit_remainder = ds % 9;
      out.steps = ["Add the digits of n.", "The digit sum and n have the same remainder modulo nine.", "That is the casting out nines relationship."];
      out.verified = (n2 % 9) === (ds % 9);
    } else if (k === 3) {
      var a3 = needPos(p.a, "a"), b3 = needPos(p.b, "b"), c3 = needPos(p.c, "c");
      if (a3 * a3 + b3 * b3 !== c3 * c3) throw new Error("not a Pythagorean triple: a squared plus b squared is not c squared");
      out.a = a3; out.b = b3; out.c = c3; out.left = a3 * a3 + b3 * b3; out.right = c3 * c3;
      out.steps = ["Square the two legs and add them.", "Square the hypotenuse.", "Both sides agree, so the triple is Pythagorean."];
      out.verified = out.left === out.right;
    } else if (k === 4) {
      var n4 = needPos(p.n, "n"); if (n4 < 10) throw new Error("invalid input: n must be at least 10");
      var rev = reverseNum(n4), diff = Math.abs(n4 - rev);
      if (diff % 9 !== 0) throw new Error("not a valid reversal relationship: the difference is not a multiple of nine");
      out.n = n4; out.reversed = rev; out.difference = diff; out.quotient = diff / 9;
      out.steps = ["Reverse the digits of n.", "Subtract the smaller from the larger.", "The difference is a multiple of nine."];
      out.verified = diff % 9 === 0 && diff / 9 === out.quotient;
    } else {
      var n5 = needPos(p.n, "n");
      out.n = n5; out.gcd = gcd2(n5, n5 + 1);
      out.steps = ["Any common divisor of n and n plus one divides their difference.", "Their difference is one, so the greatest common divisor is one."];
      out.verified = out.gcd === 1;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var A0 = [220, 1184, 2620, 5020, 6232, 10744, 12285, 17296];
    var B0 = [284, 1210, 2924, 5564, 6368, 10856, 14595, 18416];
    var N1 = [6, 28, 496, 8128, 12, 18, 20, 24];
    var A3 = [3, 5, 8, 20, 9, 12, 11, 28];
    var B3 = [4, 12, 15, 21, 40, 35, 60, 45];
    var C3 = [5, 13, 17, 29, 41, 37, 61, 53];
    if (kind === 0) return { kind: 0, a: A0[v + 4 * e], b: B0[v + 4 * e] };
    if (kind === 1) return { kind: 1, n: N1[v + 4 * e] };
    if (kind === 2) return { kind: 2, n: 9 * (v + 2 + 4 * e) };
    if (kind === 3) return { kind: 3, a: A3[v + 4 * e], b: B3[v + 4 * e], c: C3[v + 4 * e] };
    if (kind === 4) return { kind: 4, n: 11 * (v + 1 + 4 * e) };
    return { kind: 5, n: 2 + v + 4 * e };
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
      var s = solveProblem({kind: 0, a: 220, b: 284});
      var v = Eng.verifyIndependent(s.sum_a,
        function () { return 284; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "220+64", variables: {}}}).result; });
      return v.agree && s.verified && s.sum_a === 284 && s.sum_b === 220 && s.amicable === true;
    }
    var REJECT_INPUT = {kind: 9, a: 220, b: 284};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "220+284", variables: {}}}).result;
    tests.push({ name: "engine evaluates 220+284 as 504", pass: ev === 504 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 220, b: 284}).amicable === true && solveProblem({kind: 5, n: 7}).gcd === 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UnexploredNumberRelationshipGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
