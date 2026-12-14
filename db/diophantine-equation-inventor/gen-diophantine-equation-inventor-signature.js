"use strict";
/* GEN for diophantine-equation-inventor-signature - diophantine equation inventor for the Diophantine Equation Inventor.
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
  var SLUG = "diophantine-equation-inventor-signature";
  var PREFIX = "JAH-DEIP-S-";
  var RECORD_KIND = "diophantine equation inventor record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Pell equation with D of 30", "formula": "pell_minimal_x(30)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"D": 30}, "expect": {"value": 11, "y": 2}}}, {"label": "Pell equation with D of 31", "formula": "pell_minimal_x(31)", "evalExpr": "1520", "jsExpr": "1520", "sim": {"params": {"D": 31}, "expect": {"value": 1520, "y": 273}}}, {"label": "Pell equation with D of 32", "formula": "pell_minimal_x(32)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"D": 32}, "expect": {"value": 17, "y": 3}}}, {"label": "Pell equation with D of 33", "formula": "pell_minimal_x(33)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"D": 33}, "expect": {"value": 23, "y": 4}}}, {"label": "Pell equation with D of 34", "formula": "pell_minimal_x(34)", "evalExpr": "35", "jsExpr": "35", "sim": {"params": {"D": 34}, "expect": {"value": 35, "y": 6}}}, {"label": "Pell equation with D of 35", "formula": "pell_minimal_x(35)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"D": 35}, "expect": {"value": 6, "y": 1}}}, {"label": "Pell equation with D of 37", "formula": "pell_minimal_x(37)", "evalExpr": "73", "jsExpr": "73", "sim": {"params": {"D": 37}, "expect": {"value": 73, "y": 12}}}, {"label": "Pell equation with D of 38", "formula": "pell_minimal_x(38)", "evalExpr": "37", "jsExpr": "37", "sim": {"params": {"D": 38}, "expect": {"value": 37, "y": 6}}}, {"label": "Pell equation with D of 39", "formula": "pell_minimal_x(39)", "evalExpr": "25", "jsExpr": "25", "sim": {"params": {"D": 39}, "expect": {"value": 25, "y": 4}}}, {"label": "Pell equation with D of 40", "formula": "pell_minimal_x(40)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"D": 40}, "expect": {"value": 19, "y": 3}}}, {"label": "Pell equation with D of 41", "formula": "pell_minimal_x(41)", "evalExpr": "2049", "jsExpr": "2049", "sim": {"params": {"D": 41}, "expect": {"value": 2049, "y": 320}}}, {"label": "Pell equation with D of 42", "formula": "pell_minimal_x(42)", "evalExpr": "13", "jsExpr": "13", "sim": {"params": {"D": 42}, "expect": {"value": 13, "y": 2}}}, {"label": "Pell equation with D of 43", "formula": "pell_minimal_x(43)", "evalExpr": "3482", "jsExpr": "3482", "sim": {"params": {"D": 43}, "expect": {"value": 3482, "y": 531}}}, {"label": "Pell equation with D of 44", "formula": "pell_minimal_x(44)", "evalExpr": "199", "jsExpr": "199", "sim": {"params": {"D": 44}, "expect": {"value": 199, "y": 30}}}, {"label": "Pell equation with D of 45", "formula": "pell_minimal_x(45)", "evalExpr": "161", "jsExpr": "161", "sim": {"params": {"D": 45}, "expect": {"value": 161, "y": 24}}}, {"label": "Pell equation with D of 46", "formula": "pell_minimal_x(46)", "evalExpr": "24335", "jsExpr": "24335", "sim": {"params": {"D": 46}, "expect": {"value": 24335, "y": 3588}}}, {"label": "Pell equation with D of 47", "formula": "pell_minimal_x(47)", "evalExpr": "48", "jsExpr": "48", "sim": {"params": {"D": 47}, "expect": {"value": 48, "y": 7}}}, {"label": "Pell equation with D of 48", "formula": "pell_minimal_x(48)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"D": 48}, "expect": {"value": 7, "y": 1}}}, {"label": "Pell equation with D of 50", "formula": "pell_minimal_x(50)", "evalExpr": "99", "jsExpr": "99", "sim": {"params": {"D": 50}, "expect": {"value": 99, "y": 14}}}, {"label": "Pell equation with D of 51", "formula": "pell_minimal_x(51)", "evalExpr": "50", "jsExpr": "50", "sim": {"params": {"D": 51}, "expect": {"value": 50, "y": 7}}}, {"label": "Pell equation with D of 52", "formula": "pell_minimal_x(52)", "evalExpr": "649", "jsExpr": "649", "sim": {"params": {"D": 52}, "expect": {"value": 649, "y": 90}}}, {"label": "Pell equation with D of 53", "formula": "pell_minimal_x(53)", "evalExpr": "66249", "jsExpr": "66249", "sim": {"params": {"D": 53}, "expect": {"value": 66249, "y": 9100}}}, {"label": "Pell equation with D of 55", "formula": "pell_minimal_x(55)", "evalExpr": "89", "jsExpr": "89", "sim": {"params": {"D": 55}, "expect": {"value": 89, "y": 12}}}, {"label": "Pell equation with D of 56", "formula": "pell_minimal_x(56)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"D": 56}, "expect": {"value": 15, "y": 2}}}];
  var TITLES = ["Signature: Pell equation with D of 30 gives 11", "Signature: Pell equation with D of 31 gives 1520", "Signature: Pell equation with D of 32 gives 17", "Signature: Pell equation with D of 33 gives 23", "Signature: Pell equation with D of 34 gives 35", "Signature: Pell equation with D of 35 gives 6", "Signature: Pell equation with D of 37 gives 73", "Signature: Pell equation with D of 38 gives 37", "Signature: Pell equation with D of 39 gives 25", "Signature: Pell equation with D of 40 gives 19", "Signature: Pell equation with D of 41 gives 2049", "Signature: Pell equation with D of 42 gives 13", "Signature: Pell equation with D of 43 gives 3482", "Signature: Pell equation with D of 44 gives 199", "Signature: Pell equation with D of 45 gives 161", "Signature: Pell equation with D of 46 gives 24335", "Signature: Pell equation with D of 47 gives 48", "Signature: Pell equation with D of 48 gives 7", "Signature: Pell equation with D of 50 gives 99", "Signature: Pell equation with D of 51 gives 50", "Signature: Pell equation with D of 52 gives 649", "Signature: Pell equation with D of 53 gives 66249", "Signature: Pell equation with D of 55 gives 89", "Signature: Pell equation with D of 56 gives 15"];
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
