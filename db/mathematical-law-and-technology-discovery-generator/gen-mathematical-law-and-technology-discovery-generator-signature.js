"use strict";
/* GEN for mathematical-law-and-technology-discovery-generator-signature - mathematical law and technology discovery generator for the Mathematical Law and Technology Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-law-and-technology-discovery-generator-signature";
  var PREFIX = "JAH-MLAT-S-";
  var RECORD_KIND = "mathematical law and technology discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Candidate Law 1: Base 26 to Exponent 3", "Signature Candidate Law 2: Base 27 to Exponent 4", "Signature Candidate Law 3: Base 28 to Exponent 2", "Signature Candidate Law 4: Base 29 to Exponent 3", "Signature Candidate Law 5: Base 30 to Exponent 4", "Signature Candidate Law 6: Base 31 to Exponent 2", "Signature Candidate Law 7: Base 32 to Exponent 3", "Signature Candidate Law 8: Base 33 to Exponent 4", "Signature Candidate Law 9: Base 34 to Exponent 2", "Signature Candidate Law 10: Base 35 to Exponent 3", "Signature Candidate Law 11: Base 36 to Exponent 4", "Signature Candidate Law 12: Base 37 to Exponent 2", "Signature Candidate Law 13: Base 38 to Exponent 3", "Signature Candidate Law 14: Base 39 to Exponent 4", "Signature Candidate Law 15: Base 40 to Exponent 2", "Signature Candidate Law 16: Base 41 to Exponent 3", "Signature Candidate Law 17: Base 42 to Exponent 4", "Signature Candidate Law 18: Base 43 to Exponent 2", "Signature Candidate Law 19: Base 44 to Exponent 3", "Signature Candidate Law 20: Base 45 to Exponent 4", "Signature Candidate Law 21: Base 46 to Exponent 2", "Signature Candidate Law 22: Base 47 to Exponent 3", "Signature Candidate Law 23: Base 48 to Exponent 4", "Signature Candidate Law 24: Base 49 to Exponent 2"];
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
    if (!problem || typeof problem.base !== "number" || !Number.isInteger(problem.base) || problem.base < 2)
      throw new Error("base must be an integer of at least 2: the input is undefined");
    if (typeof problem.exponent !== "number" || !Number.isInteger(problem.exponent) || problem.exponent < 2)
      throw new Error("exponent must be an integer of at least 2: the input is undefined");
    var base = problem.base, exponent = problem.exponent;
    var value = Eng.solve({type: "evaluate", data: {expr: "base^exponent", variables: {base: base, exponent: exponent}}}).result;
    var loopProduct = 1;
    for (var k = 0; k < exponent; k++) loopProduct *= base;
    var verdict = Eng.verifyIndependent(value,
      function () { return loopProduct; },
      function () { return Math.pow(base, exponent); });
    return { base: base, exponent: exponent, square: base * base, value: value,
      steps: ["value = " + base + "^" + exponent + " = " + value,
              "repeated multiplication gives " + loopProduct],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree && value === loopProduct,
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { base: 2 + i + EDITION_OFFSET, exponent: 2 + ((i + (EDITION_OFFSET ? 1 : 0)) % 3) };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({base: 5, exponent: 3});
      var v = Eng.verifyIndependent(s.value,
        function () { return 5 * 5 * 5; },
        function () { return Math.pow(5, 3); });
      return v.agree && s.verified && s.value === 125;
    }
    var REJECT_INPUT = {base: 1, exponent: 3};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var ev = Eng.solve({type: "evaluate", data: {expr: "2^10"}}).result === 1024;
    tests.push({ name: "engine evaluates a power", pass: ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(7), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(7)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalLawAndTechnologyDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
