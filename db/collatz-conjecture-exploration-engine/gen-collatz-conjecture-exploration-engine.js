"use strict";
/* GEN for collatz-conjecture-exploration-engine - collatz conjecture exploration engine for the Collatz Conjecture Exploration Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no Collatz iteration; this script implements a pure local Collatz loop with exact integer arithmetic.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "collatz-conjecture-exploration-engine";
  var PREFIX = "JAH-CCEC-";
  var RECORD_KIND = "collatz conjecture exploration engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Collatz starting number 5", "formula": "collatz_steps(5)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"n": 5}, "expect": {"value": 5, "peak": 16}}}, {"label": "Collatz starting number 6", "formula": "collatz_steps(6)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"n": 6}, "expect": {"value": 8, "peak": 16}}}, {"label": "Collatz starting number 7", "formula": "collatz_steps(7)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"n": 7}, "expect": {"value": 16, "peak": 52}}}, {"label": "Collatz starting number 8", "formula": "collatz_steps(8)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"n": 8}, "expect": {"value": 3, "peak": 8}}}, {"label": "Collatz starting number 9", "formula": "collatz_steps(9)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"n": 9}, "expect": {"value": 19, "peak": 52}}}, {"label": "Collatz starting number 10", "formula": "collatz_steps(10)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"n": 10}, "expect": {"value": 6, "peak": 16}}}, {"label": "Collatz starting number 11", "formula": "collatz_steps(11)", "evalExpr": "14", "jsExpr": "14", "sim": {"params": {"n": 11}, "expect": {"value": 14, "peak": 52}}}, {"label": "Collatz starting number 12", "formula": "collatz_steps(12)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"n": 12}, "expect": {"value": 9, "peak": 16}}}, {"label": "Collatz starting number 13", "formula": "collatz_steps(13)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"n": 13}, "expect": {"value": 9, "peak": 40}}}, {"label": "Collatz starting number 14", "formula": "collatz_steps(14)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"n": 14}, "expect": {"value": 17, "peak": 52}}}, {"label": "Collatz starting number 15", "formula": "collatz_steps(15)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"n": 15}, "expect": {"value": 17, "peak": 160}}}, {"label": "Collatz starting number 16", "formula": "collatz_steps(16)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"n": 16}, "expect": {"value": 4, "peak": 16}}}, {"label": "Collatz starting number 17", "formula": "collatz_steps(17)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"n": 17}, "expect": {"value": 12, "peak": 52}}}, {"label": "Collatz starting number 18", "formula": "collatz_steps(18)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"n": 18}, "expect": {"value": 20, "peak": 52}}}, {"label": "Collatz starting number 19", "formula": "collatz_steps(19)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"n": 19}, "expect": {"value": 20, "peak": 88}}}, {"label": "Collatz starting number 20", "formula": "collatz_steps(20)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"n": 20}, "expect": {"value": 7, "peak": 20}}}, {"label": "Collatz starting number 21", "formula": "collatz_steps(21)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"n": 21}, "expect": {"value": 7, "peak": 64}}}, {"label": "Collatz starting number 22", "formula": "collatz_steps(22)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"n": 22}, "expect": {"value": 15, "peak": 52}}}, {"label": "Collatz starting number 23", "formula": "collatz_steps(23)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"n": 23}, "expect": {"value": 15, "peak": 160}}}, {"label": "Collatz starting number 24", "formula": "collatz_steps(24)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"n": 24}, "expect": {"value": 10, "peak": 24}}}, {"label": "Collatz starting number 25", "formula": "collatz_steps(25)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"n": 25}, "expect": {"value": 23, "peak": 88}}}, {"label": "Collatz starting number 26", "formula": "collatz_steps(26)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"n": 26}, "expect": {"value": 10, "peak": 40}}}, {"label": "Collatz starting number 27", "formula": "collatz_steps(27)", "evalExpr": "111", "jsExpr": "111", "sim": {"params": {"n": 27}, "expect": {"value": 111, "peak": 9232}}}, {"label": "Collatz starting number 28", "formula": "collatz_steps(28)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"n": 28}, "expect": {"value": 18, "peak": 52}}}];
  var TITLES = ["Collatz starting number 5 gives 5 steps", "Collatz starting number 6 gives 8 steps", "Collatz starting number 7 gives 16 steps", "Collatz starting number 8 gives 3 steps", "Collatz starting number 9 gives 19 steps", "Collatz starting number 10 gives 6 steps", "Collatz starting number 11 gives 14 steps", "Collatz starting number 12 gives 9 steps", "Collatz starting number 13 gives 9 steps", "Collatz starting number 14 gives 17 steps", "Collatz starting number 15 gives 17 steps", "Collatz starting number 16 gives 4 steps", "Collatz starting number 17 gives 12 steps", "Collatz starting number 18 gives 20 steps", "Collatz starting number 19 gives 20 steps", "Collatz starting number 20 gives 7 steps", "Collatz starting number 21 gives 7 steps", "Collatz starting number 22 gives 15 steps", "Collatz starting number 23 gives 15 steps", "Collatz starting number 24 gives 10 steps", "Collatz starting number 25 gives 23 steps", "Collatz starting number 26 gives 10 steps", "Collatz starting number 27 gives 111 steps", "Collatz starting number 28 gives 18 steps"];
  function simulateRow(index) {
    var n = ROWS[index].sim.params.n, x = n, steps = 0, peak = n;
    while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; steps++; if (x > peak) peak = x; }
    return { value: steps, steps: steps, peak: peak };
  }

  function simAgree(got, want) {
    for (var k in want) {
      if (!want.hasOwnProperty(k)) continue;
      var w = want[k], g = got[k];
      if (typeof w === "number" && Math.abs(w - Math.round(w)) > 0) {
        if (typeof g !== "number" || Math.abs(g - w) > 1e-6) return false;
      } else if (g !== w) return false;
    }
    return true;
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
    var formulaOk = diff <= 1e-9 * Math.max(1, Math.abs(eng.result));
    var simOk = true, simValue = null;
    if (row.sim) {
      var s = simulateRow(problem.index);
      simValue = s.value;
      simOk = simAgree(s, row.sim.expect);
    }
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      simValue: simValue, simAgrees: simOk,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: formulaOk && simOk,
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

    var s3 = simulateRow(3);
    tests.push({ name: "Collatz simulation is bit-identical to the Python run", pass: simAgree(s3, ROWS[3].sim.expect) });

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
  root["CollatzConjectureExplorationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
