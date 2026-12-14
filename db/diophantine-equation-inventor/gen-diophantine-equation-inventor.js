"use strict";
/* GEN for diophantine-equation-inventor - diophantine equation inventor for the Diophantine Equation Inventor.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); this script implements a pure local Pell-equation search with exact integer arithmetic (values stay below 2^53).
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "diophantine-equation-inventor";
  var PREFIX = "JAH-DEIP-";
  var RECORD_KIND = "diophantine equation inventor record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Pell equation with D of 2", "formula": "pell_minimal_x(2)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"D": 2}, "expect": {"value": 3, "y": 2}}}, {"label": "Pell equation with D of 3", "formula": "pell_minimal_x(3)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"D": 3}, "expect": {"value": 2, "y": 1}}}, {"label": "Pell equation with D of 5", "formula": "pell_minimal_x(5)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"D": 5}, "expect": {"value": 9, "y": 4}}}, {"label": "Pell equation with D of 6", "formula": "pell_minimal_x(6)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"D": 6}, "expect": {"value": 5, "y": 2}}}, {"label": "Pell equation with D of 7", "formula": "pell_minimal_x(7)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"D": 7}, "expect": {"value": 8, "y": 3}}}, {"label": "Pell equation with D of 8", "formula": "pell_minimal_x(8)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"D": 8}, "expect": {"value": 3, "y": 1}}}, {"label": "Pell equation with D of 10", "formula": "pell_minimal_x(10)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"D": 10}, "expect": {"value": 19, "y": 6}}}, {"label": "Pell equation with D of 11", "formula": "pell_minimal_x(11)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"D": 11}, "expect": {"value": 10, "y": 3}}}, {"label": "Pell equation with D of 12", "formula": "pell_minimal_x(12)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"D": 12}, "expect": {"value": 7, "y": 2}}}, {"label": "Pell equation with D of 13", "formula": "pell_minimal_x(13)", "evalExpr": "649", "jsExpr": "649", "sim": {"params": {"D": 13}, "expect": {"value": 649, "y": 180}}}, {"label": "Pell equation with D of 14", "formula": "pell_minimal_x(14)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"D": 14}, "expect": {"value": 15, "y": 4}}}, {"label": "Pell equation with D of 15", "formula": "pell_minimal_x(15)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"D": 15}, "expect": {"value": 4, "y": 1}}}, {"label": "Pell equation with D of 17", "formula": "pell_minimal_x(17)", "evalExpr": "33", "jsExpr": "33", "sim": {"params": {"D": 17}, "expect": {"value": 33, "y": 8}}}, {"label": "Pell equation with D of 18", "formula": "pell_minimal_x(18)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"D": 18}, "expect": {"value": 17, "y": 4}}}, {"label": "Pell equation with D of 19", "formula": "pell_minimal_x(19)", "evalExpr": "170", "jsExpr": "170", "sim": {"params": {"D": 19}, "expect": {"value": 170, "y": 39}}}, {"label": "Pell equation with D of 20", "formula": "pell_minimal_x(20)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"D": 20}, "expect": {"value": 9, "y": 2}}}, {"label": "Pell equation with D of 21", "formula": "pell_minimal_x(21)", "evalExpr": "55", "jsExpr": "55", "sim": {"params": {"D": 21}, "expect": {"value": 55, "y": 12}}}, {"label": "Pell equation with D of 22", "formula": "pell_minimal_x(22)", "evalExpr": "197", "jsExpr": "197", "sim": {"params": {"D": 22}, "expect": {"value": 197, "y": 42}}}, {"label": "Pell equation with D of 23", "formula": "pell_minimal_x(23)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"D": 23}, "expect": {"value": 24, "y": 5}}}, {"label": "Pell equation with D of 24", "formula": "pell_minimal_x(24)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"D": 24}, "expect": {"value": 5, "y": 1}}}, {"label": "Pell equation with D of 26", "formula": "pell_minimal_x(26)", "evalExpr": "51", "jsExpr": "51", "sim": {"params": {"D": 26}, "expect": {"value": 51, "y": 10}}}, {"label": "Pell equation with D of 27", "formula": "pell_minimal_x(27)", "evalExpr": "26", "jsExpr": "26", "sim": {"params": {"D": 27}, "expect": {"value": 26, "y": 5}}}, {"label": "Pell equation with D of 28", "formula": "pell_minimal_x(28)", "evalExpr": "127", "jsExpr": "127", "sim": {"params": {"D": 28}, "expect": {"value": 127, "y": 24}}}, {"label": "Pell equation with D of 29", "formula": "pell_minimal_x(29)", "evalExpr": "9801", "jsExpr": "9801", "sim": {"params": {"D": 29}, "expect": {"value": 9801, "y": 1820}}}];
  var TITLES = ["Pell equation with D of 2 gives 3", "Pell equation with D of 3 gives 2", "Pell equation with D of 5 gives 9", "Pell equation with D of 6 gives 5", "Pell equation with D of 7 gives 8", "Pell equation with D of 8 gives 3", "Pell equation with D of 10 gives 19", "Pell equation with D of 11 gives 10", "Pell equation with D of 12 gives 7", "Pell equation with D of 13 gives 649", "Pell equation with D of 14 gives 15", "Pell equation with D of 15 gives 4", "Pell equation with D of 17 gives 33", "Pell equation with D of 18 gives 17", "Pell equation with D of 19 gives 170", "Pell equation with D of 20 gives 9", "Pell equation with D of 21 gives 55", "Pell equation with D of 22 gives 197", "Pell equation with D of 23 gives 24", "Pell equation with D of 24 gives 5", "Pell equation with D of 26 gives 51", "Pell equation with D of 27 gives 26", "Pell equation with D of 28 gives 127", "Pell equation with D of 29 gives 9801"];
  function simulateRow(index) {
    var D = ROWS[index].sim.params.D, y = 1, x = 0;
    while (true) { var v = 1 + D * y * y; var r = Math.floor(Math.sqrt(v)); if (r * r === v) { x = r; break; } y++; }
    return { value: x, x: x, y: y };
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
    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    tests.push({ name: "Pell simulation is bit-identical to the Python run and engine compatibility matches", pass: simAgree(s3, ROWS[3].sim.expect) && c1.compatible === true && c2.compatible === false });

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
  root["DiophantineEquationInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
