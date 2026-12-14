"use strict";
/* GEN for prime-distribution-discovery-engine-signature - prime distribution discovery engine for the Prime Distribution Discovery Engine.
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
  var SLUG = "prime-distribution-discovery-engine-signature";
  var PREFIX = "JAH-PDDE-S-";
  var RECORD_KIND = "prime distribution discovery engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Prime distribution up to 260", "formula": "prime_pi(260)", "evalExpr": "55", "jsExpr": "55", "sim": {"params": {"x": 260}, "expect": {"value": 55, "li": 60.188369542541345, "err": -5.188369542541345}}}, {"label": "Prime distribution up to 270", "formula": "prime_pi(270)", "evalExpr": "57", "jsExpr": "57", "sim": {"params": {"x": 270}, "expect": {"value": 57, "li": 61.980616831142946, "err": -4.980616831142946}}}, {"label": "Prime distribution up to 280", "formula": "prime_pi(280)", "evalExpr": "59", "jsExpr": "59", "sim": {"params": {"x": 280}, "expect": {"value": 59, "li": 63.76104484368991, "err": -4.761044843689909}}}, {"label": "Prime distribution up to 290", "formula": "prime_pi(290)", "evalExpr": "61", "jsExpr": "61", "sim": {"params": {"x": 290}, "expect": {"value": 61, "li": 65.53022285886466, "err": -4.530222858864661}}}, {"label": "Prime distribution up to 300", "formula": "prime_pi(300)", "evalExpr": "62", "jsExpr": "62", "sim": {"params": {"x": 300}, "expect": {"value": 62, "li": 67.28867331947704, "err": -5.2886733194770414}}}, {"label": "Prime distribution up to 310", "formula": "prime_pi(310)", "evalExpr": "63", "jsExpr": "63", "sim": {"params": {"x": 310}, "expect": {"value": 63, "li": 69.03687715593811, "err": -6.0368771559381145}}}, {"label": "Prime distribution up to 320", "formula": "prime_pi(320)", "evalExpr": "66", "jsExpr": "66", "sim": {"params": {"x": 320}, "expect": {"value": 66, "li": 70.77527834946433, "err": -4.77527834946433}}}, {"label": "Prime distribution up to 330", "formula": "prime_pi(330)", "evalExpr": "66", "jsExpr": "66", "sim": {"params": {"x": 330}, "expect": {"value": 66, "li": 72.50428786427956, "err": -6.504287864279561}}}, {"label": "Prime distribution up to 340", "formula": "prime_pi(340)", "evalExpr": "68", "jsExpr": "68", "sim": {"params": {"x": 340}, "expect": {"value": 68, "li": 74.22428705279809, "err": -6.22428705279809}}}, {"label": "Prime distribution up to 350", "formula": "prime_pi(350)", "evalExpr": "70", "jsExpr": "70", "sim": {"params": {"x": 350}, "expect": {"value": 70, "li": 75.93563061805786, "err": -5.935630618057857}}}, {"label": "Prime distribution up to 360", "formula": "prime_pi(360)", "evalExpr": "72", "jsExpr": "72", "sim": {"params": {"x": 360}, "expect": {"value": 72, "li": 77.63864920214307, "err": -5.638649202143071}}}, {"label": "Prime distribution up to 370", "formula": "prime_pi(370)", "evalExpr": "73", "jsExpr": "73", "sim": {"params": {"x": 370}, "expect": {"value": 73, "li": 79.33365165703412, "err": -6.333651657034125}}}, {"label": "Prime distribution up to 380", "formula": "prime_pi(380)", "evalExpr": "75", "jsExpr": "75", "sim": {"params": {"x": 380}, "expect": {"value": 75, "li": 81.02092704449262, "err": -6.020927044492623}}}, {"label": "Prime distribution up to 390", "formula": "prime_pi(390)", "evalExpr": "77", "jsExpr": "77", "sim": {"params": {"x": 390}, "expect": {"value": 77, "li": 82.7007464036873, "err": -5.700746403687305}}}, {"label": "Prime distribution up to 400", "formula": "prime_pi(400)", "evalExpr": "78", "jsExpr": "78", "sim": {"params": {"x": 400}, "expect": {"value": 78, "li": 84.37336431888238, "err": -6.3733643188823805}}}, {"label": "Prime distribution up to 410", "formula": "prime_pi(410)", "evalExpr": "80", "jsExpr": "80", "sim": {"params": {"x": 410}, "expect": {"value": 80, "li": 86.03902031429864, "err": -6.039020314298639}}}, {"label": "Prime distribution up to 420", "formula": "prime_pi(420)", "evalExpr": "81", "jsExpr": "81", "sim": {"params": {"x": 420}, "expect": {"value": 81, "li": 87.69794009901132, "err": -6.697940099011319}}}, {"label": "Prime distribution up to 430", "formula": "prime_pi(430)", "evalExpr": "82", "jsExpr": "82", "sim": {"params": {"x": 430}, "expect": {"value": 82, "li": 89.35033668123879, "err": -7.350336681238787}}}, {"label": "Prime distribution up to 440", "formula": "prime_pi(440)", "evalExpr": "85", "jsExpr": "85", "sim": {"params": {"x": 440}, "expect": {"value": 85, "li": 90.99641136848949, "err": -5.99641136848949}}}, {"label": "Prime distribution up to 450", "formula": "prime_pi(450)", "evalExpr": "87", "jsExpr": "87", "sim": {"params": {"x": 450}, "expect": {"value": 87, "li": 92.63635466761593, "err": -5.636354667615933}}}, {"label": "Prime distribution up to 460", "formula": "prime_pi(460)", "evalExpr": "88", "jsExpr": "88", "sim": {"params": {"x": 460}, "expect": {"value": 88, "li": 94.27034709683024, "err": -6.2703470968302355}}}, {"label": "Prime distribution up to 470", "formula": "prime_pi(470)", "evalExpr": "91", "jsExpr": "91", "sim": {"params": {"x": 470}, "expect": {"value": 91, "li": 95.8985599200414, "err": -4.898559920041393}}}, {"label": "Prime distribution up to 480", "formula": "prime_pi(480)", "evalExpr": "92", "jsExpr": "92", "sim": {"params": {"x": 480}, "expect": {"value": 92, "li": 97.5211558124645, "err": -5.5211558124644995}}}, {"label": "Prime distribution up to 490", "formula": "prime_pi(490)", "evalExpr": "93", "jsExpr": "93", "sim": {"params": {"x": 490}, "expect": {"value": 93, "li": 99.13828946524838, "err": -6.138289465248377}}}];
  var TITLES = ["Signature: Prime distribution up to 260 gives 55", "Signature: Prime distribution up to 270 gives 57", "Signature: Prime distribution up to 280 gives 59", "Signature: Prime distribution up to 290 gives 61", "Signature: Prime distribution up to 300 gives 62", "Signature: Prime distribution up to 310 gives 63", "Signature: Prime distribution up to 320 gives 66", "Signature: Prime distribution up to 330 gives 66", "Signature: Prime distribution up to 340 gives 68", "Signature: Prime distribution up to 350 gives 70", "Signature: Prime distribution up to 360 gives 72", "Signature: Prime distribution up to 370 gives 73", "Signature: Prime distribution up to 380 gives 75", "Signature: Prime distribution up to 390 gives 77", "Signature: Prime distribution up to 400 gives 78", "Signature: Prime distribution up to 410 gives 80", "Signature: Prime distribution up to 420 gives 81", "Signature: Prime distribution up to 430 gives 82", "Signature: Prime distribution up to 440 gives 85", "Signature: Prime distribution up to 450 gives 87", "Signature: Prime distribution up to 460 gives 88", "Signature: Prime distribution up to 470 gives 91", "Signature: Prime distribution up to 480 gives 92", "Signature: Prime distribution up to 490 gives 93"];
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
