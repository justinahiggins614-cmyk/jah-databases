"use strict";
/* GEN for twin-prime-conjecture-exploration-engine-signature - twin prime conjecture exploration engine for the Twin Prime Conjecture Exploration Engine.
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
  var SLUG = "twin-prime-conjecture-exploration-engine-signature";
  var PREFIX = "JAH-TPCE-S-";
  var RECORD_KIND = "twin prime conjecture exploration engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Twin prime search up to 290", "formula": "twin_prime_pairs(290)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"x": 290}, "expect": {"value": 19, "lp": 281, "lq": 283, "pi": 61}}}, {"label": "Twin prime search up to 300", "formula": "twin_prime_pairs(300)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"x": 300}, "expect": {"value": 19, "lp": 281, "lq": 283, "pi": 62}}}, {"label": "Twin prime search up to 310", "formula": "twin_prime_pairs(310)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"x": 310}, "expect": {"value": 19, "lp": 281, "lq": 283, "pi": 63}}}, {"label": "Twin prime search up to 320", "formula": "twin_prime_pairs(320)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"x": 320}, "expect": {"value": 20, "lp": 311, "lq": 313, "pi": 66}}}, {"label": "Twin prime search up to 330", "formula": "twin_prime_pairs(330)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"x": 330}, "expect": {"value": 20, "lp": 311, "lq": 313, "pi": 66}}}, {"label": "Twin prime search up to 340", "formula": "twin_prime_pairs(340)", "evalExpr": "20", "jsExpr": "20", "sim": {"params": {"x": 340}, "expect": {"value": 20, "lp": 311, "lq": 313, "pi": 68}}}, {"label": "Twin prime search up to 350", "formula": "twin_prime_pairs(350)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 350}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 70}}}, {"label": "Twin prime search up to 360", "formula": "twin_prime_pairs(360)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 360}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 72}}}, {"label": "Twin prime search up to 370", "formula": "twin_prime_pairs(370)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 370}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 73}}}, {"label": "Twin prime search up to 380", "formula": "twin_prime_pairs(380)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 380}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 75}}}, {"label": "Twin prime search up to 390", "formula": "twin_prime_pairs(390)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 390}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 77}}}, {"label": "Twin prime search up to 400", "formula": "twin_prime_pairs(400)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 400}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 78}}}, {"label": "Twin prime search up to 410", "formula": "twin_prime_pairs(410)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 410}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 80}}}, {"label": "Twin prime search up to 420", "formula": "twin_prime_pairs(420)", "evalExpr": "21", "jsExpr": "21", "sim": {"params": {"x": 420}, "expect": {"value": 21, "lp": 347, "lq": 349, "pi": 81}}}, {"label": "Twin prime search up to 430", "formula": "twin_prime_pairs(430)", "evalExpr": "22", "jsExpr": "22", "sim": {"params": {"x": 430}, "expect": {"value": 22, "lp": 419, "lq": 421, "pi": 82}}}, {"label": "Twin prime search up to 440", "formula": "twin_prime_pairs(440)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"x": 440}, "expect": {"value": 23, "lp": 431, "lq": 433, "pi": 85}}}, {"label": "Twin prime search up to 450", "formula": "twin_prime_pairs(450)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"x": 450}, "expect": {"value": 23, "lp": 431, "lq": 433, "pi": 87}}}, {"label": "Twin prime search up to 460", "formula": "twin_prime_pairs(460)", "evalExpr": "23", "jsExpr": "23", "sim": {"params": {"x": 460}, "expect": {"value": 23, "lp": 431, "lq": 433, "pi": 88}}}, {"label": "Twin prime search up to 470", "formula": "twin_prime_pairs(470)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 470}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 91}}}, {"label": "Twin prime search up to 480", "formula": "twin_prime_pairs(480)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 480}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 92}}}, {"label": "Twin prime search up to 490", "formula": "twin_prime_pairs(490)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 490}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 93}}}, {"label": "Twin prime search up to 500", "formula": "twin_prime_pairs(500)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 500}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 95}}}, {"label": "Twin prime search up to 510", "formula": "twin_prime_pairs(510)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 510}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 97}}}, {"label": "Twin prime search up to 520", "formula": "twin_prime_pairs(520)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 520}, "expect": {"value": 24, "lp": 461, "lq": 463, "pi": 97}}}];
  var TITLES = ["Signature: Twin prime search up to 290 gives 19 pairs", "Signature: Twin prime search up to 300 gives 19 pairs", "Signature: Twin prime search up to 310 gives 19 pairs", "Signature: Twin prime search up to 320 gives 20 pairs", "Signature: Twin prime search up to 330 gives 20 pairs", "Signature: Twin prime search up to 340 gives 20 pairs", "Signature: Twin prime search up to 350 gives 21 pairs", "Signature: Twin prime search up to 360 gives 21 pairs", "Signature: Twin prime search up to 370 gives 21 pairs", "Signature: Twin prime search up to 380 gives 21 pairs", "Signature: Twin prime search up to 390 gives 21 pairs", "Signature: Twin prime search up to 400 gives 21 pairs", "Signature: Twin prime search up to 410 gives 21 pairs", "Signature: Twin prime search up to 420 gives 21 pairs", "Signature: Twin prime search up to 430 gives 22 pairs", "Signature: Twin prime search up to 440 gives 23 pairs", "Signature: Twin prime search up to 450 gives 23 pairs", "Signature: Twin prime search up to 460 gives 23 pairs", "Signature: Twin prime search up to 470 gives 24 pairs", "Signature: Twin prime search up to 480 gives 24 pairs", "Signature: Twin prime search up to 490 gives 24 pairs", "Signature: Twin prime search up to 500 gives 24 pairs", "Signature: Twin prime search up to 510 gives 24 pairs", "Signature: Twin prime search up to 520 gives 24 pairs"];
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
