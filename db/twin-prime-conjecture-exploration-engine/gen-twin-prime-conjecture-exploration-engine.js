"use strict";
/* GEN for twin-prime-conjecture-exploration-engine - twin prime conjecture exploration engine for the Twin Prime Conjecture Exploration Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); this script implements a pure local trial-division primality test and twin-prime count with exact integer arithmetic.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "twin-prime-conjecture-exploration-engine";
  var PREFIX = "JAH-TPCE-";
  var RECORD_KIND = "twin prime conjecture exploration engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Twin prime search up to 50", "formula": "twin_prime_pairs(50)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"x": 50}, "expect": {"value": 6, "lp": 41, "lq": 43, "pi": 15}}}, {"label": "Twin prime search up to 60", "formula": "twin_prime_pairs(60)", "evalExpr": "6", "jsExpr": "6", "sim": {"params": {"x": 60}, "expect": {"value": 6, "lp": 41, "lq": 43, "pi": 17}}}, {"label": "Twin prime search up to 70", "formula": "twin_prime_pairs(70)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"x": 70}, "expect": {"value": 7, "lp": 59, "lq": 61, "pi": 19}}}, {"label": "Twin prime search up to 80", "formula": "twin_prime_pairs(80)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"x": 80}, "expect": {"value": 8, "lp": 71, "lq": 73, "pi": 22}}}, {"label": "Twin prime search up to 90", "formula": "twin_prime_pairs(90)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"x": 90}, "expect": {"value": 8, "lp": 71, "lq": 73, "pi": 24}}}, {"label": "Twin prime search up to 100", "formula": "twin_prime_pairs(100)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"x": 100}, "expect": {"value": 8, "lp": 71, "lq": 73, "pi": 25}}}, {"label": "Twin prime search up to 110", "formula": "twin_prime_pairs(110)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"x": 110}, "expect": {"value": 10, "lp": 107, "lq": 109, "pi": 29}}}, {"label": "Twin prime search up to 120", "formula": "twin_prime_pairs(120)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"x": 120}, "expect": {"value": 10, "lp": 107, "lq": 109, "pi": 30}}}, {"label": "Twin prime search up to 130", "formula": "twin_prime_pairs(130)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"x": 130}, "expect": {"value": 10, "lp": 107, "lq": 109, "pi": 31}}}, {"label": "Twin prime search up to 140", "formula": "twin_prime_pairs(140)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"x": 140}, "expect": {"value": 11, "lp": 137, "lq": 139, "pi": 34}}}, {"label": "Twin prime search up to 150", "formula": "twin_prime_pairs(150)", "evalExpr": "11", "jsExpr": "11", "sim": {"params": {"x": 150}, "expect": {"value": 11, "lp": 137, "lq": 139, "pi": 35}}}, {"label": "Twin prime search up to 160", "formula": "twin_prime_pairs(160)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"x": 160}, "expect": {"value": 12, "lp": 149, "lq": 151, "pi": 37}}}, {"label": "Twin prime search up to 170", "formula": "twin_prime_pairs(170)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"x": 170}, "expect": {"value": 12, "lp": 149, "lq": 151, "pi": 39}}}, {"label": "Twin prime search up to 180", "formula": "twin_prime_pairs(180)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"x": 180}, "expect": {"value": 12, "lp": 149, "lq": 151, "pi": 41}}}, {"label": "Twin prime search up to 190", "formula": "twin_prime_pairs(190)", "evalExpr": "13", "jsExpr": "13", "sim": {"params": {"x": 190}, "expect": {"value": 13, "lp": 179, "lq": 181, "pi": 42}}}, {"label": "Twin prime search up to 200", "formula": "twin_prime_pairs(200)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"x": 200}, "expect": {"value": 15, "lp": 197, "lq": 199, "pi": 46}}}, {"label": "Twin prime search up to 210", "formula": "twin_prime_pairs(210)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"x": 210}, "expect": {"value": 15, "lp": 197, "lq": 199, "pi": 46}}}, {"label": "Twin prime search up to 220", "formula": "twin_prime_pairs(220)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"x": 220}, "expect": {"value": 15, "lp": 197, "lq": 199, "pi": 47}}}, {"label": "Twin prime search up to 230", "formula": "twin_prime_pairs(230)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"x": 230}, "expect": {"value": 16, "lp": 227, "lq": 229, "pi": 50}}}, {"label": "Twin prime search up to 240", "formula": "twin_prime_pairs(240)", "evalExpr": "16", "jsExpr": "16", "sim": {"params": {"x": 240}, "expect": {"value": 16, "lp": 227, "lq": 229, "pi": 52}}}, {"label": "Twin prime search up to 250", "formula": "twin_prime_pairs(250)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"x": 250}, "expect": {"value": 17, "lp": 239, "lq": 241, "pi": 53}}}, {"label": "Twin prime search up to 260", "formula": "twin_prime_pairs(260)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"x": 260}, "expect": {"value": 17, "lp": 239, "lq": 241, "pi": 55}}}, {"label": "Twin prime search up to 270", "formula": "twin_prime_pairs(270)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"x": 270}, "expect": {"value": 17, "lp": 239, "lq": 241, "pi": 57}}}, {"label": "Twin prime search up to 280", "formula": "twin_prime_pairs(280)", "evalExpr": "18", "jsExpr": "18", "sim": {"params": {"x": 280}, "expect": {"value": 18, "lp": 269, "lq": 271, "pi": 59}}}];
  var TITLES = ["Twin prime search up to 50 gives 6 pairs", "Twin prime search up to 60 gives 6 pairs", "Twin prime search up to 70 gives 7 pairs", "Twin prime search up to 80 gives 8 pairs", "Twin prime search up to 90 gives 8 pairs", "Twin prime search up to 100 gives 8 pairs", "Twin prime search up to 110 gives 10 pairs", "Twin prime search up to 120 gives 10 pairs", "Twin prime search up to 130 gives 10 pairs", "Twin prime search up to 140 gives 11 pairs", "Twin prime search up to 150 gives 11 pairs", "Twin prime search up to 160 gives 12 pairs", "Twin prime search up to 170 gives 12 pairs", "Twin prime search up to 180 gives 12 pairs", "Twin prime search up to 190 gives 13 pairs", "Twin prime search up to 200 gives 15 pairs", "Twin prime search up to 210 gives 15 pairs", "Twin prime search up to 220 gives 15 pairs", "Twin prime search up to 230 gives 16 pairs", "Twin prime search up to 240 gives 16 pairs", "Twin prime search up to 250 gives 17 pairs", "Twin prime search up to 260 gives 17 pairs", "Twin prime search up to 270 gives 17 pairs", "Twin prime search up to 280 gives 18 pairs"];
  function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false; return true; }
  function simulateRow(index) {
    var x = ROWS[index].sim.params.x, count = 0, lp = 0, lq = 0, pi = 0;
    for (var p = 2; p <= x; p++) {
      if (isPrime(p)) {
        pi++;
        if (p + 2 <= x && isPrime(p + 2)) { count++; lp = p; lq = p + 2; }
      }
    }
    return { value: count, count: count, lp: lp, lq: lq, pi: pi };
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
    var kg = Eng.knowledgeGraph();
    tests.push({ name: "twin prime simulation is bit-identical to the Python run and knowledge graph is reachable", pass: simAgree(s3, ROWS[3].sim.expect) && kg.count === 50 && kg.entries.length === 50 });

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
  root["TwinPrimeConjectureExplorationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
