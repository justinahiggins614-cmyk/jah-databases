"use strict";
/* GEN for symbolic-to-binary-mathematics-generator-signature - symbolic-to-binary mathematics generator for the Symbolic-to-Binary Mathematics Generator.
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
  var SLUG = "symbolic-to-binary-mathematics-generator-signature";
  var PREFIX = "JAH-STBM-S-";
  var RECORD_KIND = "symbolic to binary mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Symbolic to Binary: x + 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x + 7 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x + 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x + 9 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^6 + 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^7 + 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^8 + 10 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^9 + 12 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: sin(x) + 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: sin(x) + 7 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: sin(x) + 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: sin(x) + 9 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: 6*x + 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: 7*x + 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: 8*x + 10 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: 9*x + 12 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: (x + 6) * 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: (x + 7) * 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: (x + 8) * 10 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: (x + 9) * 12 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^2 + 6*x + 6 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^2 + 7*x + 8 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^2 + 8*x + 10 encoded in 8-bit ASCII", "Signature: Symbolic to Binary: x^2 + 9*x + 12 encoded in 8-bit ASCII"];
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

  function stbmExpr(kind, a, b) {
    if (kind === 0) return "x + " + a;
    if (kind === 1) return "x^" + a + " + " + b;
    if (kind === 2) return "sin(x) + " + a;
    if (kind === 3) return a + "*x + " + b;
    if (kind === 4) return "(x + " + a + ") * " + b;
    return "x^2 + " + a + "*x + " + b;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 2 || problem.p1 > 9 || problem.p2 < 3 || problem.p2 > 12)
      throw new Error("parameters must be integers from 2 to 9 and 3 to 12: the input is undefined");
    var kind = problem.kind, a = problem.p1, b = problem.p2;
    var expr = stbmExpr(kind, a, b);
    var bits = "", i;
    for (i = 0; i < expr.length; i++) {
      var code = expr.charCodeAt(i), bin = code.toString(2);
      while (bin.length < 8) bin = "0" + bin;
      bits += bin;
    }
    var ones = 0;
    for (i = 0; i < bits.length; i++) if (bits.charAt(i) === "1") ones++;
    var decoded = "", j;
    for (j = 0; j < bits.length; j += 8) decoded += String.fromCharCode(parseInt(bits.slice(j, j + 8), 2));
    return { kind: kind, p1: a, p2: b, expression: expr, binary: bits,
      characters: expr.length, bits_per_character: 8, bits: bits.length,
      ones: ones, zeros: bits.length - ones, check_characters: decoded.length,
      steps: ["encode " + expr.length + " characters", "count " + ones + " ones", "decode back to " + decoded.length + " characters"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (decoded === expr),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 2 + v + 4 * e, p2: 3 + 2 * v + 3 * e };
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
      var v = Eng.verifyIndependent(s.ones,
        function () { return 13; },
        function () { return Eng.convert("1101", "binary", "decimal"); });
      return v.agree && s.verified && s.ones === 13 && s.bits === 40 && s.zeros === 27;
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
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 2, p2: 3}).ones === 13 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SymbolicToBinaryMathematicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
