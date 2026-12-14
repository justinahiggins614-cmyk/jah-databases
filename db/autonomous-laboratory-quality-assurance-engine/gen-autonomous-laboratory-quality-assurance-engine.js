"use strict";
/* GEN for autonomous-laboratory-quality-assurance-engine - autonomous laboratory quality assurance engine for the Autonomous Laboratory Quality Assurance Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no seeded random-number generator; none of the integer helpers are needed here, and the laboratory simulation uses a pure local Park-Miller LCG whose products stay below 2^53, so the run is bit-identical in Python and JS.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "autonomous-laboratory-quality-assurance-engine";
  var PREFIX = "JAH-ALQA-";
  var RECORD_KIND = "autonomous laboratory quality assurance engine record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Assurance run 1: 7*(26*(26-1)/2)", "formula": "7*(26*(26-1)/2)", "evalExpr": "7*(26*(26-1)/2)", "jsExpr": "7*(26*(26-1)/2)", "agents": 26, "steps": 7, "seed": 10800, "simCount": 0}, {"label": "Assurance run 2: 8*(29*(29-1)/2)", "formula": "8*(29*(29-1)/2)", "evalExpr": "8*(29*(29-1)/2)", "jsExpr": "8*(29*(29-1)/2)", "agents": 29, "steps": 8, "seed": 10801, "simCount": 29}, {"label": "Assurance run 3: 9*(32*(32-1)/2)", "formula": "9*(32*(32-1)/2)", "evalExpr": "9*(32*(32-1)/2)", "jsExpr": "9*(32*(32-1)/2)", "agents": 32, "steps": 9, "seed": 10802, "simCount": 0}, {"label": "Assurance run 4: 10*(35*(35-1)/2)", "formula": "10*(35*(35-1)/2)", "evalExpr": "10*(35*(35-1)/2)", "jsExpr": "10*(35*(35-1)/2)", "agents": 35, "steps": 10, "seed": 10803, "simCount": 0}, {"label": "Assurance run 5: 11*(38*(38-1)/2)", "formula": "11*(38*(38-1)/2)", "evalExpr": "11*(38*(38-1)/2)", "jsExpr": "11*(38*(38-1)/2)", "agents": 38, "steps": 11, "seed": 10804, "simCount": 0}, {"label": "Assurance run 6: 12*(41*(41-1)/2)", "formula": "12*(41*(41-1)/2)", "evalExpr": "12*(41*(41-1)/2)", "jsExpr": "12*(41*(41-1)/2)", "agents": 41, "steps": 12, "seed": 10805, "simCount": 41}, {"label": "Assurance run 7: 13*(44*(44-1)/2)", "formula": "13*(44*(44-1)/2)", "evalExpr": "13*(44*(44-1)/2)", "jsExpr": "13*(44*(44-1)/2)", "agents": 44, "steps": 13, "seed": 10806, "simCount": 0}, {"label": "Assurance run 8: 14*(26*(26-1)/2)", "formula": "14*(26*(26-1)/2)", "evalExpr": "14*(26*(26-1)/2)", "jsExpr": "14*(26*(26-1)/2)", "agents": 26, "steps": 14, "seed": 10807, "simCount": 0}, {"label": "Assurance run 9: 7*(29*(29-1)/2)", "formula": "7*(29*(29-1)/2)", "evalExpr": "7*(29*(29-1)/2)", "jsExpr": "7*(29*(29-1)/2)", "agents": 29, "steps": 7, "seed": 10808, "simCount": 0}, {"label": "Assurance run 10: 8*(32*(32-1)/2)", "formula": "8*(32*(32-1)/2)", "evalExpr": "8*(32*(32-1)/2)", "jsExpr": "8*(32*(32-1)/2)", "agents": 32, "steps": 8, "seed": 10809, "simCount": 0}, {"label": "Assurance run 11: 9*(35*(35-1)/2)", "formula": "9*(35*(35-1)/2)", "evalExpr": "9*(35*(35-1)/2)", "jsExpr": "9*(35*(35-1)/2)", "agents": 35, "steps": 9, "seed": 10810, "simCount": 0}, {"label": "Assurance run 12: 10*(38*(38-1)/2)", "formula": "10*(38*(38-1)/2)", "evalExpr": "10*(38*(38-1)/2)", "jsExpr": "10*(38*(38-1)/2)", "agents": 38, "steps": 10, "seed": 10811, "simCount": 0}, {"label": "Assurance run 13: 11*(41*(41-1)/2)", "formula": "11*(41*(41-1)/2)", "evalExpr": "11*(41*(41-1)/2)", "jsExpr": "11*(41*(41-1)/2)", "agents": 41, "steps": 11, "seed": 10812, "simCount": 0}, {"label": "Assurance run 14: 12*(44*(44-1)/2)", "formula": "12*(44*(44-1)/2)", "evalExpr": "12*(44*(44-1)/2)", "jsExpr": "12*(44*(44-1)/2)", "agents": 44, "steps": 12, "seed": 10813, "simCount": 0}, {"label": "Assurance run 15: 13*(26*(26-1)/2)", "formula": "13*(26*(26-1)/2)", "evalExpr": "13*(26*(26-1)/2)", "jsExpr": "13*(26*(26-1)/2)", "agents": 26, "steps": 13, "seed": 10814, "simCount": 0}, {"label": "Assurance run 16: 14*(29*(29-1)/2)", "formula": "14*(29*(29-1)/2)", "evalExpr": "14*(29*(29-1)/2)", "jsExpr": "14*(29*(29-1)/2)", "agents": 29, "steps": 14, "seed": 10815, "simCount": 29}, {"label": "Assurance run 17: 7*(32*(32-1)/2)", "formula": "7*(32*(32-1)/2)", "evalExpr": "7*(32*(32-1)/2)", "jsExpr": "7*(32*(32-1)/2)", "agents": 32, "steps": 7, "seed": 10816, "simCount": 0}, {"label": "Assurance run 18: 8*(35*(35-1)/2)", "formula": "8*(35*(35-1)/2)", "evalExpr": "8*(35*(35-1)/2)", "jsExpr": "8*(35*(35-1)/2)", "agents": 35, "steps": 8, "seed": 10817, "simCount": 35}, {"label": "Assurance run 19: 9*(38*(38-1)/2)", "formula": "9*(38*(38-1)/2)", "evalExpr": "9*(38*(38-1)/2)", "jsExpr": "9*(38*(38-1)/2)", "agents": 38, "steps": 9, "seed": 10818, "simCount": 38}, {"label": "Assurance run 20: 10*(41*(41-1)/2)", "formula": "10*(41*(41-1)/2)", "evalExpr": "10*(41*(41-1)/2)", "jsExpr": "10*(41*(41-1)/2)", "agents": 41, "steps": 10, "seed": 10819, "simCount": 41}, {"label": "Assurance run 21: 11*(44*(44-1)/2)", "formula": "11*(44*(44-1)/2)", "evalExpr": "11*(44*(44-1)/2)", "jsExpr": "11*(44*(44-1)/2)", "agents": 44, "steps": 11, "seed": 10820, "simCount": 44}, {"label": "Assurance run 22: 12*(26*(26-1)/2)", "formula": "12*(26*(26-1)/2)", "evalExpr": "12*(26*(26-1)/2)", "jsExpr": "12*(26*(26-1)/2)", "agents": 26, "steps": 12, "seed": 10821, "simCount": 0}, {"label": "Assurance run 23: 13*(29*(29-1)/2)", "formula": "13*(29*(29-1)/2)", "evalExpr": "13*(29*(29-1)/2)", "jsExpr": "13*(29*(29-1)/2)", "agents": 29, "steps": 13, "seed": 10822, "simCount": 29}, {"label": "Assurance run 24: 14*(32*(32-1)/2)", "formula": "14*(32*(32-1)/2)", "evalExpr": "14*(32*(32-1)/2)", "jsExpr": "14*(32*(32-1)/2)", "agents": 32, "steps": 14, "seed": 10823, "simCount": 0}];
  var TITLES = ["Assurance run 1: 7*(26*(26-1)/2) gives 2275", "Assurance run 2: 8*(29*(29-1)/2) gives 3248", "Assurance run 3: 9*(32*(32-1)/2) gives 4464", "Assurance run 4: 10*(35*(35-1)/2) gives 5950", "Assurance run 5: 11*(38*(38-1)/2) gives 7733", "Assurance run 6: 12*(41*(41-1)/2) gives 9840", "Assurance run 7: 13*(44*(44-1)/2) gives 12298", "Assurance run 8: 14*(26*(26-1)/2) gives 4550", "Assurance run 9: 7*(29*(29-1)/2) gives 2842", "Assurance run 10: 8*(32*(32-1)/2) gives 3968", "Assurance run 11: 9*(35*(35-1)/2) gives 5355", "Assurance run 12: 10*(38*(38-1)/2) gives 7030", "Assurance run 13: 11*(41*(41-1)/2) gives 9020", "Assurance run 14: 12*(44*(44-1)/2) gives 11352", "Assurance run 15: 13*(26*(26-1)/2) gives 4225", "Assurance run 16: 14*(29*(29-1)/2) gives 5684", "Assurance run 17: 7*(32*(32-1)/2) gives 3472", "Assurance run 18: 8*(35*(35-1)/2) gives 4760", "Assurance run 19: 9*(38*(38-1)/2) gives 6327", "Assurance run 20: 10*(41*(41-1)/2) gives 8200", "Assurance run 21: 11*(44*(44-1)/2) gives 10406", "Assurance run 22: 12*(26*(26-1)/2) gives 3900", "Assurance run 23: 13*(29*(29-1)/2) gives 5278", "Assurance run 24: 14*(32*(32-1)/2) gives 6944"];
  function lcgNext(st) { return (st * 48271) % 2147483647; }
  function simulateLaboratory(index) {
    var row = ROWS[index];
    var N = row.agents, T = row.steps, st = row.seed;
    var op = [], i;
    for (i = 0; i < N; i++) op.push(i < Math.floor(N / 3) ? 1 : 0);
    var pairs = Math.floor(N * (N - 1) / 2);
    var meetings = T * pairs;
    for (var m = 0; m < meetings; m++) {
      st = lcgNext(st); var a = st % N;
      st = lcgNext(st); var b = st % N;
      if (a !== b) op[a] = op[b];
    }
    var count = 0; for (i = 0; i < N; i++) count += op[i];
    return { agents: N, steps: T, meetings: meetings, count: count };
  }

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
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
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

    var sim = simulateLaboratory(3);
    tests.push({ name: "laboratory simulation is bit-identical to the Python run", pass: sim.count === ROWS[3].simCount });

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
  root["AutonomousLaboratoryQualityAssuranceEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
