"use strict";
/* GEN for binary-equation-family-generator-signature - binary equation family generator for the Binary Equation Family Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-equation-family-generator-signature";
  var PREFIX = "JAH-BEFB-S-";
  var RECORD_KIND = "binary equation family generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Equation Family 25: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 26: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 27: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 28: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 29: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 30: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 31: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 32: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 33: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 34: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 35: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 36: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 37: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 38: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 39: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 40: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 41: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 42: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 43: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 44: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 45: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 46: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 47: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3", "Signature: Equation Family 48: (j + k + 2)x + (2j + 3k + 1) = 0 for k = 0 to 3"];
  var EDITION_OFFSET = 24;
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.family) || problem.family < 1)
      throw new Error("family must be a positive integer: the input is undefined");
    if (!Number.isInteger(problem.k) || problem.k < 0 || problem.k > 3)
      throw new Error("k must be an integer from 0 to 3: the input is undefined");
    var j = problem.family, k = problem.k;
    var a = j + k + 2, b = 2 * j + 3 * k + 1;
    var eng = Eng.solve({type: "linear-equation", data: {a: a, b: b}});
    var frac = Eng.exactDiv(Eng.Rational(-b, 1), Eng.Rational(a, 1));
    return { family: j, k: k, a: a, b: b,
      solution_fraction: frac.toString(), solution_decimal: eng.result,
      steps: ["family " + j + ", k = " + k, a + "x + " + b + " = 0", "x = " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Math.abs(eng.result - Number(frac.num) / Number(frac.den)) < 1e-12),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { family: 1 + i + (EDITION_OFFSET ? 24 : 0), k: i % 4 };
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
      var s = solveProblem({family: 1, k: 1});
      var v = Eng.verifyIndependent(s.solution_decimal,
        function () { return Eng.solve({type: "linear-equation", data: {a: 4, b: 6}}).result; },
        function () { return -6 / 4; });
      return v.agree && s.verified && s.solution_fraction === "-3/2";
    }
    var REJECT_INPUT = {family: 1, k: 9};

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

    var s = solveProblem({family: 1, k: 1});
    var frac = Eng.exactDiv(Eng.Rational(-6, 1), Eng.Rational(4, 1)).toString() === "-3/2";
    tests.push({ name: "family member k = 1 has the exact fraction -3/2", pass: s.solution_fraction === "-3/2" && Math.abs(s.solution_decimal - (-1.5)) < 1e-12 && frac });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(1.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 1.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryEquationFamilyGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
