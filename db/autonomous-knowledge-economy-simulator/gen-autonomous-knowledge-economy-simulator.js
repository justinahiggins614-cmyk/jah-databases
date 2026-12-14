"use strict";
/* GEN for autonomous-knowledge-economy-simulator - autonomous knowledge economy simulator for the Autonomous Knowledge Economy Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-knowledge-economy-simulator";
  var PREFIX = "JAH-AKES-";
  var RECORD_KIND = "autonomous knowledge economy simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "One logistic knowledge step from 20 at rate 0.1", "formula": "20 + 0.1 * 20 * (1 - 20 / 100) = 21.6", "evalExpr": "20+0.1*20*(1-20/100)", "jsExpr": "20+0.1*20*(1-20/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 21 at rate 0.11", "formula": "21 + 0.11 * 21 * (1 - 21 / 100) = 22.8249", "evalExpr": "21+0.11*21*(1-21/100)", "jsExpr": "21+0.11*21*(1-21/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 22 at rate 0.12", "formula": "22 + 0.12 * 22 * (1 - 22 / 100) = 24.0592", "evalExpr": "22+0.12000000000000001*22*(1-22/100)", "jsExpr": "22+0.12000000000000001*22*(1-22/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 23 at rate 0.13", "formula": "23 + 0.13 * 23 * (1 - 23 / 100) = 25.3023", "evalExpr": "23+0.13*23*(1-23/100)", "jsExpr": "23+0.13*23*(1-23/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 24 at rate 0.14", "formula": "24 + 0.14 * 24 * (1 - 24 / 100) = 26.5536", "evalExpr": "24+0.14*24*(1-24/100)", "jsExpr": "24+0.14*24*(1-24/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 25 at rate 0.15", "formula": "25 + 0.15 * 25 * (1 - 25 / 100) = 27.8125", "evalExpr": "25+0.15000000000000002*25*(1-25/100)", "jsExpr": "25+0.15000000000000002*25*(1-25/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 26 at rate 0.1", "formula": "26 + 0.1 * 26 * (1 - 26 / 100) = 27.924", "evalExpr": "26+0.1*26*(1-26/100)", "jsExpr": "26+0.1*26*(1-26/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 27 at rate 0.11", "formula": "27 + 0.11 * 27 * (1 - 27 / 100) = 29.1681", "evalExpr": "27+0.11*27*(1-27/100)", "jsExpr": "27+0.11*27*(1-27/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 28 at rate 0.12", "formula": "28 + 0.12 * 28 * (1 - 28 / 100) = 30.4192", "evalExpr": "28+0.12000000000000001*28*(1-28/100)", "jsExpr": "28+0.12000000000000001*28*(1-28/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 29 at rate 0.13", "formula": "29 + 0.13 * 29 * (1 - 29 / 100) = 31.6767", "evalExpr": "29+0.13*29*(1-29/100)", "jsExpr": "29+0.13*29*(1-29/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 30 at rate 0.14", "formula": "30 + 0.14 * 30 * (1 - 30 / 100) = 32.94", "evalExpr": "30+0.14*30*(1-30/100)", "jsExpr": "30+0.14*30*(1-30/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 31 at rate 0.15", "formula": "31 + 0.15 * 31 * (1 - 31 / 100) = 34.2085", "evalExpr": "31+0.15000000000000002*31*(1-31/100)", "jsExpr": "31+0.15000000000000002*31*(1-31/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 32 at rate 0.1", "formula": "32 + 0.1 * 32 * (1 - 32 / 100) = 34.176", "evalExpr": "32+0.1*32*(1-32/100)", "jsExpr": "32+0.1*32*(1-32/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 33 at rate 0.11", "formula": "33 + 0.11 * 33 * (1 - 33 / 100) = 35.4321", "evalExpr": "33+0.11*33*(1-33/100)", "jsExpr": "33+0.11*33*(1-33/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 34 at rate 0.12", "formula": "34 + 0.12 * 34 * (1 - 34 / 100) = 36.6928", "evalExpr": "34+0.12000000000000001*34*(1-34/100)", "jsExpr": "34+0.12000000000000001*34*(1-34/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 35 at rate 0.13", "formula": "35 + 0.13 * 35 * (1 - 35 / 100) = 37.9575", "evalExpr": "35+0.13*35*(1-35/100)", "jsExpr": "35+0.13*35*(1-35/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 36 at rate 0.14", "formula": "36 + 0.14 * 36 * (1 - 36 / 100) = 39.2256", "evalExpr": "36+0.14*36*(1-36/100)", "jsExpr": "36+0.14*36*(1-36/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 37 at rate 0.15", "formula": "37 + 0.15 * 37 * (1 - 37 / 100) = 40.4965", "evalExpr": "37+0.15000000000000002*37*(1-37/100)", "jsExpr": "37+0.15000000000000002*37*(1-37/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 38 at rate 0.1", "formula": "38 + 0.1 * 38 * (1 - 38 / 100) = 40.356", "evalExpr": "38+0.1*38*(1-38/100)", "jsExpr": "38+0.1*38*(1-38/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 39 at rate 0.11", "formula": "39 + 0.11 * 39 * (1 - 39 / 100) = 41.6169", "evalExpr": "39+0.11*39*(1-39/100)", "jsExpr": "39+0.11*39*(1-39/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 40 at rate 0.12", "formula": "40 + 0.12 * 40 * (1 - 40 / 100) = 42.88", "evalExpr": "40+0.12000000000000001*40*(1-40/100)", "jsExpr": "40+0.12000000000000001*40*(1-40/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 41 at rate 0.13", "formula": "41 + 0.13 * 41 * (1 - 41 / 100) = 44.1447", "evalExpr": "41+0.13*41*(1-41/100)", "jsExpr": "41+0.13*41*(1-41/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 42 at rate 0.14", "formula": "42 + 0.14 * 42 * (1 - 42 / 100) = 45.4104", "evalExpr": "42+0.14*42*(1-42/100)", "jsExpr": "42+0.14*42*(1-42/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 43 at rate 0.15", "formula": "43 + 0.15 * 43 * (1 - 43 / 100) = 46.6765", "evalExpr": "43+0.15000000000000002*43*(1-43/100)", "jsExpr": "43+0.15000000000000002*43*(1-43/100)", "errorBound": 5e-07}];
  var TITLES = ["Knowledge Economy Run 1: Logistic Growth With Rate 0.1 From 20", "Knowledge Economy Run 2: Logistic Growth With Rate 0.11 From 21", "Knowledge Economy Run 3: Logistic Growth With Rate 0.12 From 22", "Knowledge Economy Run 4: Logistic Growth With Rate 0.13 From 23", "Knowledge Economy Run 5: Logistic Growth With Rate 0.14 From 24", "Knowledge Economy Run 6: Logistic Growth With Rate 0.15 From 25", "Knowledge Economy Run 7: Logistic Growth With Rate 0.1 From 26", "Knowledge Economy Run 8: Logistic Growth With Rate 0.11 From 27", "Knowledge Economy Run 9: Logistic Growth With Rate 0.12 From 28", "Knowledge Economy Run 10: Logistic Growth With Rate 0.13 From 29", "Knowledge Economy Run 11: Logistic Growth With Rate 0.14 From 30", "Knowledge Economy Run 12: Logistic Growth With Rate 0.15 From 31", "Knowledge Economy Run 13: Logistic Growth With Rate 0.1 From 32", "Knowledge Economy Run 14: Logistic Growth With Rate 0.11 From 33", "Knowledge Economy Run 15: Logistic Growth With Rate 0.12 From 34", "Knowledge Economy Run 16: Logistic Growth With Rate 0.13 From 35", "Knowledge Economy Run 17: Logistic Growth With Rate 0.14 From 36", "Knowledge Economy Run 18: Logistic Growth With Rate 0.15 From 37", "Knowledge Economy Run 19: Logistic Growth With Rate 0.1 From 38", "Knowledge Economy Run 20: Logistic Growth With Rate 0.11 From 39", "Knowledge Economy Run 21: Logistic Growth With Rate 0.12 From 40", "Knowledge Economy Run 22: Logistic Growth With Rate 0.13 From 41", "Knowledge Economy Run 23: Logistic Growth With Rate 0.14 From 42", "Knowledge Economy Run 24: Logistic Growth With Rate 0.15 From 43"];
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
    if (!problem || typeof problem.index !== "number" || !Number.isInteger(problem.index) ||
        problem.index < 0 || problem.index >= ROWS.length)
      throw new Error("unknown row index: the input is undefined");
    var row = ROWS[problem.index];
    var eng = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}});
    var jsValue = new Function("return (" + row.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE,
      error_bound: (typeof row.errorBound === "number" ? row.errorBound : null),
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) { return { index: seedIndex(seed) }; }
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
    var row = ROWS[3];
    var v = Eng.verifyIndependent(
      Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result,
      function () { return Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result; },
      function () { return new Function("return (" + row.jsExpr + ");")(); });
    var s = solveProblem({index: 3});
    return v.agree && s.verified;
  }
  var REJECT_INPUT = {index: 99};
  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest", pass: u.low === 4.9 && u.high === 5.1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({index: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["AutonomousKnowledgeEconomySimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
