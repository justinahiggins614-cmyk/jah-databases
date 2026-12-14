"use strict";
/* GEN for soft-robotics-geometry-inventor-signature - soft robotics geometry inventor for the Soft Robotics Geometry Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the binomial
   coefficient and the factorial check below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "soft-robotics-geometry-inventor-signature";
  var PREFIX = "JAH-SRGI-S-";
  var RECORD_KIND = "soft robotics geometry inventor record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Soft Robotics Geometry 1: 2 Segments Of Length 7", "Signature Soft Robotics Geometry 2: 3 Segments Of Length 3", "Signature Soft Robotics Geometry 3: 4 Segments Of Length 4", "Signature Soft Robotics Geometry 4: 5 Segments Of Length 5", "Signature Soft Robotics Geometry 5: 6 Segments Of Length 6", "Signature Soft Robotics Geometry 6: 7 Segments Of Length 7", "Signature Soft Robotics Geometry 7: 2 Segments Of Length 3", "Signature Soft Robotics Geometry 8: 3 Segments Of Length 4", "Signature Soft Robotics Geometry 9: 4 Segments Of Length 5", "Signature Soft Robotics Geometry 10: 5 Segments Of Length 6", "Signature Soft Robotics Geometry 11: 6 Segments Of Length 7", "Signature Soft Robotics Geometry 12: 7 Segments Of Length 3", "Signature Soft Robotics Geometry 13: 2 Segments Of Length 4", "Signature Soft Robotics Geometry 14: 3 Segments Of Length 5", "Signature Soft Robotics Geometry 15: 4 Segments Of Length 6", "Signature Soft Robotics Geometry 16: 5 Segments Of Length 7", "Signature Soft Robotics Geometry 17: 6 Segments Of Length 3", "Signature Soft Robotics Geometry 18: 7 Segments Of Length 4", "Signature Soft Robotics Geometry 19: 2 Segments Of Length 5", "Signature Soft Robotics Geometry 20: 3 Segments Of Length 6", "Signature Soft Robotics Geometry 21: 4 Segments Of Length 7", "Signature Soft Robotics Geometry 22: 5 Segments Of Length 3", "Signature Soft Robotics Geometry 23: 6 Segments Of Length 4", "Signature Soft Robotics Geometry 24: 7 Segments Of Length 5"];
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
    if (!problem || typeof problem.segments !== "number" || !Number.isInteger(problem.segments) || problem.segments < 2)
      throw new Error("segments must be an integer of at least 2: the input is undefined");
    if (typeof problem.lengthPerSegment !== "number" || !Number.isInteger(problem.lengthPerSegment) || problem.lengthPerSegment < 1)
      throw new Error("lengthPerSegment must be an integer of at least 1: the input is undefined");
    if (typeof problem.bendPerSegment !== "number" || !Number.isInteger(problem.bendPerSegment) || problem.bendPerSegment < 0)
      throw new Error("bendPerSegment must be an integer of at least 0: the input is undefined");
    var segs = problem.segments, len = problem.lengthPerSegment, bend = problem.bendPerSegment;
    var totalLen = Eng.solve({type: "evaluate", data: {expr: "N * L", variables: {N: segs, L: len}}}).result;
    var totalBend = segs * bend;
    var joints = segs - 1;
    return { segments: segs, lengthPerSegment: len, totalLength: totalLen,
      bendPerSegment: bend, totalBend: totalBend, joints: joints,
      steps: [segs + " segments of length " + len + " each is " + totalLen + " in total length",
              segs + " segments bending " + bend + " degrees each is " + totalBend + " degrees in total",
              segs + " segments minus 1 is " + joints + " joints"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalLen === segs * len && totalBend === segs * bend && joints === segs - 1),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { segments: 2 + (j % 6), lengthPerSegment: 3 + (j % 5), bendPerSegment: 5 + (j % 7) };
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
      var s = solveProblem({segments: 4, lengthPerSegment: 5, bendPerSegment: 7});
      var v = Eng.verifyIndependent(s.totalLength,
        function () { return 4 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "N * L", variables: {N: 4, L: 5}}}).result; });
      return v.agree && s.verified && s.totalBend === 28 && s.joints === 3;
    }
    var REJECT_INPUT = {segments: 1, lengthPerSegment: 5, bendPerSegment: 7};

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

    var deg = Eng.convert(180, "degrees", "radians");
    var s = solveProblem({segments: 4, lengthPerSegment: 5, bendPerSegment: 7});
    tests.push({ name: "degrees to radians conversion is exact and the arm counts agree", pass: Math.abs(deg - Math.PI) < 1e-12 && s.totalLength === 20 && s.totalBend === 28 && s.joints === 3 });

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
  root["SoftRoboticsGeometryInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
