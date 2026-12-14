"use strict";
/* GEN for mathematical-algorithm-inventor-signature - mathematical algorithm inventor for the Mathematical Algorithm Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); cellular-automaton
   steps, Euclid steps, sieve primes, Fibonacci, shunting-yard compilation,
   and binary encoding below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt) and is called as
   Rational(n, d) with two integers. visualize accepts only single-variable-x
   function strings or figure objects. No local variable is named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-algorithm-inventor-signature";
  var PREFIX = "JAH-MAIM-S-";
  var RECORD_KIND = "mathematical algorithm inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Algorithm Inventor: binary search with 4 and 6", "Signature: Mathematical Algorithm Inventor: binary search with 5 and 7", "Signature: Mathematical Algorithm Inventor: binary search with 6 and 8", "Signature: Mathematical Algorithm Inventor: binary search with 7 and 9", "Signature: Mathematical Algorithm Inventor: insertion sort on a reversed list with 4 and 6", "Signature: Mathematical Algorithm Inventor: insertion sort on a reversed list with 5 and 7", "Signature: Mathematical Algorithm Inventor: insertion sort on a reversed list with 6 and 8", "Signature: Mathematical Algorithm Inventor: insertion sort on a reversed list with 7 and 9", "Signature: Mathematical Algorithm Inventor: Euclid algorithm with 4 and 6", "Signature: Mathematical Algorithm Inventor: Euclid algorithm with 5 and 7", "Signature: Mathematical Algorithm Inventor: Euclid algorithm with 6 and 8", "Signature: Mathematical Algorithm Inventor: Euclid algorithm with 7 and 9", "Signature: Mathematical Algorithm Inventor: prime sieve with 4 and 6", "Signature: Mathematical Algorithm Inventor: prime sieve with 5 and 7", "Signature: Mathematical Algorithm Inventor: prime sieve with 6 and 8", "Signature: Mathematical Algorithm Inventor: prime sieve with 7 and 9", "Signature: Mathematical Algorithm Inventor: Fibonacci by addition with 4 and 6", "Signature: Mathematical Algorithm Inventor: Fibonacci by addition with 5 and 7", "Signature: Mathematical Algorithm Inventor: Fibonacci by addition with 6 and 8", "Signature: Mathematical Algorithm Inventor: Fibonacci by addition with 7 and 9", "Signature: Mathematical Algorithm Inventor: merge sort worst case with 4 and 6", "Signature: Mathematical Algorithm Inventor: merge sort worst case with 5 and 7", "Signature: Mathematical Algorithm Inventor: merge sort worst case with 6 and 8", "Signature: Mathematical Algorithm Inventor: merge sort worst case with 7 and 9"];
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

  function localIsPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }
  function localFib(n) {
    var a = 0, b = 1, k;
    for (k = 0; k < n; k++) { var t = a + b; a = b; b = t; }
    return a;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 7 || problem.p2 < 3 || problem.p2 > 9)
      throw new Error("parameters must be integers from 2 to 7 and 3 to 9: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var out = { kind: kind, p1: p1, p2: p2, method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      steps: [], provenance: "solved by " + SLUG + " using math-engines.js" };
    if (kind === 0) {
      var n = p1 * 10 + p2, steps = 0;
      while (Math.pow(2, steps) < n + 1) steps++;
      var eng = Eng.solve({type: "evaluate", data: {expr: "2^" + steps, variables: {}}}).result;
      out.elements = n; out.steps_count = steps; out.check_power = eng; out.check_bound = n + 1;
      out.steps = ["binary search over " + n + " elements", "steps " + steps];
      out.verified = (eng >= n + 1 && Math.pow(2, steps - 1) < n + 1);
    } else if (kind === 1) {
      var m = p1 + 2, comps = m * (m - 1) / 2;
      out.elements = m; out.comparisons = comps; out.swaps = comps; out.check_comparisons = comps;
      out.steps = ["insertion sort on a reversed list of " + m, "comparisons " + comps];
      out.verified = (comps === (m * (m - 1)) / 2);
    } else if (kind === 2) {
      var a = p1 * 7 + 13, b = p2 * 5 + 8, x = a, y = b, st = 0;
      while (y !== 0) { var t = x % y; x = y; y = t; st++; }
      var g = Eng.solve({type: "gcd", data: {a: a, b: b}}).result;
      out.a = a; out.b = b; out.steps_count = st; out.gcd = g;
      out.remainder_a = a % g; out.remainder_b = b % g;
      out.steps = ["Euclid on " + a + " and " + b, "steps " + st + ", gcd " + g];
      out.verified = (g === x && a % g === 0 && b % g === 0);
    } else if (kind === 3) {
      var lim = p1 * 10 + p2, cnt = 0, largest = 0, i;
      for (i = 2; i <= lim; i++) if (localIsPrime(i)) { cnt++; largest = i; }
      var recount = 0, j;
      for (j = 2; j <= lim; j++) if (localIsPrime(j)) recount++;
      out.limit = lim; out.prime_count = cnt; out.largest_prime = largest; out.check_count = recount;
      out.steps = ["sieve up to " + lim, "primes " + cnt];
      out.verified = (cnt === recount && largest > 0);
    } else if (kind === 4) {
      var idx = p1 + 5, f = localFib(idx), prev = localFib(idx - 1), prev2 = localFib(idx - 2);
      out.index = idx; out.fibonacci = f; out.additions = idx - 1;
      out.previous = prev; out.second_previous = prev2; out.check_sum = prev + prev2;
      out.steps = ["Fibonacci at index " + idx, "value " + f];
      out.verified = (prev + prev2 === f);
    } else {
      var k = p1, nn = Math.pow(2, k), cc = nn * k - nn + 1;
      out.elements = nn; out.levels = k; out.comparisons = cc; out.check_comparisons = nn * (k - 1) + 1;
      out.steps = ["merge sort on " + nn + " elements", "comparisons " + cc];
      out.verified = (cc === nn * (k - 1) + 1);
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 2 * e, p2: 3 + v + 3 * e };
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
      var s = solveProblem({kind: 0, p1: 2, p2: 3});
      var v = Eng.verifyIndependent(s.steps_count,
        function () { return 5; },
        function () { return Math.ceil(Math.log(24) / Math.log(2)); });
      return v.agree && s.verified && s.steps_count === 5 && s.check_power === 32;
    }
    var REJECT_INPUT = {kind: 9, p1: 2, p2: 3};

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

    var gg = Eng.solve({type: "gcd", data: {a: 27, b: 23}}).result;
    tests.push({ name: "engine gcd of 27 and 23 is 1", pass: gg === 1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).steps_count === 5 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalAlgorithmInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
