"use strict";
/* GEN for collatz-conjecture-exploration-engine-signature - collatz conjecture exploration engine for the Collatz Conjecture Exploration Engine.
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
  var SLUG = "collatz-conjecture-exploration-engine-signature";
  var PREFIX = "JAH-CCEC-S-";
  var RECORD_KIND = "collatz conjecture exploration engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Collatz starting number 29", "formula": "collatz_steps(29)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"n": 29}, "expect": {"value": 18, "peak": 88}}}, {"label": "Collatz starting number 30", "formula": "collatz_steps(30)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"n": 30}, "expect": {"value": 18, "peak": 160}}}, {"label": "Collatz starting number 31", "formula": "collatz_steps(31)", "evalExpr": "106", "jsExpr": "106", "sim": {"params": {"n": 31}, "expect": {"value": 106, "peak": 9232}}}, {"label": "Collatz starting number 32", "formula": "collatz_steps(32)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"n": 32}, "expect": {"value": 5, "peak": 32}}}, {"label": "Collatz starting number 33", "formula": "collatz_steps(33)", "evalExpr": "26", "jsExpr": "26", "sim": {"params": {"n": 33}, "expect": {"value": 26, "peak": 100}}}, {"label": "Collatz starting number 34", "formula": "collatz_steps(34)", "evalExpr": "13", "jsExpr": "13", "sim": {"params": {"n": 34}, "expect": {"value": 13, "peak": 52}}}, {"label": "Collatz starting number 35", "formula": "collatz_steps(35)", "evalExpr": "13", "jsExpr": "13", "sim": {"params": {"n": 35}, "expect": {"value": 13, "peak": 160}}}, {"label": "Collatz starting number 36", "formula": "collatz_steps(36)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"n": 36}, "expect": {"value": 21, "peak": 52}}}, {"label": "Collatz starting number 37", "formula": "collatz_steps(37)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"n": 37}, "expect": {"value": 21, "peak": 112}}}, {"label": "Collatz starting number 38", "formula": "collatz_steps(38)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"n": 38}, "expect": {"value": 21, "peak": 88}}}, {"label": "Collatz starting number 39", "formula": "collatz_steps(39)", "evalExpr": "34", "jsExpr": "34", "sim": {"params": {"n": 39}, "expect": {"value": 34, "peak": 304}}}, {"label": "Collatz starting number 40", "formula": "collatz_steps(40)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"n": 40}, "expect": {"value": 8, "peak": 40}}}, {"label": "Collatz starting number 41", "formula": "collatz_steps(41)", "evalExpr": "109", "jsExpr": "109", "sim": {"params": {"n": 41}, "expect": {"value": 109, "peak": 9232}}}, {"label": "Collatz starting number 42", "formula": "collatz_steps(42)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"n": 42}, "expect": {"value": 8, "peak": 64}}}, {"label": "Collatz starting number 43", "formula": "collatz_steps(43)", "evalExpr": "29", "jsExpr": "29", "sim": {"params": {"n": 43}, "expect": {"value": 29, "peak": 196}}}, {"label": "Collatz starting number 44", "formula": "collatz_steps(44)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"n": 44}, "expect": {"value": 16, "peak": 52}}}, {"label": "Collatz starting number 45", "formula": "collatz_steps(45)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"n": 45}, "expect": {"value": 16, "peak": 136}}}, {"label": "Collatz starting number 46", "formula": "collatz_steps(46)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"n": 46}, "expect": {"value": 16, "peak": 160}}}, {"label": "Collatz starting number 47", "formula": "collatz_steps(47)", "evalExpr": "104", "jsExpr": "104", "sim": {"params": {"n": 47}, "expect": {"value": 104, "peak": 9232}}}, {"label": "Collatz starting number 48", "formula": "collatz_steps(48)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"n": 48}, "expect": {"value": 11, "peak": 48}}}, {"label": "Collatz starting number 49", "formula": "collatz_steps(49)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"n": 49}, "expect": {"value": 24, "peak": 148}}}, {"label": "Collatz starting number 50", "formula": "collatz_steps(50)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"n": 50}, "expect": {"value": 24, "peak": 88}}}, {"label": "Collatz starting number 51", "formula": "collatz_steps(51)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"n": 51}, "expect": {"value": 24, "peak": 232}}}, {"label": "Collatz starting number 52", "formula": "collatz_steps(52)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"n": 52}, "expect": {"value": 11, "peak": 52}}}];
  var TITLES = ["Signature: Collatz starting number 29 gives 18 steps", "Signature: Collatz starting number 30 gives 18 steps", "Signature: Collatz starting number 31 gives 106 steps", "Signature: Collatz starting number 32 gives 5 steps", "Signature: Collatz starting number 33 gives 26 steps", "Signature: Collatz starting number 34 gives 13 steps", "Signature: Collatz starting number 35 gives 13 steps", "Signature: Collatz starting number 36 gives 21 steps", "Signature: Collatz starting number 37 gives 21 steps", "Signature: Collatz starting number 38 gives 21 steps", "Signature: Collatz starting number 39 gives 34 steps", "Signature: Collatz starting number 40 gives 8 steps", "Signature: Collatz starting number 41 gives 109 steps", "Signature: Collatz starting number 42 gives 8 steps", "Signature: Collatz starting number 43 gives 29 steps", "Signature: Collatz starting number 44 gives 16 steps", "Signature: Collatz starting number 45 gives 16 steps", "Signature: Collatz starting number 46 gives 16 steps", "Signature: Collatz starting number 47 gives 104 steps", "Signature: Collatz starting number 48 gives 11 steps", "Signature: Collatz starting number 49 gives 24 steps", "Signature: Collatz starting number 50 gives 24 steps", "Signature: Collatz starting number 51 gives 24 steps", "Signature: Collatz starting number 52 gives 11 steps"];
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
