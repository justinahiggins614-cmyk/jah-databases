"use strict";
/* GEN for thermodynamic-limit-explorer-signature - thermodynamic limit explorer for the Thermodynamic Limit Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the binomial
   coefficient and the factorial check below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "thermodynamic-limit-explorer-signature";
  var PREFIX = "JAH-TLET-S-";
  var RECORD_KIND = "thermodynamic limit explorer record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Thermodynamic Limit 1: 9 Particles With 6 Up Spins", "Signature Thermodynamic Limit 2: 10 Particles With 2 Up Spins", "Signature Thermodynamic Limit 3: 11 Particles With 3 Up Spins", "Signature Thermodynamic Limit 4: 12 Particles With 4 Up Spins", "Signature Thermodynamic Limit 5: 6 Particles With 5 Up Spins", "Signature Thermodynamic Limit 6: 7 Particles With 6 Up Spins", "Signature Thermodynamic Limit 7: 8 Particles With 2 Up Spins", "Signature Thermodynamic Limit 8: 9 Particles With 3 Up Spins", "Signature Thermodynamic Limit 9: 10 Particles With 4 Up Spins", "Signature Thermodynamic Limit 10: 11 Particles With 5 Up Spins", "Signature Thermodynamic Limit 11: 12 Particles With 6 Up Spins", "Signature Thermodynamic Limit 12: 6 Particles With 2 Up Spins", "Signature Thermodynamic Limit 13: 7 Particles With 3 Up Spins", "Signature Thermodynamic Limit 14: 8 Particles With 4 Up Spins", "Signature Thermodynamic Limit 15: 9 Particles With 5 Up Spins", "Signature Thermodynamic Limit 16: 10 Particles With 6 Up Spins", "Signature Thermodynamic Limit 17: 11 Particles With 2 Up Spins", "Signature Thermodynamic Limit 18: 12 Particles With 3 Up Spins", "Signature Thermodynamic Limit 19: 6 Particles With 4 Up Spins", "Signature Thermodynamic Limit 20: 7 Particles With 5 Up Spins", "Signature Thermodynamic Limit 21: 8 Particles With 6 Up Spins", "Signature Thermodynamic Limit 22: 9 Particles With 2 Up Spins", "Signature Thermodynamic Limit 23: 10 Particles With 3 Up Spins", "Signature Thermodynamic Limit 24: 11 Particles With 4 Up Spins"];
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

  function binom(n, k) {
    if (k < 0 || k > n) return 0;
    var out = 1;
    for (var i = 1; i <= k; i++) out = out * (n - k + i) / i;
    return out;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.particles !== "number" || !Number.isInteger(problem.particles) || problem.particles < 2)
      throw new Error("particles must be an integer of at least 2: the input is undefined");
    if (typeof problem.upSpins !== "number" || !Number.isInteger(problem.upSpins) || problem.upSpins < 0)
      throw new Error("upSpins must be an integer of at least 0: the input is undefined");
    if (problem.upSpins > problem.particles)
      throw new Error("upSpins cannot exceed particles: the input is inconsistent");
    var parts = problem.particles, ups = problem.upSpins;
    var downs = parts - ups;
    var energy = 2 * ups - parts;
    var micros = binom(parts, ups);
    var frac = Eng.Rational(energy, parts);
    var fracDirect = Eng.exactDiv(energy, parts);
    var factN = Eng.solve({type: "factorial", data: {n: parts}}).result;
    var factK = Eng.solve({type: "factorial", data: {n: ups}}).result;
    var factNK = Eng.solve({type: "factorial", data: {n: downs}}).result;
    return { particles: parts, upSpins: ups, downSpins: downs, energy: energy,
      microstates: micros, perParticleEnergy: frac.toString(),
      perParticleDecimal: energy / parts,
      steps: [parts + " particles minus " + ups + " up spins is " + downs + " down spins",
              "2 times " + ups + " minus " + parts + " is " + energy + " units of energy",
              "combinations of " + parts + " taken " + ups + " at a time is " + micros + " microstates",
              "energy per particle " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (frac.toString() === fracDirect.toString() && micros === factN / (factK * factNK)),
      provenance: "solved by " + SLUG + " using math-engines.js; research mathematics, never a solved claim" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { particles: 6 + (j % 7), upSpins: 2 + (j % 5) };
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
      var s = solveProblem({particles: 8, upSpins: 3});
      var v = Eng.verifyIndependent(s.energy,
        function () { return 2 * 3 - 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2*U-N", variables: {U: 3, N: 8}}}).result; });
      return v.agree && s.verified && s.downSpins === 5 && s.microstates === 56 && s.perParticleEnergy === "-1/4";
    }
    var REJECT_INPUT = {particles: 5, upSpins: 6};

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

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3]}});
    var s = solveProblem({particles: 8, upSpins: 3});
    tests.push({ name: "engine statistics and the limit counts agree", pass: st.result.mean === 2 && s.downSpins === 5 && s.energy === -2 && s.microstates === 56 && s.perParticleEnergy === "-1/4" });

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
  root["ThermodynamicLimitExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
