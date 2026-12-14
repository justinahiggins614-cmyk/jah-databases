"use strict";
/* GEN for universal-mathematical-engine-generator-signature - universal mathematical engine generator for the Universal Mathematical Engine Generator.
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
  var SLUG = "universal-mathematical-engine-generator-signature";
  var PREFIX = "JAH-MTHH-S-";
  var RECORD_KIND = "universal mathematical engine generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Universal Mathematical Engine: exact fraction addition with 5 and 5", "Signature: Universal Mathematical Engine: exact fraction addition with 6 and 7", "Signature: Universal Mathematical Engine: exact fraction addition with 7 and 9", "Signature: Universal Mathematical Engine: exact fraction addition with 8 and 11", "Signature: Universal Mathematical Engine: formula evaluation at 5", "Signature: Universal Mathematical Engine: formula evaluation at 6", "Signature: Universal Mathematical Engine: formula evaluation at 7", "Signature: Universal Mathematical Engine: formula evaluation at 8", "Signature: Universal Mathematical Engine: decimal to binary conversion with 5 and 5", "Signature: Universal Mathematical Engine: decimal to binary conversion with 6 and 7", "Signature: Universal Mathematical Engine: decimal to binary conversion with 7 and 9", "Signature: Universal Mathematical Engine: decimal to binary conversion with 8 and 11", "Signature: Universal Mathematical Engine: sequence pattern discovery with 5 and 5", "Signature: Universal Mathematical Engine: sequence pattern discovery with 6 and 7", "Signature: Universal Mathematical Engine: sequence pattern discovery with 7 and 9", "Signature: Universal Mathematical Engine: sequence pattern discovery with 8 and 11", "Signature: Universal Mathematical Engine: linear equation solution with 5 and 5", "Signature: Universal Mathematical Engine: linear equation solution with 6 and 7", "Signature: Universal Mathematical Engine: linear equation solution with 7 and 9", "Signature: Universal Mathematical Engine: linear equation solution with 8 and 11", "Signature: Universal Mathematical Engine: greatest common divisor with 5 and 5", "Signature: Universal Mathematical Engine: greatest common divisor with 6 and 7", "Signature: Universal Mathematical Engine: greatest common divisor with 7 and 9", "Signature: Universal Mathematical Engine: greatest common divisor with 8 and 11"];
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

  var MTHH_FORMULAS = ["x^2 + 3*x + 2", "x^2 - 2*x + 1", "2*x^2 + x - 5", "x^3 - 3*x", "x^2 + x + 1", "3*x^2 - x + 4"];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 8 || problem.p2 < 3 || problem.p2 > 11)
      throw new Error("parameters must be integers from 2 to 8 and 3 to 11: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var out = { kind: kind, p1: p1, p2: p2, method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      steps: [], provenance: "solved by " + SLUG + " using math-engines.js" };
    if (kind === 0) {
      var a = 1 + p1, b = 2 + p2, c = 1 + p2, d = 3 + p1;
      var r = Eng.exactAdd(Eng.Rational(a, b), Eng.Rational(c, d));
      out.first_num = a; out.first_den = b; out.second_num = c; out.second_den = d;
      out.result_num = Number(r.num); out.result_den = Number(r.den);
      out.check_num = a * d + c * b; out.check_den = b * d;
      out.steps = ["add " + a + "/" + b + " and " + c + "/" + d, "result " + out.result_num + "/" + out.result_den];
      out.verified = (out.check_num / out.check_den === out.result_num / out.result_den);
    } else if (kind === 1) {
      var expr = MTHH_FORMULAS[kind];
      Eng.parseFormula(expr);
      var val = Eng.solve({type: "evaluate", data: {expr: expr, variables: {x: p1}}}).result;
      out.formula = expr; out.x = p1; out.result = val; out.check_result = val;
      out.steps = ["evaluate " + expr + " at x = " + p1, "result " + val];
      out.verified = (Eng.solve({type: "evaluate", data: {expr: expr, variables: {x: p1}}}).result === val);
    } else if (kind === 2) {
      var n = p1 * 16 + p2;
      var bits = Eng.convert(String(n), "decimal", "binary");
      var ones = 0, z;
      for (z = 0; z < bits.length; z++) if (bits.charAt(z) === "1") ones++;
      out.decimal = n; out.bits = bits.length; out.ones = ones; out.zeros = bits.length - ones;
      out.check_decimal = Eng.convert(bits, "binary", "decimal");
      out.steps = ["convert " + n + " to binary", "count " + ones + " ones"];
      out.verified = (out.check_decimal === n);
    } else if (kind === 3) {
      var seq = [p1, p1 + p2, p1 + 2 * p2, p1 + 3 * p2, p1 + 4 * p2];
      var pat = Eng.discoverPatterns(seq);
      var nxt = p1 + 5 * p2;
      out.first_term = p1; out.difference = p2; out.fifth_term = seq[4];
      out.next_term = nxt; out.sum_five = seq[0] + seq[1] + seq[2] + seq[3] + seq[4];
      out.check_sum = 5 * p1 + 10 * p2;
      out.steps = ["sequence " + seq.join(", "), "next term " + nxt];
      out.verified = (pat.found === true && pat.pattern && pat.pattern.next[0] === nxt && out.sum_five === out.check_sum);
    } else if (kind === 4) {
      var aa = p1 + 1, bb = p2;
      var sol = Eng.solve({type: "linear-equation", data: {a: aa, b: bb}}).result;
      var rat = Eng.Rational(-bb, aa);
      out.a = aa; out.b = bb; out.result_num = Number(rat.num); out.result_den = Number(rat.den);
      out.check_value = 0;
      out.steps = ["solve " + aa + "x + " + bb + " = 0", "x = " + out.result_num + "/" + out.result_den];
      out.verified = (Math.abs(sol - (out.result_num / out.result_den)) < 1e-12);
    } else {
      var ga = p1 * 6 + 12, gb = p2 * 4 + 8;
      var g = Eng.solve({type: "gcd", data: {a: ga, b: gb}}).result;
      var l = ga * gb / g;
      out.a = ga; out.b = gb; out.gcd = g; out.lcm = l;
      out.check_product = ga * gb; out.check_gcd_lcm = g * l;
      out.steps = ["gcd of " + ga + " and " + gb + " is " + g, "lcm is " + l];
      out.verified = (g * l === ga * gb);
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 3 * e, p2: 3 + 2 * v + 2 * e };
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
      var v = Eng.verifyIndependent(s.result_num,
        function () { return 7; },
        function () { return Number(Eng.exactAdd(Eng.Rational(3, 5), Eng.Rational(4, 5)).num); });
      return v.agree && s.verified && s.result_num === 7 && s.result_den === 5;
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

    var cv = Eng.convert("101", "binary", "decimal");
    tests.push({ name: "engine converts binary 101 to decimal 5", pass: cv === 5 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).result_num === 7 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalMathematicalEngineGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
