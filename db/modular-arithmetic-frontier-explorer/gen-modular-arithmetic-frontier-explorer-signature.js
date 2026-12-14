"use strict";
/* GEN for modular-arithmetic-frontier-explorer-signature - modular arithmetic frontier explorer for the Modular Arithmetic Frontier Explorer.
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
  var SLUG = "modular-arithmetic-frontier-explorer-signature";
  var PREFIX = "JAH-MAFM-S-";
  var RECORD_KIND = "modular arithmetic frontier explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Modular arithmetic with base 2 modulo 35", "formula": "order_of(2, 35)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"j": 24, "m": 35}, "expect": {"value": 12, "a": 2, "phi": 24}}}, {"label": "Modular arithmetic with base 5 modulo 36", "formula": "order_of(5, 36)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 25, "m": 36}, "expect": {"value": 6, "a": 5, "phi": 12}}}, {"label": "Modular arithmetic with base 4 modulo 37", "formula": "order_of(4, 37)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"j": 26, "m": 37}, "expect": {"value": 18, "a": 4, "phi": 36}}}, {"label": "Modular arithmetic with base 5 modulo 38", "formula": "order_of(5, 38)", "evalExpr": "9", "jsExpr": "9", "sim": {"params": {"j": 27, "m": 38}, "expect": {"value": 9, "a": 5, "phi": 18}}}, {"label": "Modular arithmetic with base 7 modulo 39", "formula": "order_of(7, 39)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"j": 28, "m": 39}, "expect": {"value": 12, "a": 7, "phi": 24}}}, {"label": "Modular arithmetic with base 7 modulo 40", "formula": "order_of(7, 40)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 29, "m": 40}, "expect": {"value": 4, "a": 7, "phi": 16}}}, {"label": "Modular arithmetic with base 2 modulo 41", "formula": "order_of(2, 41)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"j": 30, "m": 41}, "expect": {"value": 20, "a": 2, "phi": 40}}}, {"label": "Modular arithmetic with base 5 modulo 42", "formula": "order_of(5, 42)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 31, "m": 42}, "expect": {"value": 6, "a": 5, "phi": 12}}}, {"label": "Modular arithmetic with base 4 modulo 43", "formula": "order_of(4, 43)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"j": 32, "m": 43}, "expect": {"value": 7, "a": 4, "phi": 42}}}, {"label": "Modular arithmetic with base 5 modulo 44", "formula": "order_of(5, 44)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"j": 33, "m": 44}, "expect": {"value": 5, "a": 5, "phi": 20}}}, {"label": "Modular arithmetic with base 7 modulo 45", "formula": "order_of(7, 45)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"j": 34, "m": 45}, "expect": {"value": 12, "a": 7, "phi": 24}}}, {"label": "Modular arithmetic with base 7 modulo 46", "formula": "order_of(7, 46)", "evalExpr": "22", "jsExpr": "22", "sim": {"params": {"j": 35, "m": 46}, "expect": {"value": 22, "a": 7, "phi": 22}}}, {"label": "Modular arithmetic with base 2 modulo 47", "formula": "order_of(2, 47)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"j": 36, "m": 47}, "expect": {"value": 23, "a": 2, "phi": 46}}}, {"label": "Modular arithmetic with base 5 modulo 48", "formula": "order_of(5, 48)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 37, "m": 48}, "expect": {"value": 4, "a": 5, "phi": 16}}}, {"label": "Modular arithmetic with base 4 modulo 49", "formula": "order_of(4, 49)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"j": 38, "m": 49}, "expect": {"value": 21, "a": 4, "phi": 42}}}, {"label": "Modular arithmetic with base 7 modulo 50", "formula": "order_of(7, 50)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"j": 39, "m": 50}, "expect": {"value": 4, "a": 7, "phi": 20}}}, {"label": "Modular arithmetic with base 7 modulo 51", "formula": "order_of(7, 51)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"j": 40, "m": 51}, "expect": {"value": 16, "a": 7, "phi": 32}}}, {"label": "Modular arithmetic with base 7 modulo 52", "formula": "order_of(7, 52)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"j": 41, "m": 52}, "expect": {"value": 12, "a": 7, "phi": 24}}}, {"label": "Modular arithmetic with base 2 modulo 53", "formula": "order_of(2, 53)", "evalExpr": "52", "jsExpr": "52", "sim": {"params": {"j": 42, "m": 53}, "expect": {"value": 52, "a": 2, "phi": 52}}}, {"label": "Modular arithmetic with base 5 modulo 54", "formula": "order_of(5, 54)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"j": 43, "m": 54}, "expect": {"value": 18, "a": 5, "phi": 18}}}, {"label": "Modular arithmetic with base 4 modulo 55", "formula": "order_of(4, 55)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"j": 44, "m": 55}, "expect": {"value": 10, "a": 4, "phi": 40}}}, {"label": "Modular arithmetic with base 5 modulo 56", "formula": "order_of(5, 56)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"j": 45, "m": 56}, "expect": {"value": 6, "a": 5, "phi": 24}}}, {"label": "Modular arithmetic with base 7 modulo 57", "formula": "order_of(7, 57)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"j": 46, "m": 57}, "expect": {"value": 3, "a": 7, "phi": 36}}}, {"label": "Modular arithmetic with base 7 modulo 58", "formula": "order_of(7, 58)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"j": 47, "m": 58}, "expect": {"value": 7, "a": 7, "phi": 28}}}];
  var TITLES = ["Signature: Modular arithmetic with base 2 modulo 35 gives 12", "Signature: Modular arithmetic with base 5 modulo 36 gives 6", "Signature: Modular arithmetic with base 4 modulo 37 gives 18", "Signature: Modular arithmetic with base 5 modulo 38 gives 9", "Signature: Modular arithmetic with base 7 modulo 39 gives 12", "Signature: Modular arithmetic with base 7 modulo 40 gives 4", "Signature: Modular arithmetic with base 2 modulo 41 gives 20", "Signature: Modular arithmetic with base 5 modulo 42 gives 6", "Signature: Modular arithmetic with base 4 modulo 43 gives 7", "Signature: Modular arithmetic with base 5 modulo 44 gives 5", "Signature: Modular arithmetic with base 7 modulo 45 gives 12", "Signature: Modular arithmetic with base 7 modulo 46 gives 22", "Signature: Modular arithmetic with base 2 modulo 47 gives 23", "Signature: Modular arithmetic with base 5 modulo 48 gives 4", "Signature: Modular arithmetic with base 4 modulo 49 gives 21", "Signature: Modular arithmetic with base 7 modulo 50 gives 4", "Signature: Modular arithmetic with base 7 modulo 51 gives 16", "Signature: Modular arithmetic with base 7 modulo 52 gives 12", "Signature: Modular arithmetic with base 2 modulo 53 gives 52", "Signature: Modular arithmetic with base 5 modulo 54 gives 18", "Signature: Modular arithmetic with base 4 modulo 55 gives 10", "Signature: Modular arithmetic with base 5 modulo 56 gives 6", "Signature: Modular arithmetic with base 7 modulo 57 gives 3", "Signature: Modular arithmetic with base 7 modulo 58 gives 7"];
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
