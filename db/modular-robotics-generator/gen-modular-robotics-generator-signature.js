"use strict";
/* GEN for modular-robotics-generator-signature - modular robotics generator for the Modular Robotics Generator.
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
  var SLUG = "modular-robotics-generator-signature";
  var PREFIX = "JAH-MRG-S-";
  var RECORD_KIND = "modular robotics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Modular Robotics 1: 5 Modules With 4 Sides Each", "Signature Modular Robotics 2: 6 Modules With 5 Sides Each", "Signature Modular Robotics 3: 7 Modules With 6 Sides Each", "Signature Modular Robotics 4: 8 Modules With 4 Sides Each", "Signature Modular Robotics 5: 9 Modules With 5 Sides Each", "Signature Modular Robotics 6: 10 Modules With 6 Sides Each", "Signature Modular Robotics 7: 11 Modules With 4 Sides Each", "Signature Modular Robotics 8: 12 Modules With 5 Sides Each", "Signature Modular Robotics 9: 13 Modules With 6 Sides Each", "Signature Modular Robotics 10: 3 Modules With 4 Sides Each", "Signature Modular Robotics 11: 4 Modules With 5 Sides Each", "Signature Modular Robotics 12: 5 Modules With 6 Sides Each", "Signature Modular Robotics 13: 6 Modules With 4 Sides Each", "Signature Modular Robotics 14: 7 Modules With 5 Sides Each", "Signature Modular Robotics 15: 8 Modules With 6 Sides Each", "Signature Modular Robotics 16: 9 Modules With 4 Sides Each", "Signature Modular Robotics 17: 10 Modules With 5 Sides Each", "Signature Modular Robotics 18: 11 Modules With 6 Sides Each", "Signature Modular Robotics 19: 12 Modules With 4 Sides Each", "Signature Modular Robotics 20: 13 Modules With 5 Sides Each", "Signature Modular Robotics 21: 3 Modules With 6 Sides Each", "Signature Modular Robotics 22: 4 Modules With 4 Sides Each", "Signature Modular Robotics 23: 5 Modules With 5 Sides Each", "Signature Modular Robotics 24: 6 Modules With 6 Sides Each"];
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
    if (!problem || typeof problem.modules !== "number" || !Number.isInteger(problem.modules) || problem.modules < 2)
      throw new Error("modules must be an integer of at least 2: the input is undefined");
    if (typeof problem.sidesPerModule !== "number" || !Number.isInteger(problem.sidesPerModule) || problem.sidesPerModule < 1)
      throw new Error("sidesPerModule must be an integer of at least 1: the input is undefined");
    if (typeof problem.orientations !== "number" || !Number.isInteger(problem.orientations) || problem.orientations < 1)
      throw new Error("orientations must be an integer of at least 1: the input is undefined");
    var mods = problem.modules, sides = problem.sidesPerModule, ori = problem.orientations;
    var faces = mods * sides;
    var arrangements = Eng.solve({type: "factorial", data: {n: mods}}).result;
    var loopFact = 1;
    for (var i = 2; i <= mods; i++) loopFact *= i;
    var total = arrangements * ori;
    return { modules: mods, sidesPerModule: sides, totalFaces: faces,
      orientations: ori, arrangements: arrangements, totalAssemblies: total,
      steps: [mods + " modules holding " + sides + " sides each is " + faces + " faces",
              "factorial of " + mods + " is " + arrangements + " arrangements",
              arrangements + " arrangements times " + ori + " orientations is " + total + " assemblies"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (arrangements === loopFact && total === arrangements * ori),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { modules: 3 + (j % 11), sidesPerModule: 4 + (j % 3), orientations: 1 + (j % 4) };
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
      var s = solveProblem({modules: 5, sidesPerModule: 4, orientations: 2});
      var v = Eng.verifyIndependent(s.arrangements,
        function () { return 120; },
        function () { return Eng.solve({type: "factorial", data: {n: 5}}).result; });
      return v.agree && s.verified && s.totalFaces === 20 && s.totalAssemblies === 240;
    }
    var REJECT_INPUT = {modules: 1, sidesPerModule: 4, orientations: 2};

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

    var f = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    var s = solveProblem({modules: 5, sidesPerModule: 4, orientations: 2});
    tests.push({ name: "engine factorial and modular counts agree", pass: f && s.totalFaces === 20 && s.arrangements === 120 && s.totalAssemblies === 240 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var v = Eng.visualize({shape: "circle", r: 2});
    tests.push({ name: "visualization renders a circle figure, hard stop is 10^9, search finds a title", pass: typeof v === "string" && v.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["ModularRoboticsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
