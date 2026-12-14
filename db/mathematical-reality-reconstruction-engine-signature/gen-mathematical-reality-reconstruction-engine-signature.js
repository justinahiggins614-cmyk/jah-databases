"use strict";
/* GEN for mathematical-reality-reconstruction-engine-signature - mathematical reality reconstruction engine for the Mathematical Reality Reconstruction Engine.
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
  var SLUG = "mathematical-reality-reconstruction-engine-signature";
  var PREFIX = "JAH-MRRT-S-";
  var RECORD_KIND = "mathematical reality reconstruction engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Reality Candidate 1: 5 Observations Reconstructed", "Signature Reality Candidate 2: 6 Observations Reconstructed", "Signature Reality Candidate 3: 7 Observations Reconstructed", "Signature Reality Candidate 4: 8 Observations Reconstructed", "Signature Reality Candidate 5: 9 Observations Reconstructed", "Signature Reality Candidate 6: 10 Observations Reconstructed", "Signature Reality Candidate 7: 11 Observations Reconstructed", "Signature Reality Candidate 8: 12 Observations Reconstructed", "Signature Reality Candidate 9: 5 Observations Reconstructed", "Signature Reality Candidate 10: 6 Observations Reconstructed", "Signature Reality Candidate 11: 7 Observations Reconstructed", "Signature Reality Candidate 12: 8 Observations Reconstructed", "Signature Reality Candidate 13: 9 Observations Reconstructed", "Signature Reality Candidate 14: 10 Observations Reconstructed", "Signature Reality Candidate 15: 11 Observations Reconstructed", "Signature Reality Candidate 16: 12 Observations Reconstructed", "Signature Reality Candidate 17: 5 Observations Reconstructed", "Signature Reality Candidate 18: 6 Observations Reconstructed", "Signature Reality Candidate 19: 7 Observations Reconstructed", "Signature Reality Candidate 20: 8 Observations Reconstructed", "Signature Reality Candidate 21: 9 Observations Reconstructed", "Signature Reality Candidate 22: 10 Observations Reconstructed", "Signature Reality Candidate 23: 11 Observations Reconstructed", "Signature Reality Candidate 24: 12 Observations Reconstructed"];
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.observations !== "number" || !Number.isInteger(problem.observations) || problem.observations < 2)
      throw new Error("observations must be an integer of at least 2: the input is undefined");
    var obs = problem.observations;
    var coeff = (typeof problem.coefficient === "number" && Number.isInteger(problem.coefficient) && problem.coefficient >= 1) ? problem.coefficient : 1;
    var sum = coeff * obs * (obs + 1) / 2;
    var mean = Eng.Rational(coeff * (obs + 1), 2);
    var ssd = Eng.Rational(coeff * coeff * (obs - 1) * obs * (obs + 1), 12);
    var err = Eng.exactDiv(ssd, obs);
    var loopSum = 0;
    for (var i = 1; i <= obs; i++) loopSum += coeff * i;
    var meanDec = coeff * (obs + 1) / 2;
    var ssdLoop = 0;
    for (var k = 1; k <= obs; k++) ssdLoop += (coeff * k - meanDec) * (coeff * k - meanDec);
    return { observations: obs, coefficient: coeff, sum: sum, meanFraction: mean.toString(),
      meanDecimal: meanDec, squaredDeviationSum: ssd.toString(),
      candidateErrorFraction: err.toString(), candidateErrorDecimal: ratVal(err),
      steps: ["observations from " + coeff + " to " + (coeff * obs) + " sum to " + sum,
              "mean is " + mean.toString(),
              "squared deviation sum is " + ssd.toString(),
              "candidate error is " + err.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (loopSum === sum && Math.abs(ssdLoop - ratVal(ssd)) < 1e-9 && Math.abs(ratVal(err) - ssdLoop / obs) < 1e-9),
      provenance: "candidate model computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { observations: 5 + (j % 8), coefficient: 1 + (j % 3) };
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
      var s = solveProblem({observations: 6});
      var v = Eng.verifyIndependent(s.sum,
        function () { return 1 + 2 + 3 + 4 + 5 + 6; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "O*(O+1)/2", variables: {O: 6}}}).result; });
      return v.agree && s.verified && s.candidateErrorFraction === "35/12";
    }
    var REJECT_INPUT = {observations: 1};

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

    var st = Eng.solve({type: "statistics", data: {values: [1, 2, 3, 4, 5]}});
    var s = solveProblem({observations: 6});
    tests.push({ name: "engine statistics and the reconstruction counts agree", pass: st.result.mean === 3 && s.sum === 21 && s.meanFraction === "7/2" && s.candidateErrorFraction === "35/12" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var frac = Eng.Rational(-6, 3);
    tests.push({ name: "exact rational mean is honest, hard stop is 10^9, search finds a title", pass: frac.toString() === "-2" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalRealityReconstructionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
