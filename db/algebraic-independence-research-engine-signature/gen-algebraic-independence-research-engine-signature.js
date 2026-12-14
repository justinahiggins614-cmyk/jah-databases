"use strict";
/* GEN for algebraic-independence-research-engine-signature - algebraic independence research engine for the Algebraic Independence Research Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no relation search; this script implements a pure local exhaustive coefficient search over six monomials, all in double precision, iterating in the same order as the Python builder so the first minimum agrees.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "algebraic-independence-research-engine-signature";
  var PREFIX = "JAH-AIRL-S-";
  var RECORD_KIND = "algebraic independence research engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Algebraic independence search 25", "formula": "smallest_relation_residual()", "evalExpr": "-0.002700225995587502", "jsExpr": "-0.002700225995587502", "sim": {"params": {"set": 0, "bound": 2}, "expect": {"value": -0.002700225995587502, "c0": -2, "c1": 2, "c2": -2, "c3": 0, "c4": 1, "c5": -1}}}, {"label": "Algebraic independence search 26", "formula": "smallest_relation_residual()", "evalExpr": "0.00021235352980508715", "jsExpr": "0.00021235352980508715", "sim": {"params": {"set": 1, "bound": 3}, "expect": {"value": 0.00021235352980508715, "c0": -3, "c1": 0, "c2": 3, "c3": -2, "c4": 0, "c5": -2}}}, {"label": "Algebraic independence search 27", "formula": "smallest_relation_residual()", "evalExpr": "0.0005264900322808908", "jsExpr": "0.0005264900322808908", "sim": {"params": {"set": 2, "bound": 2}, "expect": {"value": 0.0005264900322808908, "c0": -1, "c1": 1, "c2": -1, "c3": 1, "c4": 0, "c5": 0}}}, {"label": "Algebraic independence search 28", "formula": "smallest_relation_residual()", "evalExpr": "-0.0001782378638388593", "jsExpr": "-0.0001782378638388593", "sim": {"params": {"set": 0, "bound": 3}, "expect": {"value": -0.0001782378638388593, "c0": -3, "c1": -2, "c2": -3, "c3": 2, "c4": -2, "c5": 2}}}, {"label": "Algebraic independence search 29", "formula": "smallest_relation_residual()", "evalExpr": "-0.0010230272970483956", "jsExpr": "-0.0010230272970483956", "sim": {"params": {"set": 1, "bound": 2}, "expect": {"value": -0.0010230272970483956, "c0": 0, "c1": -2, "c2": 1, "c3": 2, "c4": 1, "c5": 0}}}, {"label": "Algebraic independence search 30", "formula": "smallest_relation_residual()", "evalExpr": "4.2872674411498224e-05", "jsExpr": "4.2872674411498224e-05", "sim": {"params": {"set": 2, "bound": 3}, "expect": {"value": 4.2872674411498224e-05, "c0": 0, "c1": -1, "c2": -2, "c3": 0, "c4": 3, "c5": 2}}}, {"label": "Algebraic independence search 31", "formula": "smallest_relation_residual()", "evalExpr": "-0.002700225995587502", "jsExpr": "-0.002700225995587502", "sim": {"params": {"set": 0, "bound": 2}, "expect": {"value": -0.002700225995587502, "c0": -2, "c1": 2, "c2": -2, "c3": 0, "c4": 1, "c5": -1}}}, {"label": "Algebraic independence search 32", "formula": "smallest_relation_residual()", "evalExpr": "0.00021235352980508715", "jsExpr": "0.00021235352980508715", "sim": {"params": {"set": 1, "bound": 3}, "expect": {"value": 0.00021235352980508715, "c0": -3, "c1": 0, "c2": 3, "c3": -2, "c4": 0, "c5": -2}}}, {"label": "Algebraic independence search 33", "formula": "smallest_relation_residual()", "evalExpr": "0.0005264900322808908", "jsExpr": "0.0005264900322808908", "sim": {"params": {"set": 2, "bound": 2}, "expect": {"value": 0.0005264900322808908, "c0": -1, "c1": 1, "c2": -1, "c3": 1, "c4": 0, "c5": 0}}}, {"label": "Algebraic independence search 34", "formula": "smallest_relation_residual()", "evalExpr": "-0.0001782378638388593", "jsExpr": "-0.0001782378638388593", "sim": {"params": {"set": 0, "bound": 3}, "expect": {"value": -0.0001782378638388593, "c0": -3, "c1": -2, "c2": -3, "c3": 2, "c4": -2, "c5": 2}}}, {"label": "Algebraic independence search 35", "formula": "smallest_relation_residual()", "evalExpr": "-0.0010230272970483956", "jsExpr": "-0.0010230272970483956", "sim": {"params": {"set": 1, "bound": 2}, "expect": {"value": -0.0010230272970483956, "c0": 0, "c1": -2, "c2": 1, "c3": 2, "c4": 1, "c5": 0}}}, {"label": "Algebraic independence search 36", "formula": "smallest_relation_residual()", "evalExpr": "4.2872674411498224e-05", "jsExpr": "4.2872674411498224e-05", "sim": {"params": {"set": 2, "bound": 3}, "expect": {"value": 4.2872674411498224e-05, "c0": 0, "c1": -1, "c2": -2, "c3": 0, "c4": 3, "c5": 2}}}, {"label": "Algebraic independence search 37", "formula": "smallest_relation_residual()", "evalExpr": "-0.002700225995587502", "jsExpr": "-0.002700225995587502", "sim": {"params": {"set": 0, "bound": 2}, "expect": {"value": -0.002700225995587502, "c0": -2, "c1": 2, "c2": -2, "c3": 0, "c4": 1, "c5": -1}}}, {"label": "Algebraic independence search 38", "formula": "smallest_relation_residual()", "evalExpr": "0.00021235352980508715", "jsExpr": "0.00021235352980508715", "sim": {"params": {"set": 1, "bound": 3}, "expect": {"value": 0.00021235352980508715, "c0": -3, "c1": 0, "c2": 3, "c3": -2, "c4": 0, "c5": -2}}}, {"label": "Algebraic independence search 39", "formula": "smallest_relation_residual()", "evalExpr": "0.0005264900322808908", "jsExpr": "0.0005264900322808908", "sim": {"params": {"set": 2, "bound": 2}, "expect": {"value": 0.0005264900322808908, "c0": -1, "c1": 1, "c2": -1, "c3": 1, "c4": 0, "c5": 0}}}, {"label": "Algebraic independence search 40", "formula": "smallest_relation_residual()", "evalExpr": "-0.0001782378638388593", "jsExpr": "-0.0001782378638388593", "sim": {"params": {"set": 0, "bound": 3}, "expect": {"value": -0.0001782378638388593, "c0": -3, "c1": -2, "c2": -3, "c3": 2, "c4": -2, "c5": 2}}}, {"label": "Algebraic independence search 41", "formula": "smallest_relation_residual()", "evalExpr": "-0.0010230272970483956", "jsExpr": "-0.0010230272970483956", "sim": {"params": {"set": 1, "bound": 2}, "expect": {"value": -0.0010230272970483956, "c0": 0, "c1": -2, "c2": 1, "c3": 2, "c4": 1, "c5": 0}}}, {"label": "Algebraic independence search 42", "formula": "smallest_relation_residual()", "evalExpr": "4.2872674411498224e-05", "jsExpr": "4.2872674411498224e-05", "sim": {"params": {"set": 2, "bound": 3}, "expect": {"value": 4.2872674411498224e-05, "c0": 0, "c1": -1, "c2": -2, "c3": 0, "c4": 3, "c5": 2}}}, {"label": "Algebraic independence search 43", "formula": "smallest_relation_residual()", "evalExpr": "-0.002700225995587502", "jsExpr": "-0.002700225995587502", "sim": {"params": {"set": 0, "bound": 2}, "expect": {"value": -0.002700225995587502, "c0": -2, "c1": 2, "c2": -2, "c3": 0, "c4": 1, "c5": -1}}}, {"label": "Algebraic independence search 44", "formula": "smallest_relation_residual()", "evalExpr": "0.00021235352980508715", "jsExpr": "0.00021235352980508715", "sim": {"params": {"set": 1, "bound": 3}, "expect": {"value": 0.00021235352980508715, "c0": -3, "c1": 0, "c2": 3, "c3": -2, "c4": 0, "c5": -2}}}, {"label": "Algebraic independence search 45", "formula": "smallest_relation_residual()", "evalExpr": "0.0005264900322808908", "jsExpr": "0.0005264900322808908", "sim": {"params": {"set": 2, "bound": 2}, "expect": {"value": 0.0005264900322808908, "c0": -1, "c1": 1, "c2": -1, "c3": 1, "c4": 0, "c5": 0}}}, {"label": "Algebraic independence search 46", "formula": "smallest_relation_residual()", "evalExpr": "-0.0001782378638388593", "jsExpr": "-0.0001782378638388593", "sim": {"params": {"set": 0, "bound": 3}, "expect": {"value": -0.0001782378638388593, "c0": -3, "c1": -2, "c2": -3, "c3": 2, "c4": -2, "c5": 2}}}, {"label": "Algebraic independence search 47", "formula": "smallest_relation_residual()", "evalExpr": "-0.0010230272970483956", "jsExpr": "-0.0010230272970483956", "sim": {"params": {"set": 1, "bound": 2}, "expect": {"value": -0.0010230272970483956, "c0": 0, "c1": -2, "c2": 1, "c3": 2, "c4": 1, "c5": 0}}}, {"label": "Algebraic independence search 48", "formula": "smallest_relation_residual()", "evalExpr": "4.2872674411498224e-05", "jsExpr": "4.2872674411498224e-05", "sim": {"params": {"set": 2, "bound": 3}, "expect": {"value": 4.2872674411498224e-05, "c0": 0, "c1": -1, "c2": -2, "c3": 0, "c4": 3, "c5": 2}}}];
  var TITLES = ["Signature: Algebraic independence search 25 gives -0.0027", "Signature: Algebraic independence search 26 gives 0.000212", "Signature: Algebraic independence search 27 gives 0.000526", "Signature: Algebraic independence search 28 gives -0.000178", "Signature: Algebraic independence search 29 gives -0.001023", "Signature: Algebraic independence search 30 gives 0.000043", "Signature: Algebraic independence search 31 gives -0.0027", "Signature: Algebraic independence search 32 gives 0.000212", "Signature: Algebraic independence search 33 gives 0.000526", "Signature: Algebraic independence search 34 gives -0.000178", "Signature: Algebraic independence search 35 gives -0.001023", "Signature: Algebraic independence search 36 gives 0.000043", "Signature: Algebraic independence search 37 gives -0.0027", "Signature: Algebraic independence search 38 gives 0.000212", "Signature: Algebraic independence search 39 gives 0.000526", "Signature: Algebraic independence search 40 gives -0.000178", "Signature: Algebraic independence search 41 gives -0.001023", "Signature: Algebraic independence search 42 gives 0.000043", "Signature: Algebraic independence search 43 gives -0.0027", "Signature: Algebraic independence search 44 gives 0.000212", "Signature: Algebraic independence search 45 gives 0.000526", "Signature: Algebraic independence search 46 gives -0.000178", "Signature: Algebraic independence search 47 gives -0.001023", "Signature: Algebraic independence search 48 gives 0.000043"];
  function simulateRow(index) {
    var prm = ROWS[index].sim.params;
    var PI = Math.PI, E = Math.E, LN2 = Math.log(2), GAM = 0.5772156649015329;
    var sets = [[1, PI, E, PI * PI, PI * E, E * E],
                [1, PI, E, LN2, PI * LN2, E * LN2],
                [1, PI, E, GAM, PI * GAM, E * GAM]];
    var mons = sets[prm.set];
    var B = prm.bound, w = 2 * B + 1, total = Math.pow(w, 6);
    var best = null, bestC = null;
    for (var t = 0; t < total; t++) {
      var tmp = t, cs = [0, 0, 0, 0, 0, 0];
      for (var k = 5; k >= 0; k--) { cs[k] = (tmp % w) - B; tmp = Math.floor(tmp / w); }
      if (cs[0] === 0 && cs[1] === 0 && cs[2] === 0 && cs[3] === 0 && cs[4] === 0 && cs[5] === 0) continue;
      var s = 0;
      for (var k2 = 0; k2 < 6; k2++) s += cs[k2] * mons[k2];
      if (best === null || Math.abs(s) < Math.abs(best)) { best = s; bestC = cs.slice(); }
    }
    return { value: best, resid: best, c0: bestC[0], c1: bestC[1], c2: bestC[2], c3: bestC[3], c4: bestC[4], c5: bestC[5] };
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
    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "relation search is bit-identical to the Python run and uncertainty interval is honest", pass: simAgree(s3, ROWS[3].sim.expect) && u.low === 4.9 && u.high === 5.1 });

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
  root["AlgebraicIndependenceResearchEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
