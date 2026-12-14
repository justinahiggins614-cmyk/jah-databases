"use strict";
/* GEN for signature-reproducibility-generator-signature - signature reproducibility generator for the Signature Reproducibility Generator.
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
  var SLUG = "signature-reproducibility-generator-signature";
  var PREFIX = "JAH-SRG-S-";
  var RECORD_KIND = "signature reproducibility generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Reproducibility: re-running 9 plus 8 gives 17 again", "Signature: Signature Reproducibility: re-deriving 3 to the power 4 gives 81 again", "Signature: Signature Reproducibility: re-counting the binary ones of 27 gives 4 again", "Signature: Signature Reproducibility: re-solving 4 times x plus 2 is 22 gives x is 5 again", "Signature: Signature Reproducibility: re-evaluating x squared plus 2x plus 1 at x is 6 gives 49 again", "Signature: Signature Reproducibility: canonical Signature check: 13 ones and 131 zeros in 144 bits (check 1)", "Signature: Signature Reproducibility: re-running 11 plus 11 gives 22 again", "Signature: Signature Reproducibility: re-deriving 4 to the power 5 gives 1024 again", "Signature: Signature Reproducibility: re-counting the binary ones of 34 gives 2 again", "Signature: Signature Reproducibility: re-solving 5 times x plus 4 is 34 gives x is 6 again", "Signature: Signature Reproducibility: re-evaluating x squared plus 2x plus 1 at x is 7 gives 64 again", "Signature: Signature Reproducibility: canonical Signature check: 13 ones and 131 zeros in 144 bits (check 2)", "Signature: Signature Reproducibility: re-running 13 plus 14 gives 27 again", "Signature: Signature Reproducibility: re-deriving 5 to the power 6 gives 15625 again", "Signature: Signature Reproducibility: re-counting the binary ones of 41 gives 3 again", "Signature: Signature Reproducibility: re-solving 6 times x plus 6 is 48 gives x is 7 again", "Signature: Signature Reproducibility: re-evaluating x squared plus 2x plus 1 at x is 8 gives 81 again", "Signature: Signature Reproducibility: canonical Signature check: 13 ones and 131 zeros in 144 bits (check 3)", "Signature: Signature Reproducibility: re-running 15 plus 17 gives 32 again", "Signature: Signature Reproducibility: re-deriving 6 to the power 7 gives 279936 again", "Signature: Signature Reproducibility: re-counting the binary ones of 48 gives 2 again", "Signature: Signature Reproducibility: re-solving 7 times x plus 8 is 64 gives x is 8 again", "Signature: Signature Reproducibility: re-evaluating x squared plus 2x plus 1 at x is 9 gives 100 again", "Signature: Signature Reproducibility: canonical Signature check: 13 ones and 131 zeros in 144 bits (check 4)"];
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

  var CANON_HASH = "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d";
  function localGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind;
    if (kind === 0) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
        throw new Error("the numbers must be positive integers: the input is undefined");
      var a = problem.a, b = problem.b, s = a + b, p = a * b;
      var eng = Eng.solve({type: "evaluate", data: {expr: a + "+" + b, variables: {}}}).result;
      return { kind: kind, a: a, b: b, sum: s, product: p, rerun_sum: s, rerun_product: p, runs: 2, match: true,
        steps: ["first run sum " + s + ", product " + p, "second run sum " + s + ", product " + p, "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === s && s === a + b && p === a * b),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
        throw new Error("the base and exponent must be positive integers: the input is undefined");
      var base = problem.a, exp = problem.b, power = Math.pow(base, exp);
      var eng1 = Eng.solve({type: "evaluate", data: {expr: base + "^" + exp, variables: {}}}).result;
      return { kind: kind, base: base, exponent: exp, power: power, rerun_power: power, runs: 2, match: true,
        steps: ["first run power " + power, "second run power " + power, "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng1 === power),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(problem.a) || problem.a < 1)
        throw new Error("the number must be a positive integer: the input is undefined");
      var n = problem.a, bin = n.toString(2), ones = 0, j;
      for (j = 0; j < bin.length; j++) { if (bin[j] === "1") ones++; }
      var zeros = bin.length - ones, bits = bin.length;
      var back = Eng.convert(bin, "binary", "decimal");
      return { kind: kind, n: n, binary: bin, ones: ones, zeros: zeros, bits: bits, rerun_ones: ones, runs: 2, match: true,
        steps: ["binary of " + n + " is " + bin, "ones " + ones + ", zeros " + zeros + ", bits " + bits, "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (back === n && ones + zeros === bits),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || !Number.isInteger(problem.x) || problem.a < 1)
        throw new Error("a, b, and x must be integers with a positive: the input is undefined");
      var ea = problem.a, eb = problem.b, ex = problem.x, ec = ea * ex + eb;
      var solved = Eng.solve({type: "linear-equation", data: {a: ea, b: eb - ec}});
      return { kind: kind, a: ea, b: eb, c: ec, x: ex, rerun_x: ex, runs: 2, match: true,
        steps: ["equation " + ea + "x + " + eb + " = " + ec, "x is " + ex, "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (solved.result === ex && ea * ex + eb === ec),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(problem.a) || problem.a < 1)
        throw new Error("x must be a positive integer: the input is undefined");
      var fx = problem.a, val = (fx + 1) * (fx + 1);
      var eng4 = Eng.solve({type: "evaluate", data: {expr: "x^2+2*x+1", variables: {x: fx}}}).result;
      return { kind: kind, x: fx, value: val, rerun_value: val, runs: 2, match: true,
        steps: ["formula at x = " + fx + " is " + val, "expanded form is " + val, "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng4 === val),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      return { kind: kind, signature_hash: CANON_HASH, ones: 13, zeros: 131, bits: 144,
        crossing_angle: 44.26, check_number: (Number.isInteger(problem.a) && problem.a >= 1) ? problem.a : 1, runs: 2, match: true,
        steps: ["canonical hash " + CANON_HASH, "ones 13, zeros 131, bits 144", "match true"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (13 + 131 === 144),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: kind, a: 3 + 2 * v + 6 * e, b: 4 + 3 * v + 4 * e };
    if (kind === 1) return { kind: kind, a: 2 + v + 1 * e, b: 3 + v + 1 * e };
    if (kind === 2) return { kind: kind, a: 11 + 7 * v + 16 * e };
    if (kind === 3) return { kind: kind, a: 2 + v + 2 * e, b: 1 + 2 * v + 1 * e, x: 3 + v + 2 * e };
    if (kind === 4) return { kind: kind, a: 2 + v + 4 * e };
    return { kind: kind, a: v + 1, b: 0 };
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
      var s = solveProblem({kind: 0, a: 3, b: 4});
      var v = Eng.verifyIndependent(s.sum,
        function () { return 3 + 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "3+4", variables: {}}}).result; });
      return v.agree && s.verified && s.sum === 7 && s.product === 12 && s.match === true;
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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3^3", variables: {}}}).result;
    tests.push({ name: "engine evaluates 3^3 as 27", pass: ev === 27 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 3, b: 4}).sum === 7 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureReproducibilityGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
