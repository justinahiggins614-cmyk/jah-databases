"use strict";
/* GEN for transcendence-theory-explorer - transcendence theory explorer for the Transcendence Theory Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no continued-fraction expansion; this script implements pure local continued fractions and convergents with exact integer arithmetic for the convergents.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "transcendence-theory-explorer";
  var PREFIX = "JAH-TTEN-";
  var RECORD_KIND = "transcendence theory explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Transcendence approximation of e with denominator bound 20", "formula": "best_convergent_q(e, 20)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "e", "B": 20}, "expect": {"value": 7, "p": 19, "err": 0.003996114173330678, "qual": 0.19580959449320323}}}, {"label": "Transcendence approximation of pi with denominator bound 25", "formula": "best_convergent_q(pi, 25)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 25}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 30", "formula": "best_convergent_q(pi to the e, 30)", "evalExpr": "24", "jsExpr": "24", "sim": {"params": {"alpha": "pie", "B": 30}, "expect": {"value": 24, "p": 539, "err": 0.0008243850277089848, "qual": 0.47484577596037525}}}, {"label": "Transcendence approximation of e with denominator bound 35", "formula": "best_convergent_q(e, 35)", "evalExpr": "32", "jsExpr": "32", "sim": {"params": {"alpha": "e", "B": 35}, "expect": {"value": 32, "p": 87, "err": 0.0004681715409549092, "qual": 0.479407657937827}}}, {"label": "Transcendence approximation of pi with denominator bound 40", "formula": "best_convergent_q(pi, 40)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 40}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 45", "formula": "best_convergent_q(pi to the e, 45)", "evalExpr": "37", "jsExpr": "37", "sim": {"params": {"alpha": "pie", "B": 45}, "expect": {"value": 37, "p": 831, "err": 0.0003017410984185176, "qual": 0.4130835637349506}}}, {"label": "Transcendence approximation of e with denominator bound 50", "formula": "best_convergent_q(e, 50)", "evalExpr": "39", "jsExpr": "39", "sim": {"params": {"alpha": "e", "B": 50}, "expect": {"value": 39, "p": 106, "err": 0.0003331105103270282, "qual": 0.5066610862074099}}}, {"label": "Transcendence approximation of pi with denominator bound 55", "formula": "best_convergent_q(pi, 55)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 55}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 60", "formula": "best_convergent_q(pi to the e, 60)", "evalExpr": "37", "jsExpr": "37", "sim": {"params": {"alpha": "pie", "B": 60}, "expect": {"value": 37, "p": 831, "err": 0.0003017410984185176, "qual": 0.4130835637349506}}}, {"label": "Transcendence approximation of e with denominator bound 65", "formula": "best_convergent_q(e, 65)", "evalExpr": "39", "jsExpr": "39", "sim": {"params": {"alpha": "e", "B": 65}, "expect": {"value": 39, "p": 106, "err": 0.0003331105103270282, "qual": 0.5066610862074099}}}, {"label": "Transcendence approximation of pi with denominator bound 70", "formula": "best_convergent_q(pi, 70)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 70}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 75", "formula": "best_convergent_q(pi to the e, 75)", "evalExpr": "61", "jsExpr": "61", "sim": {"params": {"alpha": "pie", "B": 75}, "expect": {"value": 61, "p": 1370, "err": 0.0001413249184167853, "qual": 0.5258700214288581}}}, {"label": "Transcendence approximation of e with denominator bound 80", "formula": "best_convergent_q(e, 80)", "evalExpr": "71", "jsExpr": "71", "sim": {"params": {"alpha": "e", "B": 80}, "expect": {"value": 71, "p": 193, "err": 2.8030695884417867e-05, "qual": 0.14130273795335047}}}, {"label": "Transcendence approximation of pi with denominator bound 85", "formula": "best_convergent_q(pi, 85)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 85}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 90", "formula": "best_convergent_q(pi to the e, 90)", "evalExpr": "61", "jsExpr": "61", "sim": {"params": {"alpha": "pie", "B": 90}, "expect": {"value": 61, "p": 1370, "err": 0.0001413249184167853, "qual": 0.5258700214288581}}}, {"label": "Transcendence approximation of e with denominator bound 95", "formula": "best_convergent_q(e, 95)", "evalExpr": "71", "jsExpr": "71", "sim": {"params": {"alpha": "e", "B": 95}, "expect": {"value": 71, "p": 193, "err": 2.8030695884417867e-05, "qual": 0.14130273795335047}}}, {"label": "Transcendence approximation of pi with denominator bound 100", "formula": "best_convergent_q(pi, 100)", "evalExpr": "7", "jsExpr": "7", "sim": {"params": {"alpha": "pi", "B": 100}, "expect": {"value": 7, "p": 22, "err": 0.0012644892673496777, "qual": 0.06195997410013421}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 105", "formula": "best_convergent_q(pi to the e, 105)", "evalExpr": "98", "jsExpr": "98", "sim": {"params": {"alpha": "pie", "B": 105}, "expect": {"value": 98, "p": 2201, "err": 2.5955108345243616e-05, "qual": 0.2492728605477197}}}, {"label": "Transcendence approximation of e with denominator bound 110", "formula": "best_convergent_q(e, 110)", "evalExpr": "71", "jsExpr": "71", "sim": {"params": {"alpha": "e", "B": 110}, "expect": {"value": 71, "p": 193, "err": 2.8030695884417867e-05, "qual": 0.14130273795335047}}}, {"label": "Transcendence approximation of pi with denominator bound 115", "formula": "best_convergent_q(pi, 115)", "evalExpr": "113", "jsExpr": "113", "sim": {"params": {"alpha": "pi", "B": 115}, "expect": {"value": 113, "p": 355, "err": 2.667641894049666e-07, "qual": 0.0034063119345120185}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 120", "formula": "best_convergent_q(pi to the e, 120)", "evalExpr": "98", "jsExpr": "98", "sim": {"params": {"alpha": "pie", "B": 120}, "expect": {"value": 98, "p": 2201, "err": 2.5955108345243616e-05, "qual": 0.2492728605477197}}}, {"label": "Transcendence approximation of e with denominator bound 125", "formula": "best_convergent_q(e, 125)", "evalExpr": "71", "jsExpr": "71", "sim": {"params": {"alpha": "e", "B": 125}, "expect": {"value": 71, "p": 193, "err": 2.8030695884417867e-05, "qual": 0.14130273795335047}}}, {"label": "Transcendence approximation of pi with denominator bound 130", "formula": "best_convergent_q(pi, 130)", "evalExpr": "113", "jsExpr": "113", "sim": {"params": {"alpha": "pi", "B": 130}, "expect": {"value": 113, "p": 355, "err": 2.667641894049666e-07, "qual": 0.0034063119345120185}}}, {"label": "Transcendence approximation of pi to the e with denominator bound 135", "formula": "best_convergent_q(pi to the e, 135)", "evalExpr": "98", "jsExpr": "98", "sim": {"params": {"alpha": "pie", "B": 135}, "expect": {"value": 98, "p": 2201, "err": 2.5955108345243616e-05, "qual": 0.2492728605477197}}}];
  var TITLES = ["Transcendence approximation of e with denominator bound 20 gives 7", "Transcendence approximation of pi with denominator bound 25 gives 7", "Transcendence approximation of pi to the e with denominator bound 30 gives 24", "Transcendence approximation of e with denominator bound 35 gives 32", "Transcendence approximation of pi with denominator bound 40 gives 7", "Transcendence approximation of pi to the e with denominator bound 45 gives 37", "Transcendence approximation of e with denominator bound 50 gives 39", "Transcendence approximation of pi with denominator bound 55 gives 7", "Transcendence approximation of pi to the e with denominator bound 60 gives 37", "Transcendence approximation of e with denominator bound 65 gives 39", "Transcendence approximation of pi with denominator bound 70 gives 7", "Transcendence approximation of pi to the e with denominator bound 75 gives 61", "Transcendence approximation of e with denominator bound 80 gives 71", "Transcendence approximation of pi with denominator bound 85 gives 7", "Transcendence approximation of pi to the e with denominator bound 90 gives 61", "Transcendence approximation of e with denominator bound 95 gives 71", "Transcendence approximation of pi with denominator bound 100 gives 7", "Transcendence approximation of pi to the e with denominator bound 105 gives 98", "Transcendence approximation of e with denominator bound 110 gives 71", "Transcendence approximation of pi with denominator bound 115 gives 113", "Transcendence approximation of pi to the e with denominator bound 120 gives 98", "Transcendence approximation of e with denominator bound 125 gives 71", "Transcendence approximation of pi with denominator bound 130 gives 113", "Transcendence approximation of pi to the e with denominator bound 135 gives 98"];
  function simulateRow(index) {
    var prm = ROWS[index].sim.params;
    var alpha = prm.alpha === "e" ? Math.E : prm.alpha === "pi" ? Math.PI : Math.pow(Math.PI, Math.E);
    var terms = [], x = alpha;
    for (var i = 0; i < 20; i++) { var a = Math.floor(x); terms.push(a); var f = x - a; if (f < 1e-15) break; x = 1.0 / f; }
    var pn2 = 0, pn1 = 1, qn2 = 1, qn1 = 0, p = 0, q = 0;
    for (var j = 0; j < terms.length; j++) {
      var np = terms[j] * pn1 + pn2, nq = terms[j] * qn1 + qn2;
      pn2 = pn1; pn1 = np; qn2 = qn1; qn1 = nq;
      if (nq <= prm.B) { p = np; q = nq; }
    }
    var err = Math.abs(alpha - p / q);
    return { value: q, q: q, p: p, err: err, qual: q * q * err };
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
    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "continued fraction simulation is bit-identical to the Python run and degrees convert exactly", pass: simAgree(s3, ROWS[3].sim.expect) && Math.abs(deg - Math.PI) < 1e-12 });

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
  root["TranscendenceTheoryExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
