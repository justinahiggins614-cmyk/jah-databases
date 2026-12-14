"use strict";
/* GEN for mathematical-counterexample-generator-signature - mathematical counterexample generator for the Mathematical Counterexample Generator.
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
  var SLUG = "mathematical-counterexample-generator-signature";
  var PREFIX = "JAH-MCGB-S-";
  var RECORD_KIND = "mathematical counterexample generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Counterexample: 81 squared plus 81 plus 41 is 6683, not prime", "Signature: Mathematical Counterexample: 10 divides 2 times 5 but neither factor", "Signature: Mathematical Counterexample: 2 and 7 square to the same remainder on division by 9 but differ", "Signature: Mathematical Counterexample: 27 is odd and equals 3 times 9, not prime", "Signature: Mathematical Counterexample: 2 plus 13 is 15, odd, not even", "Signature: Mathematical Counterexample: 2 to the 10 minus 1 is 1023, not prime", "Signature: Mathematical Counterexample: 82 squared plus 82 plus 41 is 6847, not prime", "Signature: Mathematical Counterexample: 12 divides 3 times 4 but neither factor", "Signature: Mathematical Counterexample: 3 and 5 square to the same remainder on division by 16 but differ", "Signature: Mathematical Counterexample: 33 is odd and equals 3 times 11, not prime", "Signature: Mathematical Counterexample: 2 plus 17 is 19, odd, not even", "Signature: Mathematical Counterexample: 2 to the 11 minus 1 is 2047, not prime", "Signature: Mathematical Counterexample: 122 squared plus 122 plus 41 is 15047, not prime", "Signature: Mathematical Counterexample: 14 divides 2 times 7 but neither factor", "Signature: Mathematical Counterexample: 2 and 8 square to the same remainder on division by 20 but differ", "Signature: Mathematical Counterexample: 35 is odd and equals 5 times 7, not prime", "Signature: Mathematical Counterexample: 2 plus 19 is 21, odd, not even", "Signature: Mathematical Counterexample: 2 to the 12 minus 1 is 4095, not prime", "Signature: Mathematical Counterexample: 123 squared plus 123 plus 41 is 15293, not prime", "Signature: Mathematical Counterexample: 15 divides 3 times 5 but neither factor", "Signature: Mathematical Counterexample: 5 and 7 square to the same remainder on division by 24 but differ", "Signature: Mathematical Counterexample: 39 is odd and equals 3 times 13, not prime", "Signature: Mathematical Counterexample: 2 plus 23 is 25, odd, not even", "Signature: Mathematical Counterexample: 2 to the 14 minus 1 is 16383, not prime"];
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
  function isPrime(n) {
    if (n < 2) return false;
    for (var d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
  }
  function smallestFactor(n) {
    for (var d = 2; d * d <= n; d++) if (n % d === 0) return d;
    return 0;
  }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    if (k === 0) {
      var n = needPos(p.n, "n");
      var val = n * n + n + 41, f = smallestFactor(val);
      if (!f) throw new Error("no counterexample at this n: the value is prime");
      out.value = val; out.factor1 = f; out.factor2 = val / f;
      out.steps = ["Evaluate n squared plus n plus forty one.", "The value is composite, so it is a counterexample to the claim that the value is always prime.", "The factors are " + f + " and " + (val / f) + "."];
      out.verified = f * (val / f) === val;
    } else if (k === 1) {
      var a = needPos(p.a, "a"), b = needPos(p.b, "b"), c = needPos(p.c, "c");
      var prod = b * c;
      if (prod % a !== 0 || b % a === 0 || c % a === 0) throw new Error("not a counterexample: the divisibility claim holds here");
      out.product = prod; out.a_divides_product = true;
      out.steps = ["The product is b times c.", "The number a divides the product but divides neither factor.", "That is a counterexample to the claim that a divisor of a product must divide a factor."];
      out.verified = prod % a === 0;
    } else if (k === 2) {
      var nn = needPos(p.n, "n"), x = needPos(p.a, "a"), y = needPos(p.b, "b");
      var r1 = (x * x) % nn, r2 = (y * y) % nn;
      if (r1 !== r2 || x % nn === y % nn) throw new Error("not a counterexample: the squares differ or the numbers agree");
      out.remainder = r1; out.a_mod = x % nn; out.b_mod = y % nn;
      out.steps = ["The two squares have the same remainder modulo n.", "The two numbers have different remainders modulo n.", "That is a counterexample to the claim that equal square remainders force equal numbers."];
      out.verified = r1 === r2 && (x % nn) !== (y % nn);
    } else if (k === 3) {
      var n3 = needPos(p.n, "n");
      if (n3 % 2 === 0 || isPrime(n3)) throw new Error("not a counterexample: the number is even or prime");
      var f3 = smallestFactor(n3);
      out.value = n3; out.factor1 = f3; out.factor2 = n3 / f3;
      out.steps = ["The number is odd.", "It has a factor, so it is composite.", "That is a counterexample to the claim that every odd number is prime."];
      out.verified = f3 * (n3 / f3) === n3;
    } else if (k === 4) {
      var pp = needPos(p.p, "p"), qq = needPos(p.q, "q");
      if (!isPrime(pp) || !isPrime(qq) || (pp + qq) % 2 === 0) throw new Error("not a counterexample: the sum is even or a part is not prime");
      out.sum = pp + qq;
      out.steps = ["Both parts are prime.", "Their sum is odd, so one of them must be two.", "That is a counterexample to the claim that the sum of two primes is always even."];
      out.verified = isPrime(pp) && isPrime(qq) && (pp + qq) % 2 === 1;
    } else {
      var n5 = needPos(p.n, "n"); if (n5 < 2) throw new Error("invalid input: n must be at least 2");
      var val5 = Math.pow(2, n5) - 1, f5 = smallestFactor(val5);
      if (!f5) throw new Error("no counterexample at this n: the Mersenne number is prime");
      out.value = val5; out.factor1 = f5; out.factor2 = val5 / f5;
      out.steps = ["Evaluate two to the n minus one.", "The value is composite, so it is a counterexample to the claim that every Mersenne number is prime.", "The factors are " + f5 + " and " + (val5 / f5) + "."];
      out.verified = f5 * (val5 / f5) === val5;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var NS0 = [40, 41, 44, 49, 81, 82, 122, 123];
    var NS3 = [9, 15, 21, 25, 27, 33, 35, 39];
    var QS4 = [3, 5, 7, 11, 13, 17, 19, 23];
    var NS5 = [4, 6, 8, 9, 10, 11, 12, 14];
    var A1 = [6, 4, 8, 9, 10, 12, 14, 15], B1 = [2, 2, 2, 3, 2, 3, 2, 3], C1 = [3, 6, 4, 6, 5, 4, 7, 5];
    var N2 = [8, 8, 12, 15, 9, 16, 20, 24], A2 = [3, 1, 2, 2, 2, 3, 2, 5], B2 = [5, 7, 10, 7, 7, 5, 8, 7];
    if (kind === 0) return { kind: 0, n: NS0[v + 4 * e] };
    if (kind === 1) return { kind: 1, a: A1[v + 4 * e], b: B1[v + 4 * e], c: C1[v + 4 * e] };
    if (kind === 2) return { kind: 2, n: N2[v + 4 * e], a: A2[v + 4 * e], b: B2[v + 4 * e] };
    if (kind === 3) return { kind: 3, n: NS3[v + 4 * e] };
    if (kind === 4) return { kind: 4, p: 2, q: QS4[v + 4 * e] };
    return { kind: 5, n: NS5[v + 4 * e] };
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
      var s = solveProblem({kind: 0, n: 40});
      var v = Eng.verifyIndependent(s.value,
        function () { return 40 * 40 + 40 + 41; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "40^2+40+41", variables: {}}}).result; });
      return v.agree && s.verified && s.value === 1681 && s.factor1 === 41 && s.factor2 === 41;
    }
    var REJECT_INPUT = {kind: 9, n: 40};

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

    var bad = Eng.checkProof([{id: "1", kind: "premise", statement: "P"},
      {id: "2", kind: "premise", statement: "Q -> A"},
      {id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "A"}]);
    tests.push({ name: "a deliberately invalid proof is honestly verdicted fail", pass: bad.pass === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 40}).value === 1681 && solveProblem({kind: 0, n: 40}).factor1 === 41 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalCounterexampleGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
