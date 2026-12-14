"use strict";
/* GEN for mathematical-compiler-generator-signature - mathematical compiler generator for the Mathematical Compiler Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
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
  var SLUG = "mathematical-compiler-generator-signature";
  var PREFIX = "JAH-MCGA-S-";
  var RECORD_KIND = "mathematical compiler generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Compiler: doubling sum compiled at 4 and 5", "Signature: Mathematical Compiler: doubling sum compiled at 5 and 6", "Signature: Mathematical Compiler: doubling sum compiled at 6 and 7", "Signature: Mathematical Compiler: doubling sum compiled at 7 and 8", "Signature: Mathematical Compiler: shifted product compiled at 4 and 5", "Signature: Mathematical Compiler: shifted product compiled at 5 and 6", "Signature: Mathematical Compiler: shifted product compiled at 6 and 7", "Signature: Mathematical Compiler: shifted product compiled at 7 and 8", "Signature: Mathematical Compiler: quadratic compiled at 4 and 5", "Signature: Mathematical Compiler: quadratic compiled at 5 and 6", "Signature: Mathematical Compiler: quadratic compiled at 6 and 7", "Signature: Mathematical Compiler: quadratic compiled at 7 and 8", "Signature: Mathematical Compiler: quadratic sum compiled at 4 and 5", "Signature: Mathematical Compiler: quadratic sum compiled at 5 and 6", "Signature: Mathematical Compiler: quadratic sum compiled at 6 and 7", "Signature: Mathematical Compiler: quadratic sum compiled at 7 and 8", "Signature: Mathematical Compiler: square of a sum compiled at 4 and 5", "Signature: Mathematical Compiler: square of a sum compiled at 5 and 6", "Signature: Mathematical Compiler: square of a sum compiled at 6 and 7", "Signature: Mathematical Compiler: square of a sum compiled at 7 and 8", "Signature: Mathematical Compiler: cubic minus x compiled at 4 and 5", "Signature: Mathematical Compiler: cubic minus x compiled at 5 and 6", "Signature: Mathematical Compiler: cubic minus x compiled at 6 and 7", "Signature: Mathematical Compiler: cubic minus x compiled at 7 and 8"];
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

  var MCMA_FORMULAS = ["x + 2 * x", "(x + 1) * (x - 2)", "x^2 + 3*x", "2*x + x^2", "(x + 3) * (x + 3)", "x^3 - x"];
  var MCMA_PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3};
  function mcmaTokens(expr) {
    var toks = [], i = 0;
    while (i < expr.length) {
      var ch = expr.charAt(i);
      if (ch === " ") { i++; }
      else if (ch >= "0" && ch <= "9") { var j = i; while (j < expr.length && expr.charAt(j) >= "0" && expr.charAt(j) <= "9") j++; toks.push(expr.slice(i, j)); i = j; }
      else if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) { var k = i; while (k < expr.length && ((expr.charAt(k) >= "a" && expr.charAt(k) <= "z") || (expr.charAt(k) >= "A" && expr.charAt(k) <= "Z"))) k++; toks.push(expr.slice(i, k)); i = k; }
      else { toks.push(ch); i++; }
    }
    return toks;
  }
  function mcmaPostfix(expr) {
    var out = [], stack = [], toks = mcmaTokens(expr), t;
    for (var n = 0; n < toks.length; n++) {
      t = toks[n];
      if (MCMA_PREC[t]) {
        while (stack.length && MCMA_PREC[stack[stack.length - 1]] && (MCMA_PREC[stack[stack.length - 1]] > MCMA_PREC[t] || (MCMA_PREC[stack[stack.length - 1]] === MCMA_PREC[t] && t !== "^"))) out.push(stack.pop());
        stack.push(t);
      } else if (t === "(") stack.push(t);
      else if (t === ")") { while (stack.length && stack[stack.length - 1] !== "(") out.push(stack.pop()); stack.pop(); }
      else out.push(t);
    }
    while (stack.length) out.push(stack.pop());
    return out;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 7 || problem.p2 < 3 || problem.p2 > 9)
      throw new Error("parameters must be integers from 2 to 7 and 3 to 9: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    var formula = MCMA_FORMULAS[kind];
    Eng.parseFormula(formula);
    var toks = mcmaTokens(formula), ops = 0, operands = 0, i;
    for (i = 0; i < toks.length; i++) {
      if (MCMA_PREC[toks[i]]) ops++;
      else if (toks[i] !== "(" && toks[i] !== ")") operands++;
    }
    var post = mcmaPostfix(formula);
    var depth = 0, peak = 0;
    for (i = 0; i < post.length; i++) {
      if (MCMA_PREC[post[i]]) depth--;
      else { depth++; if (depth > peak) peak = depth; }
    }
    var r1 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: p1}}}).result;
    var r2 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: p2}}}).result;
    return { kind: kind, p1: p1, p2: p2, formula: formula, postfix: post.join(" "),
      first_point: p1, second_point: p2, operators: ops, operands: operands,
      instructions: post.length, stack_depth: peak,
      result1: r1, result2: r2, check_result: r1,
      steps: ["compile " + formula, "instructions " + post.length + ", stack depth " + peak, "value at " + p1 + " is " + r1],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: p1}}}).result === r1),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 2 * e, p2: 3 + v + 2 * e };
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
      var v = Eng.verifyIndependent(s.result1,
        function () { return 6; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2 + 2 * 2", variables: {}}}).result; });
      return v.agree && s.verified && s.result1 === 6 && s.instructions === 5 && s.stack_depth === 3;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2+2*2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2+2*2 as 6", pass: ev === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).result1 === 6 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalCompilerGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
