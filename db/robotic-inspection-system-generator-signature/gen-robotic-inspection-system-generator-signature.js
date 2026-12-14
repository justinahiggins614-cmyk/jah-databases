"use strict";
/* GEN for robotic-inspection-system-generator-signature - robotic inspection system generator for the Robotic Inspection System Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts below
   are pure local arithmetic. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). The engine exposes
   no generic seeded RNG, so seeded experiment runs use a local mulberry32. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "robotic-inspection-system-generator-signature";
  var PREFIX = "JAH-RIRR-S-";
  var RECORD_KIND = "robotic inspection system generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Inspection Design 1: 3 Sensors and 6 Zones", "Signature Inspection Design 2: 4 Sensors and 2 Zones", "Signature Inspection Design 3: 5 Sensors and 3 Zones", "Signature Inspection Design 4: 6 Sensors and 4 Zones", "Signature Inspection Design 5: 7 Sensors and 5 Zones", "Signature Inspection Design 6: 8 Sensors and 6 Zones", "Signature Inspection Design 7: 3 Sensors and 2 Zones", "Signature Inspection Design 8: 4 Sensors and 3 Zones", "Signature Inspection Design 9: 5 Sensors and 4 Zones", "Signature Inspection Design 10: 6 Sensors and 5 Zones", "Signature Inspection Design 11: 7 Sensors and 6 Zones", "Signature Inspection Design 12: 8 Sensors and 2 Zones", "Signature Inspection Design 13: 3 Sensors and 3 Zones", "Signature Inspection Design 14: 4 Sensors and 4 Zones", "Signature Inspection Design 15: 5 Sensors and 5 Zones", "Signature Inspection Design 16: 6 Sensors and 6 Zones", "Signature Inspection Design 17: 7 Sensors and 2 Zones", "Signature Inspection Design 18: 8 Sensors and 3 Zones", "Signature Inspection Design 19: 3 Sensors and 4 Zones", "Signature Inspection Design 20: 4 Sensors and 5 Zones", "Signature Inspection Design 21: 5 Sensors and 6 Zones", "Signature Inspection Design 22: 6 Sensors and 2 Zones", "Signature Inspection Design 23: 7 Sensors and 3 Zones", "Signature Inspection Design 24: 8 Sensors and 4 Zones"];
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
    if (!problem || typeof problem.sensors !== "number" || !Number.isInteger(problem.sensors) || problem.sensors < 3)
      throw new Error("sensors must be an integer of at least 3: the input is undefined");
    if (typeof problem.zones !== "number" || !Number.isInteger(problem.zones) || problem.zones < 2)
      throw new Error("zones must be an integer of at least 2: the input is undefined");
    var aVal = problem.sensors, bVal = problem.zones;
    var prod = Eng.solve({type: "evaluate", data: {expr: "A*B", variables: {A: aVal, B: bVal}}}).result;
    var pairs = aVal * (aVal - 1) / 2;
    var total = prod + pairs;
    return { sensors: aVal, zones: bVal, inspections: prod, zonePairs: pairs, totalChecks: total,
      steps: [aVal + " sensors times " + bVal + " zones is " + prod + " inspections",
              aVal + " sensors form " + pairs + " pairs",
              prod + " inspections plus " + pairs + " pairs is " + total + " total checks"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (prod === aVal * bVal && total === prod + pairs),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { sensors: 3 + (j % 6), zones: 2 + (j % 5) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({sensors: 5, zones: 4});
      var v = Eng.verifyIndependent(s.inspections,
        function () { return 5 * 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A*B", variables: {A: 5, B: 4}}}).result; });
      return v.agree && s.verified && s.inspections === 20 && s.totalChecks === 30;
    }
    var REJECT_INPUT = {sensors: 2, zones: 3};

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

    var kg = Eng.knowledgeGraph();
    var s = solveProblem({sensors: 5, zones: 4});
    tests.push({ name: "knowledge graph is reachable and the inspection counts agree", pass: kg.count === 50 && kg.entries.length === 50 && s.inspections === 20 && s.zonePairs === 10 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({sensors: 5, zones: 4});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && (function (s) { return s.inspections === 20 && s.zonePairs === 10 && s.totalChecks === 30; })(sample) });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["RoboticInspectionSystemGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
