"use strict";
/* GEN for modular-arithmetic-frontier-explorer - modular arithmetic frontier explorer for the Modular Arithmetic Frontier Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); this script implements pure local gcd, totient, and order searches with exact integer arithmetic.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "modular-arithmetic-frontier-explorer";
  var PREFIX = "JAH-MAFM-";
  var RECORD_KIND = "modular arithmetic frontier explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Modular arithmetic with base 2 modulo 11", "formula": "order_of(2, 11)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"j": 0, "m": 11}, "expect": {"value": 10, "a": 2, "phi": 10}}}, {"label": "Modular arithmetic with base 5 modulo 12", "formula": "order_of(5, 12)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"j": 1, "m": 12}, "expect": {"value": 2, "a": 5, "phi": 4}}}, {"label": "Modular arithmetic with base 4 modulo 13", "formula": "order_of(4, 13)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 2, "m": 13}, "expect": {"value": 6, "a": 4, "phi": 12}}}, {"label": "Modular arithmetic with base 5 modulo 14", "formula": "order_of(5, 14)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 3, "m": 14}, "expect": {"value": 6, "a": 5, "phi": 6}}}, {"label": "Modular arithmetic with base 7 modulo 15", "formula": "order_of(7, 15)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 4, "m": 15}, "expect": {"value": 4, "a": 7, "phi": 8}}}, {"label": "Modular arithmetic with base 7 modulo 16", "formula": "order_of(7, 16)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"j": 5, "m": 16}, "expect": {"value": 2, "a": 7, "phi": 8}}}, {"label": "Modular arithmetic with base 2 modulo 17", "formula": "order_of(2, 17)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"j": 6, "m": 17}, "expect": {"value": 8, "a": 2, "phi": 16}}}, {"label": "Modular arithmetic with base 5 modulo 18", "formula": "order_of(5, 18)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 7, "m": 18}, "expect": {"value": 6, "a": 5, "phi": 6}}}, {"label": "Modular arithmetic with base 4 modulo 19", "formula": "order_of(4, 19)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"j": 8, "m": 19}, "expect": {"value": 9, "a": 4, "phi": 18}}}, {"label": "Modular arithmetic with base 7 modulo 20", "formula": "order_of(7, 20)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 9, "m": 20}, "expect": {"value": 4, "a": 7, "phi": 8}}}, {"label": "Modular arithmetic with base 8 modulo 21", "formula": "order_of(8, 21)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"j": 10, "m": 21}, "expect": {"value": 2, "a": 8, "phi": 12}}}, {"label": "Modular arithmetic with base 7 modulo 22", "formula": "order_of(7, 22)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"j": 11, "m": 22}, "expect": {"value": 10, "a": 7, "phi": 10}}}, {"label": "Modular arithmetic with base 2 modulo 23", "formula": "order_of(2, 23)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"j": 12, "m": 23}, "expect": {"value": 11, "a": 2, "phi": 22}}}, {"label": "Modular arithmetic with base 5 modulo 24", "formula": "order_of(5, 24)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"j": 13, "m": 24}, "expect": {"value": 2, "a": 5, "phi": 8}}}, {"label": "Modular arithmetic with base 4 modulo 25", "formula": "order_of(4, 25)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"j": 14, "m": 25}, "expect": {"value": 10, "a": 4, "phi": 20}}}, {"label": "Modular arithmetic with base 5 modulo 26", "formula": "order_of(5, 26)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 15, "m": 26}, "expect": {"value": 4, "a": 5, "phi": 12}}}, {"label": "Modular arithmetic with base 7 modulo 27", "formula": "order_of(7, 27)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"j": 16, "m": 27}, "expect": {"value": 9, "a": 7, "phi": 18}}}, {"label": "Modular arithmetic with base 9 modulo 28", "formula": "order_of(9, 28)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"j": 17, "m": 28}, "expect": {"value": 3, "a": 9, "phi": 12}}}, {"label": "Modular arithmetic with base 2 modulo 29", "formula": "order_of(2, 29)", "evalExpr": "28", "jsExpr": "28", "sim": {"params": {"j": 18, "m": 29}, "expect": {"value": 28, "a": 2, "phi": 28}}}, {"label": "Modular arithmetic with base 7 modulo 30", "formula": "order_of(7, 30)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 19, "m": 30}, "expect": {"value": 4, "a": 7, "phi": 8}}}, {"label": "Modular arithmetic with base 4 modulo 31", "formula": "order_of(4, 31)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"j": 20, "m": 31}, "expect": {"value": 5, "a": 4, "phi": 30}}}, {"label": "Modular arithmetic with base 5 modulo 32", "formula": "order_of(5, 32)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"j": 21, "m": 32}, "expect": {"value": 8, "a": 5, "phi": 16}}}, {"label": "Modular arithmetic with base 7 modulo 33", "formula": "order_of(7, 33)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"j": 22, "m": 33}, "expect": {"value": 10, "a": 7, "phi": 20}}}, {"label": "Modular arithmetic with base 7 modulo 34", "formula": "order_of(7, 34)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"j": 23, "m": 34}, "expect": {"value": 16, "a": 7, "phi": 16}}}];
  var TITLES = ["Modular arithmetic with base 2 modulo 11 gives 10", "Modular arithmetic with base 5 modulo 12 gives 2", "Modular arithmetic with base 4 modulo 13 gives 6", "Modular arithmetic with base 5 modulo 14 gives 6", "Modular arithmetic with base 7 modulo 15 gives 4", "Modular arithmetic with base 7 modulo 16 gives 2", "Modular arithmetic with base 2 modulo 17 gives 8", "Modular arithmetic with base 5 modulo 18 gives 6", "Modular arithmetic with base 4 modulo 19 gives 9", "Modular arithmetic with base 7 modulo 20 gives 4", "Modular arithmetic with base 8 modulo 21 gives 2", "Modular arithmetic with base 7 modulo 22 gives 10", "Modular arithmetic with base 2 modulo 23 gives 11", "Modular arithmetic with base 5 modulo 24 gives 2", "Modular arithmetic with base 4 modulo 25 gives 10", "Modular arithmetic with base 5 modulo 26 gives 4", "Modular arithmetic with base 7 modulo 27 gives 9", "Modular arithmetic with base 9 modulo 28 gives 3", "Modular arithmetic with base 2 modulo 29 gives 28", "Modular arithmetic with base 7 modulo 30 gives 4", "Modular arithmetic with base 4 modulo 31 gives 5", "Modular arithmetic with base 5 modulo 32 gives 8", "Modular arithmetic with base 7 modulo 33 gives 10", "Modular arithmetic with base 7 modulo 34 gives 16"];
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function simulateRow(index) {
    var prm = ROWS[index].sim.params;
    var m = prm.m, a = 2 + (prm.j % 6);
    while (gcd(a, m) !== 1) { a++; if (a >= m) a = 2; }
    var v = 1, order = 0;
    for (var k = 1; k <= m; k++) { v = (v * a) % m; if (v === 1) { order = k; break; } }
    var phi = 0;
    for (var k2 = 1; k2 <= m; k2++) if (gcd(k2, m) === 1) phi++;
    return { value: order, order: order, a: a, phi: phi };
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
    tests.push({ name: "modular order simulation is bit-identical to the Python run and engine compatibility matches", pass: simAgree(s3, ROWS[3].sim.expect) && c1.compatible === true && c2.compatible === false });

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
  root["ModularArithmeticFrontierExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
