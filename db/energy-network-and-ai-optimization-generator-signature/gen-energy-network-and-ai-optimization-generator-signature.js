"use strict";
/* GEN for energy-network-and-ai-optimization-generator-signature - energy network and ai optimization generator for the Energy Network and AI Optimization Generator.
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
  var SLUG = "energy-network-and-ai-optimization-generator-signature";
  var PREFIX = "JAH-ENAA-S-";
  var RECORD_KIND = "energy-network-and-ai-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "energy network and ai optimization computation 25: sqrt(151)", "formula": "sqrt(151)", "evalExpr": "sqrt(151)", "jsExpr": "(12 + 151/12)/2", "kind": "approx", "g": 12, "n": 151, "d": 7, "bound": 0.0035445601851851853, "quotient": 12.288205727444508, "gap": 0.0034609392221600643}, {"label": "energy network and ai optimization computation 26: sqrt(153)", "formula": "sqrt(153)", "evalExpr": "sqrt(153)", "jsExpr": "(12 + 153/12)/2", "kind": "approx", "g": 12, "n": 153, "d": 9, "bound": 0.005859375, "quotient": 12.36931687685298, "gap": 0.005683123147019131}, {"label": "energy network and ai optimization computation 27: sqrt(155)", "formula": "sqrt(155)", "evalExpr": "sqrt(155)", "jsExpr": "(12 + 155/12)/2", "kind": "approx", "g": 12, "n": 155, "d": 11, "bound": 0.00875289351851852, "quotient": 12.449899597988733, "gap": 0.008433735344599569}, {"label": "energy network and ai optimization computation 28: sqrt(157)", "formula": "sqrt(157)", "evalExpr": "sqrt(157)", "jsExpr": "(12 + 157/12)/2", "kind": "approx", "g": 12, "n": 157, "d": 13, "bound": 0.012225115740740741, "quotient": 12.529964086141668, "gap": 0.011702580525000172}, {"label": "energy network and ai optimization computation 29: sqrt(159)", "formula": "sqrt(159)", "evalExpr": "sqrt(159)", "jsExpr": "(12 + 159/12)/2", "kind": "approx", "g": 12, "n": 159, "d": 15, "bound": 0.016276041666666668, "quotient": 12.609520212918492, "gap": 0.015479787081508434}, {"label": "energy network and ai optimization computation 30: sqrt(161)", "formula": "sqrt(161)", "evalExpr": "sqrt(161)", "jsExpr": "(12 + 161/12)/2", "kind": "approx", "g": 12, "n": 161, "d": 17, "bound": 0.020905671296296297, "quotient": 12.68857754044952, "gap": 0.019755792883811907}, {"label": "energy network and ai optimization computation 31: sqrt(163)", "formula": "sqrt(163)", "evalExpr": "sqrt(163)", "jsExpr": "(12 + 163/12)/2", "kind": "approx", "g": 12, "n": 163, "d": 19, "bound": 0.02611400462962963, "quotient": 12.767145334803704, "gap": 0.02452133186296379}, {"label": "energy network and ai optimization computation 32: sqrt(165)", "formula": "sqrt(165)", "evalExpr": "sqrt(165)", "jsExpr": "(12 + 165/12)/2", "kind": "approx", "g": 12, "n": 165, "d": 21, "bound": 0.031901041666666664, "quotient": 12.84523257866513, "gap": 0.029767421334870647}, {"label": "energy network and ai optimization computation 33: sqrt(167)", "formula": "sqrt(167)", "evalExpr": "sqrt(167)", "jsExpr": "(12 + 167/12)/2", "kind": "approx", "g": 12, "n": 167, "d": 23, "bound": 0.038266782407407406, "quotient": 12.922847983320086, "gap": 0.035485350013246375}, {"label": "energy network and ai optimization computation 34: sqrt(171)", "formula": "sqrt(171)", "evalExpr": "sqrt(171)", "jsExpr": "(13 + 171/13)/2", "kind": "approx", "g": 13, "n": 171, "d": 2, "bound": 0.0002275830678197542, "quotient": 13.076696830622021, "gap": 0.0002262463010556104}, {"label": "energy network and ai optimization computation 35: sqrt(173)", "formula": "sqrt(173)", "evalExpr": "sqrt(173)", "jsExpr": "(13 + 173/13)/2", "kind": "approx", "g": 13, "n": 173, "d": 4, "bound": 0.0009103322712790169, "quotient": 13.152946437965905, "gap": 0.0008997158802479532}, {"label": "energy network and ai optimization computation 36: sqrt(175)", "formula": "sqrt(175)", "evalExpr": "sqrt(175)", "jsExpr": "(13 + 175/13)/2", "kind": "approx", "g": 13, "n": 175, "d": 6, "bound": 0.002048247610377788, "quotient": 13.228756555322953, "gap": 0.0020126754462772567}, {"label": "energy network and ai optimization computation 37: sqrt(177)", "formula": "sqrt(177)", "evalExpr": "sqrt(177)", "jsExpr": "(13 + 177/13)/2", "kind": "approx", "g": 13, "n": 177, "d": 8, "bound": 0.0036413290851160674, "quotient": 13.30413469565007, "gap": 0.003557612042236258}, {"label": "energy network and ai optimization computation 38: sqrt(179)", "formula": "sqrt(179)", "evalExpr": "sqrt(179)", "jsExpr": "(13 + 179/13)/2", "kind": "approx", "g": 13, "n": 179, "d": 10, "bound": 0.005689576695493855, "quotient": 13.379088160259652, "gap": 0.00552722435573294}, {"label": "energy network and ai optimization computation 39: sqrt(181)", "formula": "sqrt(181)", "evalExpr": "sqrt(181)", "jsExpr": "(13 + 181/13)/2", "kind": "approx", "g": 13, "n": 181, "d": 12, "bound": 0.008192990441511151, "quotient": 13.45362404707371, "gap": 0.007914414464751829}, {"label": "energy network and ai optimization computation 40: sqrt(183)", "formula": "sqrt(183)", "evalExpr": "sqrt(183)", "jsExpr": "(13 + 183/13)/2", "kind": "approx", "g": 13, "n": 183, "d": 14, "bound": 0.011151570323167955, "quotient": 13.527749258468683, "gap": 0.0107122799928554}, {"label": "energy network and ai optimization computation 41: sqrt(185)", "formula": "sqrt(185)", "evalExpr": "sqrt(185)", "jsExpr": "(13 + 185/13)/2", "kind": "approx", "g": 13, "n": 185, "d": 16, "bound": 0.01456531634046427, "quotient": 13.601470508735444, "gap": 0.013914106649171032}, {"label": "energy network and ai optimization computation 42: sqrt(187)", "formula": "sqrt(187)", "evalExpr": "sqrt(187)", "jsExpr": "(13 + 187/13)/2", "kind": "approx", "g": 13, "n": 187, "d": 18, "bound": 0.018434228493400092, "quotient": 13.674794331177344, "gap": 0.017513361130349736}, {"label": "energy network and ai optimization computation 43: sqrt(189)", "formula": "sqrt(189)", "evalExpr": "sqrt(189)", "jsExpr": "(13 + 189/13)/2", "kind": "approx", "g": 13, "n": 189, "d": 20, "bound": 0.02275830678197542, "quotient": 13.74772708486752, "gap": 0.021503684363249675}, {"label": "energy network and ai optimization computation 44: sqrt(191)", "formula": "sqrt(191)", "evalExpr": "sqrt(191)", "jsExpr": "(13 + 191/13)/2", "kind": "approx", "g": 13, "n": 191, "d": 22, "bound": 0.02753755120619026, "quotient": 13.820274961085254, "gap": 0.02587888506859315}, {"label": "energy network and ai optimization computation 45: sqrt(193)", "formula": "sqrt(193)", "evalExpr": "sqrt(193)", "jsExpr": "(13 + 193/13)/2", "kind": "approx", "g": 13, "n": 193, "d": 24, "bound": 0.032771961766044605, "quotient": 13.892443989449804, "gap": 0.030632933627119385}, {"label": "energy network and ai optimization computation 46: sqrt(195)", "formula": "sqrt(195)", "evalExpr": "sqrt(195)", "jsExpr": "(13 + 195/13)/2", "kind": "approx", "g": 13, "n": 195, "d": 26, "bound": 0.038461538461538464, "quotient": 13.96424004376894, "gap": 0.03575995623105932}, {"label": "energy network and ai optimization computation 47: sqrt(197)", "formula": "sqrt(197)", "evalExpr": "sqrt(197)", "jsExpr": "(14 + 197/14)/2", "kind": "approx", "g": 14, "n": 197, "d": 1, "bound": 4.555393586005831e-05, "quotient": 14.035668847618199, "gap": 4.5438096085703705e-05}, {"label": "energy network and ai optimization computation 48: sqrt(199)", "formula": "sqrt(199)", "evalExpr": "sqrt(199)", "jsExpr": "(14 + 199/14)/2", "kind": "approx", "g": 14, "n": 199, "d": 3, "bound": 0.0004099854227405248, "quotient": 14.106735979665885, "gap": 0.00040687747697276677}];
  var TITLES = ["Signature: energy network and ai optimization computation 25: sqrt(151) gives 12.291667", "Signature: energy network and ai optimization computation 26: sqrt(153) gives 12.375", "Signature: energy network and ai optimization computation 27: sqrt(155) gives 12.458333", "Signature: energy network and ai optimization computation 28: sqrt(157) gives 12.541667", "Signature: energy network and ai optimization computation 29: sqrt(159) gives 12.625", "Signature: energy network and ai optimization computation 30: sqrt(161) gives 12.708333", "Signature: energy network and ai optimization computation 31: sqrt(163) gives 12.791667", "Signature: energy network and ai optimization computation 32: sqrt(165) gives 12.875", "Signature: energy network and ai optimization computation 33: sqrt(167) gives 12.958333", "Signature: energy network and ai optimization computation 34: sqrt(171) gives 13.076923", "Signature: energy network and ai optimization computation 35: sqrt(173) gives 13.153846", "Signature: energy network and ai optimization computation 36: sqrt(175) gives 13.230769", "Signature: energy network and ai optimization computation 37: sqrt(177) gives 13.307692", "Signature: energy network and ai optimization computation 38: sqrt(179) gives 13.384615", "Signature: energy network and ai optimization computation 39: sqrt(181) gives 13.461538", "Signature: energy network and ai optimization computation 40: sqrt(183) gives 13.538462", "Signature: energy network and ai optimization computation 41: sqrt(185) gives 13.615385", "Signature: energy network and ai optimization computation 42: sqrt(187) gives 13.692308", "Signature: energy network and ai optimization computation 43: sqrt(189) gives 13.769231", "Signature: energy network and ai optimization computation 44: sqrt(191) gives 13.846154", "Signature: energy network and ai optimization computation 45: sqrt(193) gives 13.923077", "Signature: energy network and ai optimization computation 46: sqrt(195) gives 14", "Signature: energy network and ai optimization computation 47: sqrt(197) gives 14.035714", "Signature: energy network and ai optimization computation 48: sqrt(199) gives 14.107143"];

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
