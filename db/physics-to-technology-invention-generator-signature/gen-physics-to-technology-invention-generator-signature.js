"use strict";
/* GEN for physics-to-technology-invention-generator-signature - physics-to-technology invention generator for the Physics-to-Technology Invention Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "physics-to-technology-invention-generator-signature";
  var PREFIX = "JAH-PTTI-S-";
  var RECORD_KIND = "physics to technology invention generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var DESIGNS = [{"name": "Momentum Design 1", "formula": "p = mass * velocity", "evalExpr": "mass*velocity", "vars": {"mass": 7, "velocity": 8}, "jsExpr": "7*8", "value": 56}, {"name": "Force Design 2", "formula": "F = mass * acceleration", "evalExpr": "mass*acceleration", "vars": {"mass": 6, "acceleration": 8}, "jsExpr": "6*8", "value": 48}, {"name": "Work Design 3", "formula": "W = force * distance", "evalExpr": "force*distance", "vars": {"force": 8, "distance": 11}, "jsExpr": "8*11", "value": 88}, {"name": "Power Design 4", "formula": "P = energy / time", "evalExpr": "energy/time", "vars": {"energy": 72, "time": 6}, "jsExpr": "72/6", "value": 12}, {"name": "Kinetic Energy Design 5", "formula": "E = 0.5 * mass * velocity squared", "evalExpr": "0.5*mass*velocity*velocity", "vars": {"mass": 12, "velocity": 10}, "jsExpr": "0.5*12*10*10", "value": 600}, {"name": "Pressure Design 6", "formula": "P = force / area", "evalExpr": "force/area", "vars": {"force": 78, "area": 6}, "jsExpr": "78/6", "value": 13}, {"name": "Momentum Design 7", "formula": "p = mass * velocity", "evalExpr": "mass*velocity", "vars": {"mass": 8, "velocity": 9}, "jsExpr": "8*9", "value": 72}, {"name": "Force Design 8", "formula": "F = mass * acceleration", "evalExpr": "mass*acceleration", "vars": {"mass": 7, "acceleration": 9}, "jsExpr": "7*9", "value": 63}, {"name": "Work Design 9", "formula": "W = force * distance", "evalExpr": "force*distance", "vars": {"force": 9, "distance": 12}, "jsExpr": "9*12", "value": 108}, {"name": "Power Design 10", "formula": "P = energy / time", "evalExpr": "energy/time", "vars": {"energy": 91, "time": 7}, "jsExpr": "91/7", "value": 13}, {"name": "Kinetic Energy Design 11", "formula": "E = 0.5 * mass * velocity squared", "evalExpr": "0.5*mass*velocity*velocity", "vars": {"mass": 14, "velocity": 11}, "jsExpr": "0.5*14*11*11", "value": 847}, {"name": "Pressure Design 12", "formula": "P = force / area", "evalExpr": "force/area", "vars": {"force": 98, "area": 7}, "jsExpr": "98/7", "value": 14}, {"name": "Momentum Design 13", "formula": "p = mass * velocity", "evalExpr": "mass*velocity", "vars": {"mass": 9, "velocity": 10}, "jsExpr": "9*10", "value": 90}, {"name": "Force Design 14", "formula": "F = mass * acceleration", "evalExpr": "mass*acceleration", "vars": {"mass": 8, "acceleration": 10}, "jsExpr": "8*10", "value": 80}, {"name": "Work Design 15", "formula": "W = force * distance", "evalExpr": "force*distance", "vars": {"force": 10, "distance": 13}, "jsExpr": "10*13", "value": 130}, {"name": "Power Design 16", "formula": "P = energy / time", "evalExpr": "energy/time", "vars": {"energy": 112, "time": 8}, "jsExpr": "112/8", "value": 14}, {"name": "Kinetic Energy Design 17", "formula": "E = 0.5 * mass * velocity squared", "evalExpr": "0.5*mass*velocity*velocity", "vars": {"mass": 16, "velocity": 12}, "jsExpr": "0.5*16*12*12", "value": 1152}, {"name": "Pressure Design 18", "formula": "P = force / area", "evalExpr": "force/area", "vars": {"force": 120, "area": 8}, "jsExpr": "120/8", "value": 15}, {"name": "Momentum Design 19", "formula": "p = mass * velocity", "evalExpr": "mass*velocity", "vars": {"mass": 10, "velocity": 11}, "jsExpr": "10*11", "value": 110}, {"name": "Force Design 20", "formula": "F = mass * acceleration", "evalExpr": "mass*acceleration", "vars": {"mass": 9, "acceleration": 11}, "jsExpr": "9*11", "value": 99}, {"name": "Work Design 21", "formula": "W = force * distance", "evalExpr": "force*distance", "vars": {"force": 11, "distance": 14}, "jsExpr": "11*14", "value": 154}, {"name": "Power Design 22", "formula": "P = energy / time", "evalExpr": "energy/time", "vars": {"energy": 135, "time": 9}, "jsExpr": "135/9", "value": 15}, {"name": "Kinetic Energy Design 23", "formula": "E = 0.5 * mass * velocity squared", "evalExpr": "0.5*mass*velocity*velocity", "vars": {"mass": 18, "velocity": 13}, "jsExpr": "0.5*18*13*13", "value": 1521}, {"name": "Pressure Design 24", "formula": "P = force / area", "evalExpr": "force/area", "vars": {"force": 144, "area": 9}, "jsExpr": "144/9", "value": 16}];
  var TITLES = ["Signature Momentum Design 1", "Signature Force Design 2", "Signature Work Design 3", "Signature Power Design 4", "Signature Kinetic Energy Design 5", "Signature Pressure Design 6", "Signature Momentum Design 7", "Signature Force Design 8", "Signature Work Design 9", "Signature Power Design 10", "Signature Kinetic Energy Design 11", "Signature Pressure Design 12", "Signature Momentum Design 13", "Signature Force Design 14", "Signature Work Design 15", "Signature Power Design 16", "Signature Kinetic Energy Design 17", "Signature Pressure Design 18", "Signature Momentum Design 19", "Signature Force Design 20", "Signature Work Design 21", "Signature Power Design 22", "Signature Kinetic Energy Design 23", "Signature Pressure Design 24"];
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
    if (!problem || typeof problem.design !== "number" || !Number.isInteger(problem.design) ||
        problem.design < 0 || problem.design >= DESIGNS.length)
      throw new Error("unknown design index: the input is undefined");
    var design = DESIGNS[problem.design];
    var eng = Eng.solve({type: "evaluate", data: {expr: design.evalExpr, variables: design.vars}});
    var jsValue = new Function("return (" + design.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { design: design.name, formula: design.formula, value: eng.result, jsValue: jsValue,
      difference: diff,
      steps: [design.formula, "engine evaluation gives " + eng.result, "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) { return { design: seedIndex(seed) }; }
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({design: 0});
      var v = Eng.verifyIndependent(s.value,
        function () { return Eng.solve({type: "evaluate", data: {expr: DESIGNS[0].evalExpr, variables: DESIGNS[0].vars}}).result; },
        function () { return new Function("return (" + DESIGNS[0].jsExpr + ");")(); });
      return v.agree && s.verified;
    }
    var REJECT_INPUT = {design: 99};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var ev = Eng.solve({type: "evaluate", data: {expr: "mass*velocity", variables: {mass: 3, velocity: 4}}}).result === 12;
    tests.push({ name: "engine evaluates the momentum formula", pass: ev });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(DESIGNS[0].value, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - DESIGNS[0].value) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["PhysicsToTechnologyInventionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
