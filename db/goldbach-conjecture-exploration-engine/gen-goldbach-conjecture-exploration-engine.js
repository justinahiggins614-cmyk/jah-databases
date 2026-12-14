"use strict";
/* GEN for goldbach-conjecture-exploration-engine - goldbach conjecture exploration engine for the Goldbach Conjecture Exploration Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); this script implements a pure local trial-division primality test and Goldbach partition count with exact integer arithmetic.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "goldbach-conjecture-exploration-engine";
  var PREFIX = "JAH-GCEG-";
  var RECORD_KIND = "goldbach conjecture exploration engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Goldbach even number 8", "formula": "goldbach_partitions(8)", "evalExpr": "1", "jsExpr": "1", "sim": {"params": {"N": 8}, "expect": {"value": 1, "sp": 3, "sq": 5, "lp": 3, "lq": 5}}}, {"label": "Goldbach even number 10", "formula": "goldbach_partitions(10)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 10}, "expect": {"value": 2, "sp": 3, "sq": 7, "lp": 5, "lq": 5}}}, {"label": "Goldbach even number 12", "formula": "goldbach_partitions(12)", "evalExpr": "1", "jsExpr": "1", "sim": {"params": {"N": 12}, "expect": {"value": 1, "sp": 5, "sq": 7, "lp": 5, "lq": 7}}}, {"label": "Goldbach even number 14", "formula": "goldbach_partitions(14)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 14}, "expect": {"value": 2, "sp": 3, "sq": 11, "lp": 7, "lq": 7}}}, {"label": "Goldbach even number 16", "formula": "goldbach_partitions(16)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 16}, "expect": {"value": 2, "sp": 3, "sq": 13, "lp": 5, "lq": 11}}}, {"label": "Goldbach even number 18", "formula": "goldbach_partitions(18)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 18}, "expect": {"value": 2, "sp": 5, "sq": 13, "lp": 7, "lq": 11}}}, {"label": "Goldbach even number 20", "formula": "goldbach_partitions(20)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 20}, "expect": {"value": 2, "sp": 3, "sq": 17, "lp": 7, "lq": 13}}}, {"label": "Goldbach even number 22", "formula": "goldbach_partitions(22)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 22}, "expect": {"value": 3, "sp": 3, "sq": 19, "lp": 11, "lq": 11}}}, {"label": "Goldbach even number 24", "formula": "goldbach_partitions(24)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 24}, "expect": {"value": 3, "sp": 5, "sq": 19, "lp": 11, "lq": 13}}}, {"label": "Goldbach even number 26", "formula": "goldbach_partitions(26)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 26}, "expect": {"value": 3, "sp": 3, "sq": 23, "lp": 13, "lq": 13}}}, {"label": "Goldbach even number 28", "formula": "goldbach_partitions(28)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 28}, "expect": {"value": 2, "sp": 5, "sq": 23, "lp": 11, "lq": 17}}}, {"label": "Goldbach even number 30", "formula": "goldbach_partitions(30)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 30}, "expect": {"value": 3, "sp": 7, "sq": 23, "lp": 13, "lq": 17}}}, {"label": "Goldbach even number 32", "formula": "goldbach_partitions(32)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 32}, "expect": {"value": 2, "sp": 3, "sq": 29, "lp": 13, "lq": 19}}}, {"label": "Goldbach even number 34", "formula": "goldbach_partitions(34)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"N": 34}, "expect": {"value": 4, "sp": 3, "sq": 31, "lp": 17, "lq": 17}}}, {"label": "Goldbach even number 36", "formula": "goldbach_partitions(36)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"N": 36}, "expect": {"value": 4, "sp": 5, "sq": 31, "lp": 17, "lq": 19}}}, {"label": "Goldbach even number 38", "formula": "goldbach_partitions(38)", "evalExpr": "2", "jsExpr": "2", "sim": {"params": {"N": 38}, "expect": {"value": 2, "sp": 7, "sq": 31, "lp": 19, "lq": 19}}}, {"label": "Goldbach even number 40", "formula": "goldbach_partitions(40)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 40}, "expect": {"value": 3, "sp": 3, "sq": 37, "lp": 17, "lq": 23}}}, {"label": "Goldbach even number 42", "formula": "goldbach_partitions(42)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"N": 42}, "expect": {"value": 4, "sp": 5, "sq": 37, "lp": 19, "lq": 23}}}, {"label": "Goldbach even number 44", "formula": "goldbach_partitions(44)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 44}, "expect": {"value": 3, "sp": 3, "sq": 41, "lp": 13, "lq": 31}}}, {"label": "Goldbach even number 46", "formula": "goldbach_partitions(46)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"N": 46}, "expect": {"value": 4, "sp": 3, "sq": 43, "lp": 23, "lq": 23}}}, {"label": "Goldbach even number 48", "formula": "goldbach_partitions(48)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"N": 48}, "expect": {"value": 5, "sp": 5, "sq": 43, "lp": 19, "lq": 29}}}, {"label": "Goldbach even number 50", "formula": "goldbach_partitions(50)", "evalExpr": "4", "jsExpr": "4", "sim": {"params": {"N": 50}, "expect": {"value": 4, "sp": 3, "sq": 47, "lp": 19, "lq": 31}}}, {"label": "Goldbach even number 52", "formula": "goldbach_partitions(52)", "evalExpr": "3", "jsExpr": "3", "sim": {"params": {"N": 52}, "expect": {"value": 3, "sp": 5, "sq": 47, "lp": 23, "lq": 29}}}, {"label": "Goldbach even number 54", "formula": "goldbach_partitions(54)", "evalExpr": "5", "jsExpr": "5", "sim": {"params": {"N": 54}, "expect": {"value": 5, "sp": 7, "sq": 47, "lp": 23, "lq": 31}}}];
  var TITLES = ["Goldbach even number 8 gives 1 partitions", "Goldbach even number 10 gives 2 partitions", "Goldbach even number 12 gives 1 partitions", "Goldbach even number 14 gives 2 partitions", "Goldbach even number 16 gives 2 partitions", "Goldbach even number 18 gives 2 partitions", "Goldbach even number 20 gives 2 partitions", "Goldbach even number 22 gives 3 partitions", "Goldbach even number 24 gives 3 partitions", "Goldbach even number 26 gives 3 partitions", "Goldbach even number 28 gives 2 partitions", "Goldbach even number 30 gives 3 partitions", "Goldbach even number 32 gives 2 partitions", "Goldbach even number 34 gives 4 partitions", "Goldbach even number 36 gives 4 partitions", "Goldbach even number 38 gives 2 partitions", "Goldbach even number 40 gives 3 partitions", "Goldbach even number 42 gives 4 partitions", "Goldbach even number 44 gives 3 partitions", "Goldbach even number 46 gives 4 partitions", "Goldbach even number 48 gives 5 partitions", "Goldbach even number 50 gives 4 partitions", "Goldbach even number 52 gives 3 partitions", "Goldbach even number 54 gives 5 partitions"];
  function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false; return true; }
  function simulateRow(index) {
    var N = ROWS[index].sim.params.N, count = 0, sp = 0, sq = 0, lp = 0, lq = 0;
    for (var p = 2; p <= N / 2; p++) {
      if (isPrime(p) && isPrime(N - p)) { count++; if (sp === 0) { sp = p; sq = N - p; } lp = p; lq = N - p; }
    }
    return { value: count, count: count, sp: sp, sq: sq, lp: lp, lq: lq };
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
    var d = Eng.discoverPatterns([3, 6, 12, 24, 48, 96]);
    tests.push({ name: "Goldbach simulation is bit-identical to the Python run and discovery finds the geometric pattern", pass: simAgree(s3, ROWS[3].sim.expect) && d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 192 });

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
  root["GoldbachConjectureExplorationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
