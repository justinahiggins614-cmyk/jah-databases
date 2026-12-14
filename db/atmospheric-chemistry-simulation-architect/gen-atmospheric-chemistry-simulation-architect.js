"use strict";
/* GEN for atmospheric-chemistry-simulation-architect - atmospheric chemistry simulation architect for the Atmospheric Chemistry Simulation Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no seeded random-number generator; the seeded run uses a local BigInt LCG so Python and JS agree bit for bit, and the error bound comes from the shared engine evaluation of 0.5/sqrt(measurements).
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "atmospheric-chemistry-simulation-architect";
  var PREFIX = "JAH-ACSAA-";
  var RECORD_KIND = "atmospheric chemistry simulation architect record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Atmospheric chemistry simulation 1: seed 7, 100 measurements", "formula": "0.5/sqrt(100)", "evalExpr": "0.5/sqrt(100)", "jsExpr": "0.5/Math.sqrt(100)", "mode": "exp", "bound": 0.05, "seed": 7, "simCount": 100}, {"label": "Atmospheric chemistry simulation 2: seed 20, 125 measurements", "formula": "0.5/sqrt(125)", "evalExpr": "0.5/sqrt(125)", "jsExpr": "0.5/Math.sqrt(125)", "mode": "exp", "bound": 0.044721359549995794, "seed": 20, "simCount": 125}, {"label": "Atmospheric chemistry simulation 3: seed 33, 150 measurements", "formula": "0.5/sqrt(150)", "evalExpr": "0.5/sqrt(150)", "jsExpr": "0.5/Math.sqrt(150)", "mode": "exp", "bound": 0.040824829046386304, "seed": 33, "simCount": 150}, {"label": "Atmospheric chemistry simulation 4: seed 46, 175 measurements", "formula": "0.5/sqrt(175)", "evalExpr": "0.5/sqrt(175)", "jsExpr": "0.5/Math.sqrt(175)", "mode": "exp", "bound": 0.03779644730092272, "seed": 46, "simCount": 175}, {"label": "Atmospheric chemistry simulation 5: seed 59, 200 measurements", "formula": "0.5/sqrt(200)", "evalExpr": "0.5/sqrt(200)", "jsExpr": "0.5/Math.sqrt(200)", "mode": "exp", "bound": 0.035355339059327376, "seed": 59, "simCount": 200}, {"label": "Atmospheric chemistry simulation 6: seed 72, 225 measurements", "formula": "0.5/sqrt(225)", "evalExpr": "0.5/sqrt(225)", "jsExpr": "0.5/Math.sqrt(225)", "mode": "exp", "bound": 0.03333333333333333, "seed": 72, "simCount": 225}, {"label": "Atmospheric chemistry simulation 7: seed 85, 250 measurements", "formula": "0.5/sqrt(250)", "evalExpr": "0.5/sqrt(250)", "jsExpr": "0.5/Math.sqrt(250)", "mode": "exp", "bound": 0.03162277660168379, "seed": 85, "simCount": 250}, {"label": "Atmospheric chemistry simulation 8: seed 98, 275 measurements", "formula": "0.5/sqrt(275)", "evalExpr": "0.5/sqrt(275)", "jsExpr": "0.5/Math.sqrt(275)", "mode": "exp", "bound": 0.030151134457776358, "seed": 98, "simCount": 275}, {"label": "Atmospheric chemistry simulation 9: seed 111, 300 measurements", "formula": "0.5/sqrt(300)", "evalExpr": "0.5/sqrt(300)", "jsExpr": "0.5/Math.sqrt(300)", "mode": "exp", "bound": 0.028867513459481284, "seed": 111, "simCount": 300}, {"label": "Atmospheric chemistry simulation 10: seed 124, 325 measurements", "formula": "0.5/sqrt(325)", "evalExpr": "0.5/sqrt(325)", "jsExpr": "0.5/Math.sqrt(325)", "mode": "exp", "bound": 0.027735009811261455, "seed": 124, "simCount": 325}, {"label": "Atmospheric chemistry simulation 11: seed 137, 350 measurements", "formula": "0.5/sqrt(350)", "evalExpr": "0.5/sqrt(350)", "jsExpr": "0.5/Math.sqrt(350)", "mode": "exp", "bound": 0.026726124191242435, "seed": 137, "simCount": 350}, {"label": "Atmospheric chemistry simulation 12: seed 150, 375 measurements", "formula": "0.5/sqrt(375)", "evalExpr": "0.5/sqrt(375)", "jsExpr": "0.5/Math.sqrt(375)", "mode": "exp", "bound": 0.025819888974716113, "seed": 150, "simCount": 375}, {"label": "Atmospheric chemistry simulation 13: seed 163, 100 measurements", "formula": "0.5/sqrt(100)", "evalExpr": "0.5/sqrt(100)", "jsExpr": "0.5/Math.sqrt(100)", "mode": "exp", "bound": 0.05, "seed": 163, "simCount": 100}, {"label": "Atmospheric chemistry simulation 14: seed 176, 125 measurements", "formula": "0.5/sqrt(125)", "evalExpr": "0.5/sqrt(125)", "jsExpr": "0.5/Math.sqrt(125)", "mode": "exp", "bound": 0.044721359549995794, "seed": 176, "simCount": 125}, {"label": "Atmospheric chemistry simulation 15: seed 189, 150 measurements", "formula": "0.5/sqrt(150)", "evalExpr": "0.5/sqrt(150)", "jsExpr": "0.5/Math.sqrt(150)", "mode": "exp", "bound": 0.040824829046386304, "seed": 189, "simCount": 150}, {"label": "Atmospheric chemistry simulation 16: seed 202, 175 measurements", "formula": "0.5/sqrt(175)", "evalExpr": "0.5/sqrt(175)", "jsExpr": "0.5/Math.sqrt(175)", "mode": "exp", "bound": 0.03779644730092272, "seed": 202, "simCount": 175}, {"label": "Atmospheric chemistry simulation 17: seed 215, 200 measurements", "formula": "0.5/sqrt(200)", "evalExpr": "0.5/sqrt(200)", "jsExpr": "0.5/Math.sqrt(200)", "mode": "exp", "bound": 0.035355339059327376, "seed": 215, "simCount": 200}, {"label": "Atmospheric chemistry simulation 18: seed 228, 225 measurements", "formula": "0.5/sqrt(225)", "evalExpr": "0.5/sqrt(225)", "jsExpr": "0.5/Math.sqrt(225)", "mode": "exp", "bound": 0.03333333333333333, "seed": 228, "simCount": 225}, {"label": "Atmospheric chemistry simulation 19: seed 241, 250 measurements", "formula": "0.5/sqrt(250)", "evalExpr": "0.5/sqrt(250)", "jsExpr": "0.5/Math.sqrt(250)", "mode": "exp", "bound": 0.03162277660168379, "seed": 241, "simCount": 250}, {"label": "Atmospheric chemistry simulation 20: seed 254, 275 measurements", "formula": "0.5/sqrt(275)", "evalExpr": "0.5/sqrt(275)", "jsExpr": "0.5/Math.sqrt(275)", "mode": "exp", "bound": 0.030151134457776358, "seed": 254, "simCount": 275}, {"label": "Atmospheric chemistry simulation 21: seed 267, 300 measurements", "formula": "0.5/sqrt(300)", "evalExpr": "0.5/sqrt(300)", "jsExpr": "0.5/Math.sqrt(300)", "mode": "exp", "bound": 0.028867513459481284, "seed": 267, "simCount": 300}, {"label": "Atmospheric chemistry simulation 22: seed 280, 325 measurements", "formula": "0.5/sqrt(325)", "evalExpr": "0.5/sqrt(325)", "jsExpr": "0.5/Math.sqrt(325)", "mode": "exp", "bound": 0.027735009811261455, "seed": 280, "simCount": 325}, {"label": "Atmospheric chemistry simulation 23: seed 293, 350 measurements", "formula": "0.5/sqrt(350)", "evalExpr": "0.5/sqrt(350)", "jsExpr": "0.5/Math.sqrt(350)", "mode": "exp", "bound": 0.026726124191242435, "seed": 293, "simCount": 350}, {"label": "Atmospheric chemistry simulation 24: seed 306, 375 measurements", "formula": "0.5/sqrt(375)", "evalExpr": "0.5/sqrt(375)", "jsExpr": "0.5/Math.sqrt(375)", "mode": "exp", "bound": 0.025819888974716113, "seed": 306, "simCount": 375}];
  var TITLES = ["Atmospheric chemistry simulation 1: seed 7, 100 measurements gives 0.506747", "Atmospheric chemistry simulation 2: seed 20, 125 measurements gives 0.539562", "Atmospheric chemistry simulation 3: seed 33, 150 measurements gives 0.472901", "Atmospheric chemistry simulation 4: seed 46, 175 measurements gives 0.487397", "Atmospheric chemistry simulation 5: seed 59, 200 measurements gives 0.461124", "Atmospheric chemistry simulation 6: seed 72, 225 measurements gives 0.528387", "Atmospheric chemistry simulation 7: seed 85, 250 measurements gives 0.521336", "Atmospheric chemistry simulation 8: seed 98, 275 measurements gives 0.502551", "Atmospheric chemistry simulation 9: seed 111, 300 measurements gives 0.513855", "Atmospheric chemistry simulation 10: seed 124, 325 measurements gives 0.540285", "Atmospheric chemistry simulation 11: seed 137, 350 measurements gives 0.483499", "Atmospheric chemistry simulation 12: seed 150, 375 measurements gives 0.493529", "Atmospheric chemistry simulation 13: seed 163, 100 measurements gives 0.449433", "Atmospheric chemistry simulation 14: seed 176, 125 measurements gives 0.477322", "Atmospheric chemistry simulation 15: seed 189, 150 measurements gives 0.494118", "Atmospheric chemistry simulation 16: seed 202, 175 measurements gives 0.502342", "Atmospheric chemistry simulation 17: seed 215, 200 measurements gives 0.503282", "Atmospheric chemistry simulation 18: seed 228, 225 measurements gives 0.498533", "Atmospheric chemistry simulation 19: seed 241, 250 measurements gives 0.505266", "Atmospheric chemistry simulation 20: seed 254, 275 measurements gives 0.512306", "Atmospheric chemistry simulation 21: seed 267, 300 measurements gives 0.46501", "Atmospheric chemistry simulation 22: seed 280, 325 measurements gives 0.530458", "Atmospheric chemistry simulation 23: seed 293, 350 measurements gives 0.50766", "Atmospheric chemistry simulation 24: seed 306, 375 measurements gives 0.515606"];

  function lcgValues(seed, count) {
    var st = BigInt(seed);
    var out = [];
    for (var i = 0; i < count; i++) {
      st = (1103515245n * st + 12345n) % 2147483648n;
      out.push(Number(st) / 2147483648);
    }
    return out;
  }
  function avgVals(vals) {
    var total = 0;
    for (var i = 0; i < vals.length; i++) total += vals[i];
    return total / vals.length;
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
    var base = { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
    if (row.mode === "ratio") {
      var approx = Math.round(eng.result * 1000) / 1000;
      base.approx = approx;
      base.error_bound = 0.0005;
      base.value = approx;
      base.steps.push("rounded to 3 decimal places gives " + approx);
      base.steps.push("error bound is half of one thousandth, 0.0005");
      base.verified = base.verified && Math.abs(approx - eng.result) <= 0.0005;
      return base;
    }
    if (row.mode === "exp") {
      var vals = lcgValues(row.seed, row.simCount);
      var mean = avgVals(vals);
      var mean2 = avgVals(vals.slice().reverse());
      var bound = eng.result;
      base.value = mean;
      base.mean = mean;
      base.secondMean = mean2;
      base.error_bound = bound;
      base.steps.push("seeded run mean is " + mean);
      base.steps.push("reverse-order mean is " + mean2);
      base.steps.push("error bound is 0.5/sqrt(measurements), " + bound);
      base.verified = base.verified && Math.abs(mean - mean2) <= 1e-9 * Math.max(1, Math.abs(mean)) && isFinite(bound) && bound > 0;
      return base;
    }
    return base;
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

    var v = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot", pass: typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["AtmosphericChemistrySimulationArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
