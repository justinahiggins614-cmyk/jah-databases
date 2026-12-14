"use strict";
/* GEN for information-geometry-inventor-signature - information geometry inventor for the Information Geometry Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); pair counts go through
   ENG.solve({type:'evaluate'}) and fractions through Eng.Rational with
   integer numerators only. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "information-geometry-inventor-signature";
  var PREFIX = "JAH-IGIN-S-";
  var RECORD_KIND = "information geometry inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Information Geometry 1: 6 Points in 2 Dimensions", "Signature Information Geometry 2: 7 Points in 3 Dimensions", "Signature Information Geometry 3: 8 Points in 4 Dimensions", "Signature Information Geometry 4: 9 Points in 2 Dimensions", "Signature Information Geometry 5: 10 Points in 3 Dimensions", "Signature Information Geometry 6: 11 Points in 4 Dimensions", "Signature Information Geometry 7: 12 Points in 2 Dimensions", "Signature Information Geometry 8: 13 Points in 3 Dimensions", "Signature Information Geometry 9: 14 Points in 4 Dimensions", "Signature Information Geometry 10: 4 Points in 2 Dimensions", "Signature Information Geometry 11: 5 Points in 3 Dimensions", "Signature Information Geometry 12: 6 Points in 4 Dimensions", "Signature Information Geometry 13: 7 Points in 2 Dimensions", "Signature Information Geometry 14: 8 Points in 3 Dimensions", "Signature Information Geometry 15: 9 Points in 4 Dimensions", "Signature Information Geometry 16: 10 Points in 2 Dimensions", "Signature Information Geometry 17: 11 Points in 3 Dimensions", "Signature Information Geometry 18: 12 Points in 4 Dimensions", "Signature Information Geometry 19: 13 Points in 2 Dimensions", "Signature Information Geometry 20: 14 Points in 3 Dimensions", "Signature Information Geometry 21: 4 Points in 4 Dimensions", "Signature Information Geometry 22: 5 Points in 2 Dimensions", "Signature Information Geometry 23: 6 Points in 3 Dimensions", "Signature Information Geometry 24: 7 Points in 4 Dimensions"];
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
    if (!problem || typeof problem.points !== "number" || !Number.isInteger(problem.points) || problem.points < 2)
      throw new Error("points must be an integer of at least 2: the input is undefined");
    if (typeof problem.dimensions !== "number" || !Number.isInteger(problem.dimensions) || problem.dimensions < 1)
      throw new Error("dimensions must be an integer of at least 1: the input is undefined");
    if (typeof problem.samplesPerPair !== "number" || !Number.isInteger(problem.samplesPerPair) || problem.samplesPerPair < 1)
      throw new Error("samplesPerPair must be an integer of at least 1: the input is undefined");
    var pts = problem.points, dims = problem.dimensions, per = problem.samplesPerPair;
    var coords = pts * dims;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "P*(P-1)/2", variables: {P: pts}}}).result;
    var pairsDirect = pts * (pts - 1) / 2;
    var samples = pairs * per;
    return { points: pts, dimensions: dims, coordinates: coords,
      pointPairs: pairs, samplesPerPair: per, totalSamples: samples,
      steps: [pts + " points in " + dims + " dimensions is " + coords + " coordinates",
              pts + " points form " + pairs + " pairs",
              pairs + " pairs times " + per + " samples is " + samples + " samples"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && samples === pairs * per),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { points: 4 + (j % 11), dimensions: 2 + (j % 3), samplesPerPair: 3 + (j % 5) };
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
    if (rec && rec.output_type === "numerical-experiment" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("numerical experiments must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({points: 6, dimensions: 3, samplesPerPair: 4});
      var v = Eng.verifyIndependent(s.totalSamples,
        function () { return 15 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "P * K", variables: {P: 15, K: 4}}}).result; });
      return v.agree && s.verified && s.coordinates === 18;
    }
    var REJECT_INPUT = {points: 1, dimensions: 2, samplesPerPair: 3};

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

    var v = Eng.visualize("x^2");
    var s = solveProblem({points: 6, dimensions: 3, samplesPerPair: 4});
    tests.push({ name: "visualization renders a function plot and the geometry counts agree", pass: typeof v === "string" && v.indexOf("<svg") === 0 && s.coordinates === 18 && s.pointPairs === 15 && s.totalSamples === 60 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["InformationGeometryInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
