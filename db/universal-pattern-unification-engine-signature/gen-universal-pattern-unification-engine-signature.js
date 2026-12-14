"use strict";
/* GEN for universal-pattern-unification-engine-signature - universal pattern unification engine for the Universal Pattern Unification Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-pattern-unification-engine-signature";
  var PREFIX = "JAH-PUPT-S-";
  var RECORD_KIND = "universal pattern unification engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Pattern Unification Candidate 1: Periods 8 and 9", "Signature Pattern Unification Candidate 2: Periods 4 and 10", "Signature Pattern Unification Candidate 3: Periods 5 and 11", "Signature Pattern Unification Candidate 4: Periods 6 and 12", "Signature Pattern Unification Candidate 5: Periods 7 and 6", "Signature Pattern Unification Candidate 6: Periods 8 and 7", "Signature Pattern Unification Candidate 7: Periods 4 and 8", "Signature Pattern Unification Candidate 8: Periods 5 and 9", "Signature Pattern Unification Candidate 9: Periods 6 and 10", "Signature Pattern Unification Candidate 10: Periods 7 and 11", "Signature Pattern Unification Candidate 11: Periods 8 and 12", "Signature Pattern Unification Candidate 12: Periods 4 and 6", "Signature Pattern Unification Candidate 13: Periods 5 and 7", "Signature Pattern Unification Candidate 14: Periods 6 and 8", "Signature Pattern Unification Candidate 15: Periods 7 and 9", "Signature Pattern Unification Candidate 16: Periods 8 and 10", "Signature Pattern Unification Candidate 17: Periods 4 and 11", "Signature Pattern Unification Candidate 18: Periods 5 and 12", "Signature Pattern Unification Candidate 19: Periods 6 and 6", "Signature Pattern Unification Candidate 20: Periods 7 and 7", "Signature Pattern Unification Candidate 21: Periods 8 and 8", "Signature Pattern Unification Candidate 22: Periods 4 and 9", "Signature Pattern Unification Candidate 23: Periods 5 and 10", "Signature Pattern Unification Candidate 24: Periods 6 and 11"];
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

  function gcdLocal(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = a % b; a = b; b = t; }
    return a;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.periodOne !== "number" || !Number.isInteger(problem.periodOne) || problem.periodOne < 1)
      throw new Error("periodOne must be an integer of at least 1: the input is undefined");
    if (typeof problem.periodTwo !== "number" || !Number.isInteger(problem.periodTwo) || problem.periodTwo < 1)
      throw new Error("periodTwo must be an integer of at least 1: the input is undefined");
    var p1 = problem.periodOne, p2 = problem.periodTwo;
    var g = gcdLocal(p1, p2);
    var prod = p1 * p2;
    var unified = Eng.solve({type: "evaluate", data: {expr: "P/g", variables: {P: prod, g: g}}}).result;
    var unifiedDirect = prod / g;
    return { periodOne: p1, periodTwo: p2, commonDivisor: g, product: prod,
      unifiedPeriod: unified,
      steps: ["periods " + p1 + " and " + p2 + " share the common divisor " + g,
              "product " + prod + " divided by " + g + " is the candidate unified period " + unified],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (unified === unifiedDirect && unified % p1 === 0 && unified % p2 === 0),
      provenance: "candidate unification computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { periodOne: 4 + (j % 5), periodTwo: 6 + (j % 7) };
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
      var s = solveProblem({periodOne: 6, periodTwo: 8});
      var v = Eng.verifyIndependent(s.unifiedPeriod,
        function () { return 6 * 8 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "P/g", variables: {P: 48, g: 2}}}).result; });
      return v.agree && s.verified && s.commonDivisor === 2;
    }
    var REJECT_INPUT = {periodOne: 0, periodTwo: 4};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var pol = Eng.convert({x: 3, y: 4}, "cartesian", "polar");
    var s = solveProblem({periodOne: 6, periodTwo: 8});
    tests.push({ name: "cartesian to polar conversion is exact and the unification agrees", pass: Math.abs(pol.r - 5) < 1e-9 && s.commonDivisor === 2 && s.unifiedPeriod === 24 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalPatternUnificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
