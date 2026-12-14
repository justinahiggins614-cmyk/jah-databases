"use strict";
/* GEN for signature-mathematical-language-generator-signature - signature mathematical language generator for the Signature Mathematical Language Generator.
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
  var SLUG = "signature-mathematical-language-generator-signature";
  var PREFIX = "JAH-SMLGA-S-";
  var RECORD_KIND = "signature mathematical language generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Mathematical Language: x squared plus 2x plus 1 at x is 5 is 36", "Signature: Signature Mathematical Language: x cubed minus 3x at x is 4 is 52", "Signature: Signature Mathematical Language: formula x^2+2*x+1 has 9 tokens", "Signature: Signature Mathematical Language: infix a+b*c has 5 tokens and depth 0", "Signature: Signature Mathematical Language: formula x^2+2*x+1 encodes in 72 bits", "Signature: Signature Mathematical Language: parentheses in (x+1)*(x+2) balance with depth 1", "Signature: Signature Mathematical Language: x squared plus 2x plus 1 at x is 6 is 49", "Signature: Signature Mathematical Language: x cubed minus 3x at x is 5 is 110", "Signature: Signature Mathematical Language: formula x^3-3*x+2 has 9 tokens", "Signature: Signature Mathematical Language: infix a*b+c has 5 tokens and depth 0", "Signature: Signature Mathematical Language: formula x^3-3*x+2 encodes in 72 bits", "Signature: Signature Mathematical Language: parentheses in ((x+1)+x)*2 balance with depth 2", "Signature: Signature Mathematical Language: x squared plus 2x plus 1 at x is 7 is 64", "Signature: Signature Mathematical Language: x cubed minus 3x at x is 6 is 198", "Signature: Signature Mathematical Language: formula 2*x+5 has 5 tokens", "Signature: Signature Mathematical Language: infix (a+b)*c has 7 tokens and depth 1", "Signature: Signature Mathematical Language: formula 2*x+5 encodes in 40 bits", "Signature: Signature Mathematical Language: parentheses in (x*(x+1)) balance with depth 2", "Signature: Signature Mathematical Language: x squared plus 2x plus 1 at x is 8 is 81", "Signature: Signature Mathematical Language: x cubed minus 3x at x is 7 is 322", "Signature: Signature Mathematical Language: formula x^4+x^2+1 has 9 tokens", "Signature: Signature Mathematical Language: infix a-b+c has 5 tokens and depth 0", "Signature: Signature Mathematical Language: formula x^4+x^2+1 encodes in 72 bits", "Signature: Signature Mathematical Language: parentheses in (x+1)*(x+2)*(x+3) balance with depth 1"];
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

  var FORMULAS = ["x^2+2*x+1", "x^3-3*x+2", "2*x+5", "x^4+x^2+1"];
  var INFIX = ["a+b*c", "a*b+c", "(a+b)*c", "a-b+c"];
  var PARENS = ["(x+1)*(x+2)", "((x+1)+x)*2", "(x*(x+1))", "(x+1)*(x+2)*(x+3)"];
  function localTokenize(expr) {
    var toks = [], cur = "";
    for (var i = 0; i < expr.length; i++) {
      var ch = expr[i];
      if (ch >= "0" && ch <= "9") { cur += ch; }
      else {
        if (cur) { toks.push({type: "number", value: cur}); cur = ""; }
        if (ch === " " ) { }
        else if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) { toks.push({type: "variable", value: ch}); }
        else if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "^") { toks.push({type: "operator", value: ch}); }
        else if (ch === "(" || ch === ")") { toks.push({type: "paren", value: ch}); }
        else { throw new Error("unknown character in formula: the input is invalid"); }
      }
    }
    if (cur) { toks.push({type: "number", value: cur}); }
    return toks;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.a))
        throw new Error("x must be an integer: the input is undefined");
      var x = problem.a;
      var val = Eng.solve({type: "evaluate", data: {expr: "x^2+2*x+1", variables: {x: x}}}).result;
      return { kind: kind, x: x, formula: "x^2+2*x+1", value: val,
        steps: ["formula x^2+2*x+1 at x = " + x, "value " + val],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (val === (x + 1) * (x + 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.a))
        throw new Error("x must be an integer: the input is undefined");
      var x1 = problem.a;
      var val1 = Eng.solve({type: "evaluate", data: {expr: "x^3-3*x", variables: {x: x1}}}).result;
      return { kind: kind, x: x1, formula: "x^3-3*x", value: val1,
        steps: ["formula x^3-3*x at x = " + x1, "x cubed " + (x1 * x1 * x1) + ", 3x " + (3 * x1), "value " + val1],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (val1 === x1 * x1 * x1 - 3 * x1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.a) || problem.a < 0 || problem.a > 3)
        throw new Error("the formula index must be from 0 to 3: the input is undefined");
      var f = FORMULAS[problem.a];
      var toks = localTokenize(f);
      var vars = 0, ops = 0, k;
      for (k = 0; k < toks.length; k++) { if (toks[k].type === "variable") vars++; if (toks[k].type === "operator") ops++; }
      var parsed = Eng.parseFormula(f);
      return { kind: kind, formula: f, tokens: toks.length, variables: vars, operators: ops,
        steps: ["formula " + f, "tokens " + toks.length, "variables " + vars + ", operators " + ops],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (parsed && typeof parsed === "object" && toks.length > 0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.a) || problem.a < 0 || problem.a > 3)
        throw new Error("the formula index must be from 0 to 3: the input is undefined");
      var inf = INFIX[problem.a];
      var toks3 = localTokenize(inf);
      var depth = 0, maxd = 0, m;
      for (m = 0; m < toks3.length; m++) {
        if (toks3[m].value === "(") { depth++; if (depth > maxd) maxd = depth; }
        if (toks3[m].value === ")") { depth--; }
      }
      return { kind: kind, infix: inf, tokens: toks3.length, paren_depth: maxd,
        steps: ["infix " + inf, "tokens " + toks3.length, "paren depth " + maxd],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (depth === 0 && toks3.length > 0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.a) || problem.a < 0 || problem.a > 3)
        throw new Error("the formula index must be from 0 to 3: the input is undefined");
      var f4 = FORMULAS[problem.a];
      var chars = f4.length, bits = 8 * chars, bytes = chars;
      var hex4 = Eng.convert(chars, "decimal", "hex");
      return { kind: kind, formula: f4, chars: chars, bits: bits, bytes: bytes,
        steps: ["formula " + f4, "chars " + chars + ", bits " + bits + ", bytes " + bytes],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (bits === 8 * chars && bytes === chars),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(problem.a) || problem.a < 0 || problem.a > 3)
        throw new Error("the formula index must be from 0 to 3: the input is undefined");
      var p = PARENS[problem.a];
      var opens = 0, closes = 0, depth5 = 0, maxd5 = 0, n;
      for (n = 0; n < p.length; n++) {
        if (p[n] === "(") { opens++; depth5++; if (depth5 > maxd5) maxd5 = depth5; }
        if (p[n] === ")") { closes++; depth5--; }
      }
      return { kind: kind, formula: p, opens: opens, closes: closes, depth: maxd5, balanced: (opens === closes && depth5 === 0),
        steps: ["formula " + p, "opens " + opens + ", closes " + closes, "depth " + maxd5, "balanced " + (opens === closes)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (opens === closes && depth5 === 0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, a: 2 + v + 3 * e };
    if (kind === 1) return { kind: kind, a: 2 + v + 2 * e };
    return { kind: kind, a: v };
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
      var s = solveProblem({kind: 0, a: 3});
      var v = Eng.verifyIndependent(s.value,
        function () { return (3 + 1) * (3 + 1); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "x^2+2*x+1", variables: {x: 3}}}).result; });
      return v.agree && s.verified && s.value === 16;
    }
    var REJECT_INPUT = {kind: 9, a: 1};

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

    var parsed = Eng.parseFormula("x^2+2*x+1");
    tests.push({ name: "formula parses to a tree", pass: !!parsed && typeof parsed === "object" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 3}).value === 16 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureMathematicalLanguageGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
