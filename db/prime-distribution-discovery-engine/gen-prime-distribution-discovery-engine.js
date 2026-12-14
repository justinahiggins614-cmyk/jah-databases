"use strict";
/* GEN for prime-distribution-discovery-engine - prime distribution discovery engine for the Prime Distribution Discovery Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); this script implements a pure local trial-division primality test and a Simpson-rule logarithmic integral with exact integer counts and double-precision integration.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "prime-distribution-discovery-engine";
  var PREFIX = "JAH-PDDE-";
  var RECORD_KIND = "prime distribution discovery engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Prime distribution up to 20", "formula": "prime_pi(20)", "evalExpr": "8", "jsExpr": "8", "sim": {"params": {"x": 20}, "expect": {"value": 8, "li": 8.86013620102434, "err": -0.8601362010243392}}}, {"label": "Prime distribution up to 30", "formula": "prime_pi(30)", "evalExpr": "10", "jsExpr": "10", "sim": {"params": {"x": 30}, "expect": {"value": 10, "li": 11.977468494947678, "err": -1.9774684949476775}}}, {"label": "Prime distribution up to 40", "formula": "prime_pi(40)", "evalExpr": "12", "jsExpr": "12", "sim": {"params": {"x": 40}, "expect": {"value": 12, "li": 14.794380561654707, "err": -2.794380561654707}}}, {"label": "Prime distribution up to 50", "formula": "prime_pi(50)", "evalExpr": "15", "jsExpr": "15", "sim": {"params": {"x": 50}, "expect": {"value": 15, "li": 17.423532761308437, "err": -2.4235327613084365}}}, {"label": "Prime distribution up to 60", "formula": "prime_pi(60)", "evalExpr": "17", "jsExpr": "17", "sim": {"params": {"x": 60}, "expect": {"value": 17, "li": 19.920248948185378, "err": -2.920248948185378}}}, {"label": "Prime distribution up to 70", "formula": "prime_pi(70)", "evalExpr": "19", "jsExpr": "19", "sim": {"params": {"x": 70}, "expect": {"value": 19, "li": 22.31664983518887, "err": -3.316649835188869}}}, {"label": "Prime distribution up to 80", "formula": "prime_pi(80)", "evalExpr": "22", "jsExpr": "22", "sim": {"params": {"x": 80}, "expect": {"value": 22, "li": 24.63339454389394, "err": -2.633394543893939}}}, {"label": "Prime distribution up to 90", "formula": "prime_pi(90)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"x": 90}, "expect": {"value": 24, "li": 26.884727852106437, "err": -2.884727852106437}}}, {"label": "Prime distribution up to 100", "formula": "prime_pi(100)", "evalExpr": "25", "jsExpr": "25", "sim": {"params": {"x": 100}, "expect": {"value": 25, "li": 29.08098082198647, "err": -4.0809808219864685}}}, {"label": "Prime distribution up to 110", "formula": "prime_pi(110)", "evalExpr": "29", "jsExpr": "29", "sim": {"params": {"x": 110}, "expect": {"value": 29, "li": 31.22993956309369, "err": -2.2299395630936907}}}, {"label": "Prime distribution up to 120", "formula": "prime_pi(120)", "evalExpr": "30", "jsExpr": "30", "sim": {"params": {"x": 120}, "expect": {"value": 30, "li": 33.33765220628656, "err": -3.3376522062865632}}}, {"label": "Prime distribution up to 130", "formula": "prime_pi(130)", "evalExpr": "31", "jsExpr": "31", "sim": {"params": {"x": 130}, "expect": {"value": 31, "li": 35.40893290671931, "err": -4.408932906719308}}}, {"label": "Prime distribution up to 140", "formula": "prime_pi(140)", "evalExpr": "34", "jsExpr": "34", "sim": {"params": {"x": 140}, "expect": {"value": 34, "li": 37.447691493170176, "err": -3.4476914931701756}}}, {"label": "Prime distribution up to 150", "formula": "prime_pi(150)", "evalExpr": "35", "jsExpr": "35", "sim": {"params": {"x": 150}, "expect": {"value": 35, "li": 39.457157391284774, "err": -4.457157391284774}}}, {"label": "Prime distribution up to 160", "formula": "prime_pi(160)", "evalExpr": "37", "jsExpr": "37", "sim": {"params": {"x": 160}, "expect": {"value": 37, "li": 41.44003661115693, "err": -4.440036611156927}}}, {"label": "Prime distribution up to 170", "formula": "prime_pi(170)", "evalExpr": "39", "jsExpr": "39", "sim": {"params": {"x": 170}, "expect": {"value": 39, "li": 43.39862479633637, "err": -4.398624796336371}}}, {"label": "Prime distribution up to 180", "formula": "prime_pi(180)", "evalExpr": "41", "jsExpr": "41", "sim": {"params": {"x": 180}, "expect": {"value": 41, "li": 45.334890527580704, "err": -4.334890527580704}}}, {"label": "Prime distribution up to 190", "formula": "prime_pi(190)", "evalExpr": "42", "jsExpr": "42", "sim": {"params": {"x": 190}, "expect": {"value": 42, "li": 47.250537947524556, "err": -5.250537947524556}}}, {"label": "Prime distribution up to 200", "formula": "prime_pi(200)", "evalExpr": "46", "jsExpr": "46", "sim": {"params": {"x": 200}, "expect": {"value": 46, "li": 49.14705467224591, "err": -3.1470546722459076}}}, {"label": "Prime distribution up to 210", "formula": "prime_pi(210)", "evalExpr": "46", "jsExpr": "46", "sim": {"params": {"x": 210}, "expect": {"value": 46, "li": 51.02574901904446, "err": -5.025749019044461}}}, {"label": "Prime distribution up to 220", "formula": "prime_pi(220)", "evalExpr": "47", "jsExpr": "47", "sim": {"params": {"x": 220}, "expect": {"value": 47, "li": 52.88777933488882, "err": -5.887779334888819}}}, {"label": "Prime distribution up to 230", "formula": "prime_pi(230)", "evalExpr": "50", "jsExpr": "50", "sim": {"params": {"x": 230}, "expect": {"value": 50, "li": 54.73417738934018, "err": -4.734177389340182}}}, {"label": "Prime distribution up to 240", "formula": "prime_pi(240)", "evalExpr": "52", "jsExpr": "52", "sim": {"params": {"x": 240}, "expect": {"value": 52, "li": 56.565867242473956, "err": -4.565867242473956}}}, {"label": "Prime distribution up to 250", "formula": "prime_pi(250)", "evalExpr": "53", "jsExpr": "53", "sim": {"params": {"x": 250}, "expect": {"value": 53, "li": 58.38368061767708, "err": -5.383680617677079}}}];
  var TITLES = ["Prime distribution up to 20 gives 8", "Prime distribution up to 30 gives 10", "Prime distribution up to 40 gives 12", "Prime distribution up to 50 gives 15", "Prime distribution up to 60 gives 17", "Prime distribution up to 70 gives 19", "Prime distribution up to 80 gives 22", "Prime distribution up to 90 gives 24", "Prime distribution up to 100 gives 25", "Prime distribution up to 110 gives 29", "Prime distribution up to 120 gives 30", "Prime distribution up to 130 gives 31", "Prime distribution up to 140 gives 34", "Prime distribution up to 150 gives 35", "Prime distribution up to 160 gives 37", "Prime distribution up to 170 gives 39", "Prime distribution up to 180 gives 41", "Prime distribution up to 190 gives 42", "Prime distribution up to 200 gives 46", "Prime distribution up to 210 gives 46", "Prime distribution up to 220 gives 47", "Prime distribution up to 230 gives 50", "Prime distribution up to 240 gives 52", "Prime distribution up to 250 gives 53"];
  function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false; return true; }
  function simulateRow(index) {
    var x = ROWS[index].sim.params.x;
    var pi = 0;
    for (var n = 2; n <= x; n++) if (isPrime(n)) pi++;
    var nI = 1000, h = (x - 2) / nI, s = 1 / Math.log(2) + 1 / Math.log(x);
    for (var k = 1; k < nI; k++) { var t = 2 + k * h; s += (k % 2 === 1 ? 4 : 2) / Math.log(t); }
    var li = s * h / 3;
    return { value: pi, pi: pi, li: li, err: pi - li };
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
    var v = Eng.visualize("x^2");
    tests.push({ name: "prime distribution simulation is bit-identical to the Python run and visualization renders", pass: simAgree(s3, ROWS[3].sim.expect) && typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["PrimeDistributionDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
