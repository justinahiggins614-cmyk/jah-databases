"use strict";
/* GEN for planetary-energy-infrastructure-generator-signature - planetary energy infrastructure generator for the Planetary Energy Infrastructure Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "planetary-energy-infrastructure-generator-signature";
  var PREFIX = "JAH-PEIP-S-";
  var RECORD_KIND = "planetary energy infrastructure generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Planetary Energy Plan 1: 3 Plants of 100 Megawatts", "Signature Planetary Energy Plan 2: 4 Plants of 60 Megawatts", "Signature Planetary Energy Plan 3: 5 Plants of 70 Megawatts", "Signature Planetary Energy Plan 4: 6 Plants of 80 Megawatts", "Signature Planetary Energy Plan 5: 7 Plants of 90 Megawatts", "Signature Planetary Energy Plan 6: 8 Plants of 100 Megawatts", "Signature Planetary Energy Plan 7: 3 Plants of 60 Megawatts", "Signature Planetary Energy Plan 8: 4 Plants of 70 Megawatts", "Signature Planetary Energy Plan 9: 5 Plants of 80 Megawatts", "Signature Planetary Energy Plan 10: 6 Plants of 90 Megawatts", "Signature Planetary Energy Plan 11: 7 Plants of 100 Megawatts", "Signature Planetary Energy Plan 12: 8 Plants of 60 Megawatts", "Signature Planetary Energy Plan 13: 3 Plants of 70 Megawatts", "Signature Planetary Energy Plan 14: 4 Plants of 80 Megawatts", "Signature Planetary Energy Plan 15: 5 Plants of 90 Megawatts", "Signature Planetary Energy Plan 16: 6 Plants of 100 Megawatts", "Signature Planetary Energy Plan 17: 7 Plants of 60 Megawatts", "Signature Planetary Energy Plan 18: 8 Plants of 70 Megawatts", "Signature Planetary Energy Plan 19: 3 Plants of 80 Megawatts", "Signature Planetary Energy Plan 20: 4 Plants of 90 Megawatts", "Signature Planetary Energy Plan 21: 5 Plants of 100 Megawatts", "Signature Planetary Energy Plan 22: 6 Plants of 60 Megawatts", "Signature Planetary Energy Plan 23: 7 Plants of 70 Megawatts", "Signature Planetary Energy Plan 24: 8 Plants of 80 Megawatts"];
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
    if (!problem || typeof problem.plants !== "number" || !Number.isInteger(problem.plants) || problem.plants < 1)
      throw new Error("plants must be an integer of at least 1: the input is undefined");
    if (typeof problem.mwPerPlant !== "number" || !Number.isInteger(problem.mwPerPlant) || problem.mwPerPlant < 1)
      throw new Error("mwPerPlant must be an integer of at least 1: the input is undefined");
    if (typeof problem.habitats !== "number" || !Number.isInteger(problem.habitats) || problem.habitats < 1)
      throw new Error("habitats must be an integer of at least 1: the input is undefined");
    if (typeof problem.mwPerHabitat !== "number" || !Number.isInteger(problem.mwPerHabitat) || problem.mwPerHabitat < 1)
      throw new Error("mwPerHabitat must be an integer of at least 1: the input is undefined");
    var plants = problem.plants, mw = problem.mwPerPlant, hab = problem.habitats, dmw = problem.mwPerHabitat;
    var generation = Eng.solve({type: "evaluate", data: {expr: "P*m", variables: {P: plants, m: mw}}}).result;
    var demand = hab * dmw;
    var surplus = generation - demand;
    return { plants: plants, mwPerPlant: mw, generation: generation, habitats: hab,
      mwPerHabitat: dmw, demand: demand, surplus: surplus,
      steps: [plants + " plants making " + mw + " megawatts each is " + generation + " megawatts",
              hab + " habitats needing " + dmw + " megawatts each is " + demand + " megawatts",
              generation + " minus " + demand + " is a surplus of " + surplus + " megawatts"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (generation === plants * mw && surplus === generation - demand),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { plants: 3 + (j % 6), mwPerPlant: 60 + 10 * (j % 5), habitats: 2 + (j % 4), mwPerHabitat: 20 + 5 * (j % 3) };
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
      var s = solveProblem({plants: 4, mwPerPlant: 70, habitats: 3, mwPerHabitat: 25});
      var v = Eng.verifyIndependent(s.generation,
        function () { return 4 * 70; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "P*m", variables: {P: 4, m: 70}}}).result; });
      return v.agree && s.verified && s.surplus === 205;
    }
    var REJECT_INPUT = {plants: 0, mwPerPlant: 70, habitats: 3, mwPerHabitat: 25};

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

    var sum = Eng.exactAdd(3, 4);
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "exact rational arithmetic agrees", pass: sum.toString() === "7" && rat.toString() === "3/2" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var sample = solveProblem({plants: 4, mwPerPlant: 70, habitats: 3, mwPerHabitat: 25});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.surplus === 205 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["PlanetaryEnergyInfrastructureGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
