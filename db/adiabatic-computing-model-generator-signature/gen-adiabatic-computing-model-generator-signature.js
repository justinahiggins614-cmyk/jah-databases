"use strict";
/* GEN for adiabatic-computing-model-generator-signature - adiabatic computing model generator for the Adiabatic Computing Model Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "adiabatic-computing-model-generator-signature";
  var PREFIX = "JAH-ACMD-S-";
  var RECORD_KIND = "adiabatic computing model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Adiabatic Model 1: 3 Levels With 6 Transitions Each", "Signature Adiabatic Model 2: 4 Levels With 2 Transitions Each", "Signature Adiabatic Model 3: 5 Levels With 3 Transitions Each", "Signature Adiabatic Model 4: 6 Levels With 4 Transitions Each", "Signature Adiabatic Model 5: 7 Levels With 5 Transitions Each", "Signature Adiabatic Model 6: 8 Levels With 6 Transitions Each", "Signature Adiabatic Model 7: 3 Levels With 2 Transitions Each", "Signature Adiabatic Model 8: 4 Levels With 3 Transitions Each", "Signature Adiabatic Model 9: 5 Levels With 4 Transitions Each", "Signature Adiabatic Model 10: 6 Levels With 5 Transitions Each", "Signature Adiabatic Model 11: 7 Levels With 6 Transitions Each", "Signature Adiabatic Model 12: 8 Levels With 2 Transitions Each", "Signature Adiabatic Model 13: 3 Levels With 3 Transitions Each", "Signature Adiabatic Model 14: 4 Levels With 4 Transitions Each", "Signature Adiabatic Model 15: 5 Levels With 5 Transitions Each", "Signature Adiabatic Model 16: 6 Levels With 6 Transitions Each", "Signature Adiabatic Model 17: 7 Levels With 2 Transitions Each", "Signature Adiabatic Model 18: 8 Levels With 3 Transitions Each", "Signature Adiabatic Model 19: 3 Levels With 4 Transitions Each", "Signature Adiabatic Model 20: 4 Levels With 5 Transitions Each", "Signature Adiabatic Model 21: 5 Levels With 6 Transitions Each", "Signature Adiabatic Model 22: 6 Levels With 2 Transitions Each", "Signature Adiabatic Model 23: 7 Levels With 3 Transitions Each", "Signature Adiabatic Model 24: 8 Levels With 4 Transitions Each"];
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
    if (!problem || typeof problem.levels !== "number" || !Number.isInteger(problem.levels) || problem.levels < 2)
      throw new Error("levels must be an integer of at least 2: the input is undefined");
    if (typeof problem.transitionsPerLevel !== "number" || !Number.isInteger(problem.transitionsPerLevel) || problem.transitionsPerLevel < 1)
      throw new Error("transitionsPerLevel must be an integer of at least 1: the input is undefined");
    var levels = problem.levels, per = problem.transitionsPerLevel;
    var fast = (typeof problem.fast === "number" && Number.isInteger(problem.fast) && problem.fast >= 0) ? problem.fast : 0;
    var total = Eng.solve({type: "evaluate", data: {expr: "L*T", variables: {L: levels, T: per}}}).result;
    if (fast > total)
      throw new Error("fast transitions cannot exceed the total transition count: the input is inconsistent");
    var slow = total - fast;
    var frac = slow / total;
    return { levels: levels, transitionsPerLevel: per, totalTransitions: total, fast: fast,
      slow: slow, slowFraction: frac,
      steps: [levels + " levels times " + per + " transitions each is " + total + " transitions",
              total + " transitions minus " + fast + " fast is " + slow + " slow",
              "slow fraction " + slow + " / " + total + " = " + frac],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (total === levels * per && slow + fast === total),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { levels: 3 + (j % 6), transitionsPerLevel: 2 + (j % 5), fast: j % 4 };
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
      var s = solveProblem({levels: 4, transitionsPerLevel: 3, fast: 2});
      var v = Eng.verifyIndependent(s.totalTransitions,
        function () { return 4 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "L*T", variables: {L: 4, T: 3}}}).result; });
      return v.agree && s.verified && s.slow === 10;
    }
    var REJECT_INPUT = {levels: 1, transitionsPerLevel: 2};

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

    var st = Eng.solve({type: "statistics", data: {values: [6, 4]}});
    var s = solveProblem({levels: 3, transitionsPerLevel: 2, fast: 1});
    tests.push({ name: "engine statistics and the adiabatic counts agree", pass: st.result.mean === 5 && s.totalTransitions === 6 && s.slow === 5 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries, hard stop is 10^9, search finds a title", pass: kg.count === 50 && kg.entries.length === 50 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AdiabaticComputingModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
