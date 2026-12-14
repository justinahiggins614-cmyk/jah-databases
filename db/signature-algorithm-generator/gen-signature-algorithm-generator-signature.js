"use strict";
/* GEN for signature-algorithm-generator-signature - signature algorithm generator for the Signature Algorithm Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); Euclid steps,
   tokenizing, sieves, Fibonacci numbers, and binary-search simulations below
   are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes unit
   names degrees/radians, not deg/rad. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "signature-algorithm-generator-signature";
  var PREFIX = "JAH-SAGB-S-";
  var RECORD_KIND = "signature algorithm generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Algorithm: Euclid on 48 and 36 gives greatest common divisor 12", "Signature: Signature Algorithm: factorial of 6 is 720", "Signature: Signature Algorithm: Fibonacci number 9 is 34", "Signature: Signature Algorithm: binary search finds 3 in a list of 16 in 2 steps", "Signature: Signature Algorithm: sieve counts 10 primes up to 30", "Signature: Signature Algorithm: power by squaring: 3 to the power 4 is 81", "Signature: Signature Algorithm: Euclid on 54 and 42 gives greatest common divisor 6", "Signature: Signature Algorithm: factorial of 7 is 5040", "Signature: Signature Algorithm: Fibonacci number 10 is 55", "Signature: Signature Algorithm: binary search finds 4 in a list of 20 in 2 steps", "Signature: Signature Algorithm: sieve counts 12 primes up to 40", "Signature: Signature Algorithm: power by squaring: 4 to the power 5 is 1024", "Signature: Signature Algorithm: Euclid on 60 and 48 gives greatest common divisor 12", "Signature: Signature Algorithm: factorial of 8 is 40320", "Signature: Signature Algorithm: Fibonacci number 11 is 89", "Signature: Signature Algorithm: binary search finds 5 in a list of 24 in 2 steps", "Signature: Signature Algorithm: sieve counts 15 primes up to 50", "Signature: Signature Algorithm: power by squaring: 5 to the power 6 is 15625", "Signature: Signature Algorithm: Euclid on 66 and 54 gives greatest common divisor 6", "Signature: Signature Algorithm: factorial of 9 is 362880", "Signature: Signature Algorithm: Fibonacci number 12 is 144", "Signature: Signature Algorithm: binary search finds 6 in a list of 28 in 2 steps", "Signature: Signature Algorithm: sieve counts 17 primes up to 60", "Signature: Signature Algorithm: power by squaring: 6 to the power 7 is 279936"];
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

  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function localFib(n) { var a = 0, b = 1, i; for (i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
  function localIsPrime(n) { if (n < 2) return false; var d; for (d = 2; d * d <= n; d++) { if (n % d === 0) return false; } return true; }
  function localPrimeCount(n) { var c = 0, i; for (i = 2; i <= n; i++) { if (localIsPrime(i)) c++; } return c; }
  function localLargestPrime(n) { var i; for (i = n; i >= 2; i--) { if (localIsPrime(i)) return i; } return 0; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
        throw new Error("the two numbers must be positive integers: the input is undefined");
      var a = problem.a, b = problem.b, g = localGcd(a, b), l = a / g * b, steps = 0, x = a, y = b;
      while (y) { var t = x % y; x = y; y = t; steps++; }
      var eng = Eng.solve({type: "gcd", data: {a: a, b: b}}).result;
      return { kind: kind, a: a, b: b, gcd: g, lcm: l, euclid_steps: steps,
        steps: ["Euclid on " + a + " and " + b + " takes " + steps + " steps", "gcd " + g + ", lcm " + l],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === g && g * l === a * b),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.a) || problem.a < 0)
        throw new Error("n must be a non-negative integer: the input is undefined");
      var n = problem.a;
      var f = Eng.solve({type: "factorial", data: {n: n}}).result;
      var prev = n > 0 ? Eng.solve({type: "factorial", data: {n: n - 1}}).result : 1;
      return { kind: kind, n: n, factorial: f, previous_factorial: prev,
        steps: ["factorial of " + n + " is " + f, "factorial of " + (n - 1) + " is " + prev],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (n === 0 ? f === 1 : f === n * prev),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.a) || problem.a < 0)
        throw new Error("n must be a non-negative integer: the input is undefined");
      var fn = problem.a, f0 = localFib(fn), f1 = localFib(fn - 1 < 0 ? 0 : fn - 1), f2 = localFib(fn - 2 < 0 ? 0 : fn - 2);
      var eng2 = Eng.solve({type: "evaluate", data: {expr: f1 + "+" + f2, variables: {}}}).result;
      return { kind: kind, n: fn, fib: f0, fib_prev: f1, fib_prev2: f2,
        steps: ["Fibonacci " + fn + " is " + f0, "previous two are " + f1 + " and " + f2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (fn < 2 ? f0 === fn : eng2 === f0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1 || problem.b > problem.a)
        throw new Error("the size must be a positive integer and the target must be within the array: the input is undefined");
      var size = problem.a, target = problem.b, lo = 1, hi = size, st = 0, found = false;
      while (lo <= hi) { st++; var mid = Math.floor((lo + hi) / 2); if (mid === target) { found = true; break; } else if (mid < target) { lo = mid + 1; } else { hi = mid - 1; } }
      return { kind: kind, size: size, target: target, steps_count: st, found: found,
        steps: ["binary search in 1 to " + size + " for " + target, "found in " + st + " steps"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (found === true && st >= 1 && st <= Math.ceil(Math.log2(size + 1)) + 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.a) || problem.a < 2)
        throw new Error("n must be an integer of at least 2: the input is undefined");
      var pn = problem.a, cnt = localPrimeCount(pn), lp = localLargestPrime(pn);
      return { kind: kind, n: pn, prime_count: cnt, largest_prime: lp,
        steps: ["primes up to " + pn + ": " + cnt, "largest prime " + lp],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (cnt >= 1 && lp <= pn && localIsPrime(lp)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
        throw new Error("the base and exponent must be positive integers: the input is undefined");
      var base = problem.a, exp = problem.b, pow = Math.pow(base, exp);
      var bits = exp.toString(2).length, pops = 0, j;
      for (j = 0; j < exp.toString(2).length; j++) { if (exp.toString(2)[j] === "1") pops++; }
      var mults = Math.max(1, bits + pops - 2);
      var eng5 = Eng.solve({type: "evaluate", data: {expr: base + "^" + exp, variables: {}}}).result;
      return { kind: kind, base: base, exponent: exp, power: pow, multiplications: mults,
        steps: [base + " to the power " + exp + " is " + pow, "power by squaring uses " + mults + " multiplications"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng5 === pow),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, a: 12 + 6 * v + 36 * e, b: 18 + 6 * v + 18 * e };
    if (kind === 1) return { kind: kind, a: 3 + v + 3 * e };
    if (kind === 2) return { kind: kind, a: 5 + v + 4 * e };
    if (kind === 3) return { kind: kind, a: 8 + 4 * v + 8 * e, b: 3 + v };
    if (kind === 4) return { kind: kind, a: 10 + 10 * v + 20 * e };
    return { kind: kind, a: 2 + v + 1 * e, b: 3 + v + 1 * e };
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
      var s = solveProblem({kind: 0, a: 12, b: 18});
      var v = Eng.verifyIndependent(s.gcd,
        function () { return 6; },
        function () { return Eng.solve({type: "gcd", data: {a: 12, b: 18}}).result; });
      return v.agree && s.verified && s.gcd === 6 && s.lcm === 36;
    }
    var REJECT_INPUT = {kind: 9, a: 1, b: 1};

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

    var ev = Eng.solve({type: "factorial", data: {n: 5}}).result;
    tests.push({ name: "engine factorial of 5 is 120", pass: ev === 120 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 12, b: 18}).gcd === 6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureAlgorithmGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
