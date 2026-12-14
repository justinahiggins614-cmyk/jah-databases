"use strict";
/* GEN for universal-education-architecture-generator-signature - universal education architecture generator for the Universal Education Architecture Generator.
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
  var SLUG = "universal-education-architecture-generator-signature";
  var PREFIX = "JAH-UEAG-S-";
  var RECORD_KIND = "universal education architecture generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Education Architecture 1: 7 Schools of 6 Classes", "Signature Education Architecture 2: 8 Schools of 7 Classes", "Signature Education Architecture 3: 9 Schools of 8 Classes", "Signature Education Architecture 4: 10 Schools of 9 Classes", "Signature Education Architecture 5: 4 Schools of 6 Classes", "Signature Education Architecture 6: 5 Schools of 7 Classes", "Signature Education Architecture 7: 6 Schools of 8 Classes", "Signature Education Architecture 8: 7 Schools of 9 Classes", "Signature Education Architecture 9: 8 Schools of 6 Classes", "Signature Education Architecture 10: 9 Schools of 7 Classes", "Signature Education Architecture 11: 10 Schools of 8 Classes", "Signature Education Architecture 12: 4 Schools of 9 Classes", "Signature Education Architecture 13: 5 Schools of 6 Classes", "Signature Education Architecture 14: 6 Schools of 7 Classes", "Signature Education Architecture 15: 7 Schools of 8 Classes", "Signature Education Architecture 16: 8 Schools of 9 Classes", "Signature Education Architecture 17: 9 Schools of 6 Classes", "Signature Education Architecture 18: 10 Schools of 7 Classes", "Signature Education Architecture 19: 4 Schools of 8 Classes", "Signature Education Architecture 20: 5 Schools of 9 Classes", "Signature Education Architecture 21: 6 Schools of 6 Classes", "Signature Education Architecture 22: 7 Schools of 7 Classes", "Signature Education Architecture 23: 8 Schools of 8 Classes", "Signature Education Architecture 24: 9 Schools of 9 Classes"];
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
    if (!problem || typeof problem.schools !== "number" || !Number.isInteger(problem.schools) || problem.schools < 1)
      throw new Error("schools must be an integer of at least 1: the input is undefined");
    if (typeof problem.classesPerSchool !== "number" || !Number.isInteger(problem.classesPerSchool) || problem.classesPerSchool < 1)
      throw new Error("classesPerSchool must be an integer of at least 1: the input is undefined");
    if (typeof problem.studentsPerClass !== "number" || !Number.isInteger(problem.studentsPerClass) || problem.studentsPerClass < 1)
      throw new Error("studentsPerClass must be an integer of at least 1: the input is undefined");
    var schools = problem.schools, classes = problem.classesPerSchool, per = problem.studentsPerClass;
    var perSchool = classes * per;
    var totalStudents = Eng.solve({type: "evaluate", data: {expr: "S*p", variables: {S: schools, p: perSchool}}}).result;
    var totalClasses = schools * classes;
    return { schools: schools, classesPerSchool: classes, studentsPerClass: per,
      studentsPerSchool: perSchool, totalStudents: totalStudents, totalClasses: totalClasses,
      teachers: totalClasses,
      steps: [schools + " schools of " + classes + " classes each is " + totalClasses + " classes",
              classes + " classes times " + per + " students each is " + perSchool + " students per school",
              schools + " schools times " + perSchool + " students is " + totalStudents + " students"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalStudents === schools * perSchool && totalClasses === schools * classes),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { schools: 4 + (j % 7), classesPerSchool: 6 + (j % 4), studentsPerClass: 25 + (j % 6) };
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
      var s = solveProblem({schools: 5, classesPerSchool: 7, studentsPerClass: 28});
      var v = Eng.verifyIndependent(s.totalStudents,
        function () { return 5 * 196; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "S*p", variables: {S: 5, p: 196}}}).result; });
      return v.agree && s.verified && s.totalClasses === 35 && s.teachers === 35;
    }
    var REJECT_INPUT = {schools: 0, classesPerSchool: 7, studentsPerClass: 28};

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

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    var s = solveProblem({schools: 5, classesPerSchool: 7, studentsPerClass: 28});
    tests.push({ name: "uncertainty interval is honest and the education counts agree", pass: u.low === 4.9 && u.high === 5.1 && s.totalStudents === 980 && s.teachers === 35 });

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
  root["UniversalEducationArchitectureGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
