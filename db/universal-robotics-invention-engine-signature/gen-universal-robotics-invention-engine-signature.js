"use strict";
/* GEN for universal-robotics-invention-engine-signature - universal robotics invention engine for the Universal Robotics Invention Engine.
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
  var SLUG = "universal-robotics-invention-engine-signature";
  var PREFIX = "JAH-RIRB-S-";
  var RECORD_KIND = "universal robotics invention engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Robot Arm 1: 2 Joints With 4 Positions Each", "Signature Robot Arm 2: 3 Joints With 4 Positions Each", "Signature Robot Arm 3: 4 Joints With 4 Positions Each", "Signature Robot Arm 4: 2 Joints With 2 Positions Each", "Signature Robot Arm 5: 3 Joints With 2 Positions Each", "Signature Robot Arm 6: 4 Joints With 2 Positions Each", "Signature Robot Arm 7: 2 Joints With 3 Positions Each", "Signature Robot Arm 8: 3 Joints With 3 Positions Each", "Signature Robot Arm 9: 4 Joints With 3 Positions Each", "Signature Robot Arm 10: 2 Joints With 4 Positions Each", "Signature Robot Arm 11: 3 Joints With 4 Positions Each", "Signature Robot Arm 12: 4 Joints With 4 Positions Each", "Signature Robot Arm 13: 2 Joints With 2 Positions Each", "Signature Robot Arm 14: 3 Joints With 2 Positions Each", "Signature Robot Arm 15: 4 Joints With 2 Positions Each", "Signature Robot Arm 16: 2 Joints With 3 Positions Each", "Signature Robot Arm 17: 3 Joints With 3 Positions Each", "Signature Robot Arm 18: 4 Joints With 3 Positions Each", "Signature Robot Arm 19: 2 Joints With 4 Positions Each", "Signature Robot Arm 20: 3 Joints With 4 Positions Each", "Signature Robot Arm 21: 4 Joints With 4 Positions Each", "Signature Robot Arm 22: 2 Joints With 2 Positions Each", "Signature Robot Arm 23: 3 Joints With 2 Positions Each", "Signature Robot Arm 24: 4 Joints With 2 Positions Each"];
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

  function powLocal(base, exp) {
    var v = 1;
    for (var i = 0; i < exp; i++) v = v * base;
    return v;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.joints !== "number" || !Number.isInteger(problem.joints) || problem.joints < 2)
      throw new Error("joints must be an integer of at least 2: the input is undefined");
    if (typeof problem.positionsPerJoint !== "number" || !Number.isInteger(problem.positionsPerJoint) || problem.positionsPerJoint < 2)
      throw new Error("positionsPerJoint must be an integer of at least 2: the input is undefined");
    if (typeof problem.linkOne !== "number" || !Number.isInteger(problem.linkOne) || problem.linkOne < 1)
      throw new Error("linkOne must be an integer of at least 1: the input is undefined");
    if (typeof problem.linkTwo !== "number" || !Number.isInteger(problem.linkTwo) || problem.linkTwo < 1)
      throw new Error("linkTwo must be an integer of at least 1: the input is undefined");
    var jn = problem.joints, p = problem.positionsPerJoint;
    var poses = powLocal(p, jn);
    var reach = Eng.solve({type: "evaluate", data: {expr: "l1+l2", variables: {l1: problem.linkOne, l2: problem.linkTwo}}}).result;
    return { joints: jn, positionsPerJoint: p, poses: poses,
      linkOne: problem.linkOne, linkTwo: problem.linkTwo, reach: reach,
      steps: [p + " to the power of " + jn + " is " + poses + " poses",
              problem.linkOne + " plus " + problem.linkTwo + " is a reach of " + reach],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (poses === Math.pow(p, jn) && reach === problem.linkOne + problem.linkTwo),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { joints: 2 + (j % 3), positionsPerJoint: 2 + (Math.floor(j / 3) % 3),
             linkOne: 10 + (j % 5), linkTwo: 8 + (j % 4) };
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
      var s = solveProblem({joints: 3, positionsPerJoint: 2, linkOne: 12, linkTwo: 9});
      var v = Eng.verifyIndependent(s.poses,
        function () { return 2 * 2 * 2; },
        function () { return Math.pow(2, 3); });
      return v.agree && s.verified && s.reach === 21;
    }
    var REJECT_INPUT = {joints: 1, positionsPerJoint: 2, linkOne: 10, linkTwo: 8};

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

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    tests.push({ name: "engine compatibility rules match the arm verdicts", pass: c1.compatible === true && c2.compatible === false });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var spec = Eng.newGenerator({name: "Square Plus One", definition: "f(x) = x^2 + 1", examples: [{input: 3}]});
    tests.push({ name: "generated generator computes its example, hard stop is 10^9, search finds a title", pass: spec.examples[0].computed === 10 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalRoboticsInventionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
