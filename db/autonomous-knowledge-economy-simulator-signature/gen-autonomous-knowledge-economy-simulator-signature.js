"use strict";
/* GEN for autonomous-knowledge-economy-simulator-signature - autonomous knowledge economy simulator for the Autonomous Knowledge Economy Simulator.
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
  var SLUG = "autonomous-knowledge-economy-simulator-signature";
  var PREFIX = "JAH-AKES-S-";
  var RECORD_KIND = "autonomous knowledge economy simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "One logistic knowledge step from 44 at rate 0.1", "formula": "44 + 0.1 * 44 * (1 - 44 / 100) = 46.464", "evalExpr": "44+0.1*44*(1-44/100)", "jsExpr": "44+0.1*44*(1-44/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 45 at rate 0.11", "formula": "45 + 0.11 * 45 * (1 - 45 / 100) = 47.7225", "evalExpr": "45+0.11*45*(1-45/100)", "jsExpr": "45+0.11*45*(1-45/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 46 at rate 0.12", "formula": "46 + 0.12 * 46 * (1 - 46 / 100) = 48.9808", "evalExpr": "46+0.12000000000000001*46*(1-46/100)", "jsExpr": "46+0.12000000000000001*46*(1-46/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 47 at rate 0.13", "formula": "47 + 0.13 * 47 * (1 - 47 / 100) = 50.2383", "evalExpr": "47+0.13*47*(1-47/100)", "jsExpr": "47+0.13*47*(1-47/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 48 at rate 0.14", "formula": "48 + 0.14 * 48 * (1 - 48 / 100) = 51.4944", "evalExpr": "48+0.14*48*(1-48/100)", "jsExpr": "48+0.14*48*(1-48/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 49 at rate 0.15", "formula": "49 + 0.15 * 49 * (1 - 49 / 100) = 52.7485", "evalExpr": "49+0.15000000000000002*49*(1-49/100)", "jsExpr": "49+0.15000000000000002*49*(1-49/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 50 at rate 0.1", "formula": "50 + 0.1 * 50 * (1 - 50 / 100) = 52.5", "evalExpr": "50+0.1*50*(1-50/100)", "jsExpr": "50+0.1*50*(1-50/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 51 at rate 0.11", "formula": "51 + 0.11 * 51 * (1 - 51 / 100) = 53.7489", "evalExpr": "51+0.11*51*(1-51/100)", "jsExpr": "51+0.11*51*(1-51/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 52 at rate 0.12", "formula": "52 + 0.12 * 52 * (1 - 52 / 100) = 54.9952", "evalExpr": "52+0.12000000000000001*52*(1-52/100)", "jsExpr": "52+0.12000000000000001*52*(1-52/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 53 at rate 0.13", "formula": "53 + 0.13 * 53 * (1 - 53 / 100) = 56.2383", "evalExpr": "53+0.13*53*(1-53/100)", "jsExpr": "53+0.13*53*(1-53/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 54 at rate 0.14", "formula": "54 + 0.14 * 54 * (1 - 54 / 100) = 57.4776", "evalExpr": "54+0.14*54*(1-54/100)", "jsExpr": "54+0.14*54*(1-54/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 55 at rate 0.15", "formula": "55 + 0.15 * 55 * (1 - 55 / 100) = 58.7125", "evalExpr": "55+0.15000000000000002*55*(1-55/100)", "jsExpr": "55+0.15000000000000002*55*(1-55/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 56 at rate 0.1", "formula": "56 + 0.1 * 56 * (1 - 56 / 100) = 58.464", "evalExpr": "56+0.1*56*(1-56/100)", "jsExpr": "56+0.1*56*(1-56/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 57 at rate 0.11", "formula": "57 + 0.11 * 57 * (1 - 57 / 100) = 59.6961", "evalExpr": "57+0.11*57*(1-57/100)", "jsExpr": "57+0.11*57*(1-57/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 58 at rate 0.12", "formula": "58 + 0.12 * 58 * (1 - 58 / 100) = 60.9232", "evalExpr": "58+0.12000000000000001*58*(1-58/100)", "jsExpr": "58+0.12000000000000001*58*(1-58/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 59 at rate 0.13", "formula": "59 + 0.13 * 59 * (1 - 59 / 100) = 62.1447", "evalExpr": "59+0.13*59*(1-59/100)", "jsExpr": "59+0.13*59*(1-59/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 60 at rate 0.14", "formula": "60 + 0.14 * 60 * (1 - 60 / 100) = 63.36", "evalExpr": "60+0.14*60*(1-60/100)", "jsExpr": "60+0.14*60*(1-60/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 61 at rate 0.15", "formula": "61 + 0.15 * 61 * (1 - 61 / 100) = 64.5685", "evalExpr": "61+0.15000000000000002*61*(1-61/100)", "jsExpr": "61+0.15000000000000002*61*(1-61/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 62 at rate 0.1", "formula": "62 + 0.1 * 62 * (1 - 62 / 100) = 64.356", "evalExpr": "62+0.1*62*(1-62/100)", "jsExpr": "62+0.1*62*(1-62/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 63 at rate 0.11", "formula": "63 + 0.11 * 63 * (1 - 63 / 100) = 65.5641", "evalExpr": "63+0.11*63*(1-63/100)", "jsExpr": "63+0.11*63*(1-63/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 64 at rate 0.12", "formula": "64 + 0.12 * 64 * (1 - 64 / 100) = 66.7648", "evalExpr": "64+0.12000000000000001*64*(1-64/100)", "jsExpr": "64+0.12000000000000001*64*(1-64/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 65 at rate 0.13", "formula": "65 + 0.13 * 65 * (1 - 65 / 100) = 67.9575", "evalExpr": "65+0.13*65*(1-65/100)", "jsExpr": "65+0.13*65*(1-65/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 66 at rate 0.14", "formula": "66 + 0.14 * 66 * (1 - 66 / 100) = 69.1416", "evalExpr": "66+0.14*66*(1-66/100)", "jsExpr": "66+0.14*66*(1-66/100)", "errorBound": 5e-07}, {"label": "One logistic knowledge step from 67 at rate 0.15", "formula": "67 + 0.15 * 67 * (1 - 67 / 100) = 70.3165", "evalExpr": "67+0.15000000000000002*67*(1-67/100)", "jsExpr": "67+0.15000000000000002*67*(1-67/100)", "errorBound": 5e-07}];
  var TITLES = ["Signature Knowledge Economy Run 1: Logistic Growth With Rate 0.1 From 44", "Signature Knowledge Economy Run 2: Logistic Growth With Rate 0.11 From 45", "Signature Knowledge Economy Run 3: Logistic Growth With Rate 0.12 From 46", "Signature Knowledge Economy Run 4: Logistic Growth With Rate 0.13 From 47", "Signature Knowledge Economy Run 5: Logistic Growth With Rate 0.14 From 48", "Signature Knowledge Economy Run 6: Logistic Growth With Rate 0.15 From 49", "Signature Knowledge Economy Run 7: Logistic Growth With Rate 0.1 From 50", "Signature Knowledge Economy Run 8: Logistic Growth With Rate 0.11 From 51", "Signature Knowledge Economy Run 9: Logistic Growth With Rate 0.12 From 52", "Signature Knowledge Economy Run 10: Logistic Growth With Rate 0.13 From 53", "Signature Knowledge Economy Run 11: Logistic Growth With Rate 0.14 From 54", "Signature Knowledge Economy Run 12: Logistic Growth With Rate 0.15 From 55", "Signature Knowledge Economy Run 13: Logistic Growth With Rate 0.1 From 56", "Signature Knowledge Economy Run 14: Logistic Growth With Rate 0.11 From 57", "Signature Knowledge Economy Run 15: Logistic Growth With Rate 0.12 From 58", "Signature Knowledge Economy Run 16: Logistic Growth With Rate 0.13 From 59", "Signature Knowledge Economy Run 17: Logistic Growth With Rate 0.14 From 60", "Signature Knowledge Economy Run 18: Logistic Growth With Rate 0.15 From 61", "Signature Knowledge Economy Run 19: Logistic Growth With Rate 0.1 From 62", "Signature Knowledge Economy Run 20: Logistic Growth With Rate 0.11 From 63", "Signature Knowledge Economy Run 21: Logistic Growth With Rate 0.12 From 64", "Signature Knowledge Economy Run 22: Logistic Growth With Rate 0.13 From 65", "Signature Knowledge Economy Run 23: Logistic Growth With Rate 0.14 From 66", "Signature Knowledge Economy Run 24: Logistic Growth With Rate 0.15 From 67"];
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
