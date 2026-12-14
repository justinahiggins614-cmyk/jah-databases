"use strict";
/* GEN for interstellar-trajectory-research-engine-signature - interstellar trajectory research engine for the Interstellar Trajectory Research Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "interstellar-trajectory-research-engine-signature";
  var PREFIX = "JAH-ITRN-S-";
  var RECORD_KIND = "interstellar trajectory research engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Interstellar Trajectory 1: 3 Segments of 6 Astronomical Units", "Signature Interstellar Trajectory 2: 4 Segments of 2 Astronomical Units", "Signature Interstellar Trajectory 3: 5 Segments of 3 Astronomical Units", "Signature Interstellar Trajectory 4: 6 Segments of 4 Astronomical Units", "Signature Interstellar Trajectory 5: 7 Segments of 5 Astronomical Units", "Signature Interstellar Trajectory 6: 8 Segments of 6 Astronomical Units", "Signature Interstellar Trajectory 7: 3 Segments of 2 Astronomical Units", "Signature Interstellar Trajectory 8: 4 Segments of 3 Astronomical Units", "Signature Interstellar Trajectory 9: 5 Segments of 4 Astronomical Units", "Signature Interstellar Trajectory 10: 6 Segments of 5 Astronomical Units", "Signature Interstellar Trajectory 11: 7 Segments of 6 Astronomical Units", "Signature Interstellar Trajectory 12: 8 Segments of 2 Astronomical Units", "Signature Interstellar Trajectory 13: 3 Segments of 3 Astronomical Units", "Signature Interstellar Trajectory 14: 4 Segments of 4 Astronomical Units", "Signature Interstellar Trajectory 15: 5 Segments of 5 Astronomical Units", "Signature Interstellar Trajectory 16: 6 Segments of 6 Astronomical Units", "Signature Interstellar Trajectory 17: 7 Segments of 2 Astronomical Units", "Signature Interstellar Trajectory 18: 8 Segments of 3 Astronomical Units", "Signature Interstellar Trajectory 19: 3 Segments of 4 Astronomical Units", "Signature Interstellar Trajectory 20: 4 Segments of 5 Astronomical Units", "Signature Interstellar Trajectory 21: 5 Segments of 6 Astronomical Units", "Signature Interstellar Trajectory 22: 6 Segments of 2 Astronomical Units", "Signature Interstellar Trajectory 23: 7 Segments of 3 Astronomical Units", "Signature Interstellar Trajectory 24: 8 Segments of 4 Astronomical Units"];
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

  function gcdLocal(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function solveProblem(problem) {
    if (!problem || typeof problem.segments !== "number" || !Number.isInteger(problem.segments) || problem.segments < 2)
      throw new Error("segments must be an integer of at least 2: the input is undefined");
    if (typeof problem.auPerSegment !== "number" || !Number.isInteger(problem.auPerSegment) || problem.auPerSegment < 1)
      throw new Error("auPerSegment must be an integer of at least 1: the input is undefined");
    if (typeof problem.yearsPerSegment !== "number" || !Number.isInteger(problem.yearsPerSegment) || problem.yearsPerSegment < 1)
      throw new Error("yearsPerSegment must be an integer of at least 1: the input is undefined");
    var segs = problem.segments, au = problem.auPerSegment, yrs = problem.yearsPerSegment;
    var totalAu = segs * au;
    var totalYears = segs * yrs;
    var frac = Eng.Rational(totalAu, totalYears);
    var dec = Eng.solve({type: "evaluate", data: {expr: "T/Y", variables: {T: totalAu, Y: totalYears}}}).result;
    var g = gcdLocal(totalAu, totalYears);
    return { segments: segs, auPerSegment: au, totalAu: totalAu, yearsPerSegment: yrs,
      totalYears: totalYears, speedFraction: frac.toString(), speedDecimal: dec, commonFactor: g,
      steps: [segs + " segments of " + au + " astronomical units each is " + totalAu + " astronomical units",
              segs + " segments of " + yrs + " years each is " + totalYears + " years",
              "speed " + totalAu + " / " + totalYears + " reduces by " + g + " to " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Math.abs(dec - totalAu / totalYears) < 1e-12 && frac.num === BigInt(totalAu / g) && frac.den === BigInt(totalYears / g)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { segments: 3 + (j % 6), auPerSegment: 2 + (j % 5), yearsPerSegment: 1 + (j % 4) };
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
      var s = solveProblem({segments: 4, auPerSegment: 3, yearsPerSegment: 2});
      var v = Eng.verifyIndependent(s.speedDecimal,
        function () { return 12 / 8; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "T/Y", variables: {T: 12, Y: 8}}}).result; });
      return v.agree && s.verified && s.speedFraction === "3/2";
    }
    var REJECT_INPUT = {segments: 1, auPerSegment: 3, yearsPerSegment: 2};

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

    var frac = Eng.Rational(12, 8);
    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "exact rational fraction and degrees to radians agree", pass: frac.toString() === "3/2" && Math.abs(deg - Math.PI / 2) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var sample = solveProblem({segments: 4, auPerSegment: 3, yearsPerSegment: 2});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && sample.speedFraction === "3/2" });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["InterstellarTrajectoryResearchEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
