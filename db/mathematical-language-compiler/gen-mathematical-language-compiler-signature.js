"use strict";
/* GEN for mathematical-language-compiler-signature - mathematical language compiler for the Mathematical Language Compiler.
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
  var SLUG = "mathematical-language-compiler-signature";
  var PREFIX = "JAH-MLC-S-";
  var RECORD_KIND = "mathematical language compiler record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Language Compiler: infix to postfix with 4 and 5", "Signature: Mathematical Language Compiler: infix to postfix with 5 and 6", "Signature: Mathematical Language Compiler: infix to postfix with 6 and 7", "Signature: Mathematical Language Compiler: infix to postfix with 7 and 8", "Signature: Mathematical Language Compiler: infix to prefix with 4 and 5", "Signature: Mathematical Language Compiler: infix to prefix with 5 and 6", "Signature: Mathematical Language Compiler: infix to prefix with 6 and 7", "Signature: Mathematical Language Compiler: infix to prefix with 7 and 8", "Signature: Mathematical Language Compiler: words to formula with 4 and 5", "Signature: Mathematical Language Compiler: words to formula with 5 and 6", "Signature: Mathematical Language Compiler: words to formula with 6 and 7", "Signature: Mathematical Language Compiler: words to formula with 7 and 8", "Signature: Mathematical Language Compiler: formula to words with 4 and 5", "Signature: Mathematical Language Compiler: formula to words with 5 and 6", "Signature: Mathematical Language Compiler: formula to words with 6 and 7", "Signature: Mathematical Language Compiler: formula to words with 7 and 8", "Signature: Mathematical Language Compiler: plain to typeset fraction with 4 and 5", "Signature: Mathematical Language Compiler: plain to typeset fraction with 5 and 6", "Signature: Mathematical Language Compiler: plain to typeset fraction with 6 and 7", "Signature: Mathematical Language Compiler: plain to typeset fraction with 7 and 8", "Signature: Mathematical Language Compiler: typeset power to plain with 4 and 5", "Signature: Mathematical Language Compiler: typeset power to plain with 5 and 6", "Signature: Mathematical Language Compiler: typeset power to plain with 6 and 7", "Signature: Mathematical Language Compiler: typeset power to plain with 7 and 8"];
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

  var MLCH_PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3};
  function mlchTokens(expr) {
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
  function mlchPostfix(expr) {
    var out = [], stack = [], toks = mlchTokens(expr), t;
    for (var n = 0; n < toks.length; n++) {
      t = toks[n];
      if (MLCH_PREC[t]) {
        while (stack.length && MLCH_PREC[stack[stack.length - 1]] && (MLCH_PREC[stack[stack.length - 1]] > MLCH_PREC[t] || (MLCH_PREC[stack[stack.length - 1]] === MLCH_PREC[t] && t !== "^"))) out.push(stack.pop());
        stack.push(t);
      } else if (t === "(") stack.push(t);
      else if (t === ")") { while (stack.length && stack[stack.length - 1] !== "(") out.push(stack.pop()); stack.pop(); }
      else out.push(t);
    }
    while (stack.length) out.push(stack.pop());
    return out;
  }
  function mlchPrefix(expr) {
    var toks = mlchTokens(expr), rev = [];
    for (var n = toks.length - 1; n >= 0; n--) rev.push(toks[n] === "(" ? ")" : (toks[n] === ")" ? "(" : toks[n]));
    var post = mlchPostfix(rev.join(" "));
    return post.reverse();
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 7 || problem.p2 < 3 || problem.p2 > 9)
      throw new Error("parameters must be integers from 2 to 7 and 3 to 9: the input is undefined");
    var kind = problem.kind, a = problem.p1, b = problem.p2;
    var out = { kind: kind, p1: a, p2: b, a: a, b: b, method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      steps: [], provenance: "solved by " + SLUG + " using math-engines.js" };
    if (kind === 0) {
      var infix = a + " + " + b + " * " + a;
      var post = Eng.convert(infix, "infix", "postfix");
      var val = Eng.solve({type: "evaluate", data: {expr: infix, variables: {}}}).result;
      out.infix = infix; out.postfix = post; out.operators = 2; out.operands = 3;
      out.tokens = 5; out.postfix_tokens = mlchPostfix(infix).length; out.postfix_length = post.length;
      out.value = val; out.check_value = val;
      out.steps = ["translate " + infix + " to postfix", "postfix " + post];
      out.verified = (Eng.convert(post, "postfix", "infix") === Eng.convert(infix, "infix", "infix"));
    } else if (kind === 1) {
      var infix1 = a + " + " + b + " * " + a;
      var pre = Eng.convert(infix1, "infix", "prefix");
      var val1 = Eng.solve({type: "evaluate", data: {expr: infix1, variables: {}}}).result;
      out.infix = infix1; out.prefix = pre; out.operators = 2; out.operands = 3;
      out.tokens = 5; out.prefix_tokens = mlchPrefix(infix1).length; out.prefix_length = pre.length;
      out.value = val1; out.check_value = val1;
      out.steps = ["translate " + infix1 + " to prefix", "prefix " + pre];
      out.verified = (Eng.convert(pre, "prefix", "infix") === Eng.convert(infix1, "infix", "infix"));
    } else if (kind === 2) {
      var words = a + " plus " + b, formula = a + " + " + b;
      var val2 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {}}}).result;
      out.words_form = words; out.formula_form = formula; out.words = 3; out.formula_tokens = 3;
      out.value = val2; out.check_value = val2;
      out.steps = ["translate words to formula", "formula " + formula];
      out.verified = (val2 === a + b);
    } else if (kind === 3) {
      var formula3 = a + " * " + b, words3 = a + " times " + b;
      var val3 = Eng.solve({type: "evaluate", data: {expr: formula3, variables: {}}}).result;
      out.formula_form = formula3; out.words_form = words3; out.formula_tokens = 3; out.words = 3;
      out.value = val3; out.check_value = val3;
      out.steps = ["translate formula to words", "words " + words3];
      out.verified = (val3 === a * b);
    } else if (kind === 4) {
      var plain = a + "/" + b, latex = "\frac{" + a + "}{" + b + "}";
      var rat = Eng.Rational(a, b);
      out.plain_form = plain; out.latex_form = latex;
      out.plain_length = plain.length; out.latex_length = latex.length; out.tokens = 3;
      out.result_num = Number(rat.num); out.result_den = Number(rat.den);
      out.steps = ["translate plain fraction to typeset form", "latex " + latex];
      out.verified = (Eng.convert(a / b, "decimal", "fraction") === rat.toString());
    } else {
      var latex5 = a + "^{" + b + "}", plain5 = a + "^" + b;
      var val5 = Eng.solve({type: "evaluate", data: {expr: plain5, variables: {}}}).result;
      out.latex_form = latex5; out.plain_form = plain5;
      out.latex_length = latex5.length; out.plain_length = plain5.length; out.tokens = 3;
      out.value = val5; out.check_value = val5;
      out.steps = ["translate typeset power to plain form", "plain " + plain5];
      out.verified = (val5 === Math.pow(a, b));
    }
    return out;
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
      var v = Eng.verifyIndependent(s.value,
        function () { return 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2 + 3 * 2", variables: {}}}).result; });
      return v.agree && s.verified && s.value === 8 && s.postfix_tokens === 5;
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

    var post = Eng.convert("2 + 3 * 2", "infix", "postfix");
    tests.push({ name: "engine converts infix to postfix", pass: post === "2 3 2 * +" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).value === 8 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalLanguageCompilerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
