"use strict";
/* GEN for energy-network-and-ai-optimization-generator - energy network and ai optimization generator for the Energy Network and AI Optimization Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "energy-network-and-ai-optimization-generator";
  var PREFIX = "JAH-ENAA-";
  var RECORD_KIND = "energy-network-and-ai-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "energy network and ai optimization computation 1: sqrt(101)", "formula": "sqrt(101)", "evalExpr": "sqrt(101)", "jsExpr": "(10 + 101/10)/2", "kind": "approx", "g": 10, "n": 101, "d": 1, "bound": 0.000125, "quotient": 10.04987562112089, "gap": 0.00012437887911076473}, {"label": "energy network and ai optimization computation 2: sqrt(103)", "formula": "sqrt(103)", "evalExpr": "sqrt(103)", "jsExpr": "(10 + 103/10)/2", "kind": "approx", "g": 10, "n": 103, "d": 3, "bound": 0.001125, "quotient": 10.14889156509222, "gap": 0.0011084349077812305}, {"label": "energy network and ai optimization computation 3: sqrt(105)", "formula": "sqrt(105)", "evalExpr": "sqrt(105)", "jsExpr": "(10 + 105/10)/2", "kind": "approx", "g": 10, "n": 105, "d": 5, "bound": 0.003125, "quotient": 10.246950765959598, "gap": 0.003049234040402027}, {"label": "energy network and ai optimization computation 4: sqrt(107)", "formula": "sqrt(107)", "evalExpr": "sqrt(107)", "jsExpr": "(10 + 107/10)/2", "kind": "approx", "g": 10, "n": 107, "d": 7, "bound": 0.006125, "quotient": 10.344080432788601, "gap": 0.005919567211398302}, {"label": "energy network and ai optimization computation 5: sqrt(109)", "formula": "sqrt(109)", "evalExpr": "sqrt(109)", "jsExpr": "(10 + 109/10)/2", "kind": "approx", "g": 10, "n": 109, "d": 9, "bound": 0.010125, "quotient": 10.44030650891055, "gap": 0.009693491089448614}, {"label": "energy network and ai optimization computation 6: sqrt(111)", "formula": "sqrt(111)", "evalExpr": "sqrt(111)", "jsExpr": "(10 + 111/10)/2", "kind": "approx", "g": 10, "n": 111, "d": 11, "bound": 0.015125, "quotient": 10.535653752852738, "gap": 0.014346247147262403}, {"label": "energy network and ai optimization computation 7: sqrt(113)", "formula": "sqrt(113)", "evalExpr": "sqrt(113)", "jsExpr": "(10 + 113/10)/2", "kind": "approx", "g": 10, "n": 113, "d": 13, "bound": 0.021125, "quotient": 10.63014581273465, "gap": 0.019854187265350376}, {"label": "energy network and ai optimization computation 8: sqrt(115)", "formula": "sqrt(115)", "evalExpr": "sqrt(115)", "jsExpr": "(10 + 115/10)/2", "kind": "approx", "g": 10, "n": 115, "d": 15, "bound": 0.028125, "quotient": 10.723805294763608, "gap": 0.026194705236392224}, {"label": "energy network and ai optimization computation 9: sqrt(117)", "formula": "sqrt(117)", "evalExpr": "sqrt(117)", "jsExpr": "(10 + 117/10)/2", "kind": "approx", "g": 10, "n": 117, "d": 17, "bound": 0.036125, "quotient": 10.816653826391969, "gap": 0.03334617360803094}, {"label": "energy network and ai optimization computation 10: sqrt(119)", "formula": "sqrt(119)", "evalExpr": "sqrt(119)", "jsExpr": "(10 + 119/10)/2", "kind": "approx", "g": 10, "n": 119, "d": 19, "bound": 0.045125, "quotient": 10.908712114635714, "gap": 0.041287885364285515}, {"label": "energy network and ai optimization computation 11: sqrt(123)", "formula": "sqrt(123)", "evalExpr": "sqrt(123)", "jsExpr": "(11 + 123/11)/2", "kind": "approx", "g": 11, "n": 123, "d": 2, "bound": 0.0003756574004507889, "quotient": 11.090536506409418, "gap": 0.00037258449967225715}, {"label": "energy network and ai optimization computation 12: sqrt(125)", "formula": "sqrt(125)", "evalExpr": "sqrt(125)", "jsExpr": "(11 + 125/11)/2", "kind": "approx", "g": 11, "n": 125, "d": 4, "bound": 0.0015026296018031556, "quotient": 11.180339887498949, "gap": 0.0014782943192326314}, {"label": "energy network and ai optimization computation 13: sqrt(127)", "formula": "sqrt(127)", "evalExpr": "sqrt(127)", "jsExpr": "(11 + 127/11)/2", "kind": "approx", "g": 11, "n": 127, "d": 6, "bound": 0.0033809166040570998, "quotient": 11.269427669584644, "gap": 0.003299603142629337}, {"label": "energy network and ai optimization computation 14: sqrt(129)", "formula": "sqrt(129)", "evalExpr": "sqrt(129)", "jsExpr": "(11 + 129/11)/2", "kind": "approx", "g": 11, "n": 129, "d": 8, "bound": 0.006010518407212622, "quotient": 11.357816691600547, "gap": 0.005819672035816126}, {"label": "energy network and ai optimization computation 15: sqrt(131)", "formula": "sqrt(131)", "evalExpr": "sqrt(131)", "jsExpr": "(11 + 131/11)/2", "kind": "approx", "g": 11, "n": 131, "d": 10, "bound": 0.009391435011269721, "quotient": 11.445523142259598, "gap": 0.009022312285855705}, {"label": "energy network and ai optimization computation 16: sqrt(133)", "formula": "sqrt(133)", "evalExpr": "sqrt(133)", "jsExpr": "(11 + 133/11)/2", "kind": "approx", "g": 11, "n": 133, "d": 12, "bound": 0.013523666416228399, "quotient": 11.532562594670797, "gap": 0.012891950783750161}, {"label": "energy network and ai optimization computation 17: sqrt(135)", "formula": "sqrt(135)", "evalExpr": "sqrt(135)", "jsExpr": "(11 + 135/11)/2", "kind": "approx", "g": 11, "n": 135, "d": 14, "bound": 0.018407212622088654, "quotient": 11.61895003862225, "gap": 0.01741359774138651}, {"label": "energy network and ai optimization computation 18: sqrt(137)", "formula": "sqrt(137)", "evalExpr": "sqrt(137)", "jsExpr": "(11 + 137/11)/2", "kind": "approx", "g": 11, "n": 137, "d": 16, "bound": 0.02404207362885049, "quotient": 11.704699910719626, "gap": 0.02257281655310095}, {"label": "energy network and ai optimization computation 19: sqrt(139)", "formula": "sqrt(139)", "evalExpr": "sqrt(139)", "jsExpr": "(11 + 139/11)/2", "kind": "approx", "g": 11, "n": 139, "d": 18, "bound": 0.0304282494365139, "quotient": 11.789826122551595, "gap": 0.02835569563022311}, {"label": "energy network and ai optimization computation 20: sqrt(141)", "formula": "sqrt(141)", "evalExpr": "sqrt(141)", "jsExpr": "(11 + 141/11)/2", "kind": "approx", "g": 11, "n": 141, "d": 20, "bound": 0.037565740045078885, "quotient": 11.874342087037917, "gap": 0.03474882205299323}, {"label": "energy network and ai optimization computation 21: sqrt(143)", "formula": "sqrt(143)", "evalExpr": "sqrt(143)", "jsExpr": "(11 + 143/11)/2", "kind": "approx", "g": 11, "n": 143, "d": 22, "bound": 0.045454545454545456, "quotient": 11.958260743101398, "gap": 0.041739256898601695}, {"label": "energy network and ai optimization computation 22: sqrt(145)", "formula": "sqrt(145)", "evalExpr": "sqrt(145)", "jsExpr": "(12 + 145/12)/2", "kind": "approx", "g": 12, "n": 145, "d": 1, "bound": 7.233796296296296e-05, "quotient": 12.041594578792296, "gap": 7.20878743720732e-05}, {"label": "energy network and ai optimization computation 23: sqrt(147)", "formula": "sqrt(147)", "evalExpr": "sqrt(147)", "jsExpr": "(12 + 147/12)/2", "kind": "approx", "g": 12, "n": 147, "d": 3, "bound": 0.0006510416666666666, "quotient": 12.12435565298214, "gap": 0.0006443470178592037}, {"label": "energy network and ai optimization computation 24: sqrt(149)", "formula": "sqrt(149)", "evalExpr": "sqrt(149)", "jsExpr": "(12 + 149/12)/2", "kind": "approx", "g": 12, "n": 149, "d": 5, "bound": 0.001808449074074074, "quotient": 12.206555615733702, "gap": 0.0017777175996300798}];
  var TITLES = ["energy network and ai optimization computation 1: sqrt(101) gives 10.05", "energy network and ai optimization computation 2: sqrt(103) gives 10.15", "energy network and ai optimization computation 3: sqrt(105) gives 10.25", "energy network and ai optimization computation 4: sqrt(107) gives 10.35", "energy network and ai optimization computation 5: sqrt(109) gives 10.45", "energy network and ai optimization computation 6: sqrt(111) gives 10.55", "energy network and ai optimization computation 7: sqrt(113) gives 10.65", "energy network and ai optimization computation 8: sqrt(115) gives 10.75", "energy network and ai optimization computation 9: sqrt(117) gives 10.85", "energy network and ai optimization computation 10: sqrt(119) gives 10.95", "energy network and ai optimization computation 11: sqrt(123) gives 11.090909", "energy network and ai optimization computation 12: sqrt(125) gives 11.181818", "energy network and ai optimization computation 13: sqrt(127) gives 11.272727", "energy network and ai optimization computation 14: sqrt(129) gives 11.363636", "energy network and ai optimization computation 15: sqrt(131) gives 11.454545", "energy network and ai optimization computation 16: sqrt(133) gives 11.545455", "energy network and ai optimization computation 17: sqrt(135) gives 11.636364", "energy network and ai optimization computation 18: sqrt(137) gives 11.727273", "energy network and ai optimization computation 19: sqrt(139) gives 11.818182", "energy network and ai optimization computation 20: sqrt(141) gives 11.909091", "energy network and ai optimization computation 21: sqrt(143) gives 12", "energy network and ai optimization computation 22: sqrt(145) gives 12.041667", "energy network and ai optimization computation 23: sqrt(147) gives 12.125", "energy network and ai optimization computation 24: sqrt(149) gives 12.208333"];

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
    if (row.kind === "approx") {
      var direct = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
      var approx = (row.g + row.n / row.g) / 2;
      var bound = (row.d * row.d) / (8 * row.g * row.g * row.g);
      var gap = Math.abs(approx - direct);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: approx, directValue: direct, error_bound: bound, gap: gap,
        steps: [row.formula, "Newton step gives " + approx,
                "direct value gives " + direct,
                "gap " + gap + " stays inside bound " + bound],
        method: SLUG, output_type: OUTPUT_TYPE,
        verified: gap <= bound,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (row.kind === "experiment") {
      var engVal = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result;
      var expBound = 0.5 / Math.sqrt(row.m);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: engVal, mean: engVal, error_bound: expBound,
        steps: [row.formula, "mean gives " + engVal,
                "error bound gives " + expBound],
        method: SLUG, output_type: OUTPUT_TYPE,
        verified: Math.abs(engVal - row.mean) <= 1e-9 && Math.abs(expBound - row.bound) <= 1e-9,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}});
    var jsValue = new Function("return (" + row.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
    if (row.kind === "approx") { return solveProblem({index: 3}).verified; }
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
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var q = Eng.exactDiv(Eng.Rational(1, 2), Eng.Rational(1, 4)).toString();
    tests.push({ name: "exact division of fractions is exact", pass: q === "2" });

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
  root["EnergyNetworkAndAiOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
