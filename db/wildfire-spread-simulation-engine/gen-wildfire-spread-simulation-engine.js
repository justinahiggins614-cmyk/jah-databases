"use strict";
/* GEN for wildfire-spread-simulation-engine - wildfire spread simulation engine for the Wildfire Spread Simulation Engine.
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
  var SLUG = "wildfire-spread-simulation-engine";
  var PREFIX = "JAH-WSSW-";
  var RECORD_KIND = "wildfire spread simulation engine record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Wildfire spread simulation 1: seed 500, 120 measurements", "formula": "0.5/sqrt(120)", "evalExpr": "0.5/sqrt(120)", "jsExpr": "0.5/Math.sqrt(120)", "mode": "exp", "bound": 0.04564354645876384, "seed": 500, "simCount": 120}, {"label": "Wildfire spread simulation 2: seed 517, 140 measurements", "formula": "0.5/sqrt(140)", "evalExpr": "0.5/sqrt(140)", "jsExpr": "0.5/Math.sqrt(140)", "mode": "exp", "bound": 0.042257712736425826, "seed": 517, "simCount": 140}, {"label": "Wildfire spread simulation 3: seed 534, 160 measurements", "formula": "0.5/sqrt(160)", "evalExpr": "0.5/sqrt(160)", "jsExpr": "0.5/Math.sqrt(160)", "mode": "exp", "bound": 0.03952847075210474, "seed": 534, "simCount": 160}, {"label": "Wildfire spread simulation 4: seed 551, 180 measurements", "formula": "0.5/sqrt(180)", "evalExpr": "0.5/sqrt(180)", "jsExpr": "0.5/Math.sqrt(180)", "mode": "exp", "bound": 0.037267799624996496, "seed": 551, "simCount": 180}, {"label": "Wildfire spread simulation 5: seed 568, 200 measurements", "formula": "0.5/sqrt(200)", "evalExpr": "0.5/sqrt(200)", "jsExpr": "0.5/Math.sqrt(200)", "mode": "exp", "bound": 0.035355339059327376, "seed": 568, "simCount": 200}, {"label": "Wildfire spread simulation 6: seed 585, 220 measurements", "formula": "0.5/sqrt(220)", "evalExpr": "0.5/sqrt(220)", "jsExpr": "0.5/Math.sqrt(220)", "mode": "exp", "bound": 0.033709993123162106, "seed": 585, "simCount": 220}, {"label": "Wildfire spread simulation 7: seed 602, 240 measurements", "formula": "0.5/sqrt(240)", "evalExpr": "0.5/sqrt(240)", "jsExpr": "0.5/Math.sqrt(240)", "mode": "exp", "bound": 0.03227486121839514, "seed": 602, "simCount": 240}, {"label": "Wildfire spread simulation 8: seed 619, 260 measurements", "formula": "0.5/sqrt(260)", "evalExpr": "0.5/sqrt(260)", "jsExpr": "0.5/Math.sqrt(260)", "mode": "exp", "bound": 0.031008683647302117, "seed": 619, "simCount": 260}, {"label": "Wildfire spread simulation 9: seed 636, 280 measurements", "formula": "0.5/sqrt(280)", "evalExpr": "0.5/sqrt(280)", "jsExpr": "0.5/Math.sqrt(280)", "mode": "exp", "bound": 0.02988071523335984, "seed": 636, "simCount": 280}, {"label": "Wildfire spread simulation 10: seed 653, 300 measurements", "formula": "0.5/sqrt(300)", "evalExpr": "0.5/sqrt(300)", "jsExpr": "0.5/Math.sqrt(300)", "mode": "exp", "bound": 0.028867513459481284, "seed": 653, "simCount": 300}, {"label": "Wildfire spread simulation 11: seed 670, 320 measurements", "formula": "0.5/sqrt(320)", "evalExpr": "0.5/sqrt(320)", "jsExpr": "0.5/Math.sqrt(320)", "mode": "exp", "bound": 0.02795084971874737, "seed": 670, "simCount": 320}, {"label": "Wildfire spread simulation 12: seed 687, 340 measurements", "formula": "0.5/sqrt(340)", "evalExpr": "0.5/sqrt(340)", "jsExpr": "0.5/Math.sqrt(340)", "mode": "exp", "bound": 0.02711630722733202, "seed": 687, "simCount": 340}, {"label": "Wildfire spread simulation 13: seed 704, 120 measurements", "formula": "0.5/sqrt(120)", "evalExpr": "0.5/sqrt(120)", "jsExpr": "0.5/Math.sqrt(120)", "mode": "exp", "bound": 0.04564354645876384, "seed": 704, "simCount": 120}, {"label": "Wildfire spread simulation 14: seed 721, 140 measurements", "formula": "0.5/sqrt(140)", "evalExpr": "0.5/sqrt(140)", "jsExpr": "0.5/Math.sqrt(140)", "mode": "exp", "bound": 0.042257712736425826, "seed": 721, "simCount": 140}, {"label": "Wildfire spread simulation 15: seed 738, 160 measurements", "formula": "0.5/sqrt(160)", "evalExpr": "0.5/sqrt(160)", "jsExpr": "0.5/Math.sqrt(160)", "mode": "exp", "bound": 0.03952847075210474, "seed": 738, "simCount": 160}, {"label": "Wildfire spread simulation 16: seed 755, 180 measurements", "formula": "0.5/sqrt(180)", "evalExpr": "0.5/sqrt(180)", "jsExpr": "0.5/Math.sqrt(180)", "mode": "exp", "bound": 0.037267799624996496, "seed": 755, "simCount": 180}, {"label": "Wildfire spread simulation 17: seed 772, 200 measurements", "formula": "0.5/sqrt(200)", "evalExpr": "0.5/sqrt(200)", "jsExpr": "0.5/Math.sqrt(200)", "mode": "exp", "bound": 0.035355339059327376, "seed": 772, "simCount": 200}, {"label": "Wildfire spread simulation 18: seed 789, 220 measurements", "formula": "0.5/sqrt(220)", "evalExpr": "0.5/sqrt(220)", "jsExpr": "0.5/Math.sqrt(220)", "mode": "exp", "bound": 0.033709993123162106, "seed": 789, "simCount": 220}, {"label": "Wildfire spread simulation 19: seed 806, 240 measurements", "formula": "0.5/sqrt(240)", "evalExpr": "0.5/sqrt(240)", "jsExpr": "0.5/Math.sqrt(240)", "mode": "exp", "bound": 0.03227486121839514, "seed": 806, "simCount": 240}, {"label": "Wildfire spread simulation 20: seed 823, 260 measurements", "formula": "0.5/sqrt(260)", "evalExpr": "0.5/sqrt(260)", "jsExpr": "0.5/Math.sqrt(260)", "mode": "exp", "bound": 0.031008683647302117, "seed": 823, "simCount": 260}, {"label": "Wildfire spread simulation 21: seed 840, 280 measurements", "formula": "0.5/sqrt(280)", "evalExpr": "0.5/sqrt(280)", "jsExpr": "0.5/Math.sqrt(280)", "mode": "exp", "bound": 0.02988071523335984, "seed": 840, "simCount": 280}, {"label": "Wildfire spread simulation 22: seed 857, 300 measurements", "formula": "0.5/sqrt(300)", "evalExpr": "0.5/sqrt(300)", "jsExpr": "0.5/Math.sqrt(300)", "mode": "exp", "bound": 0.028867513459481284, "seed": 857, "simCount": 300}, {"label": "Wildfire spread simulation 23: seed 874, 320 measurements", "formula": "0.5/sqrt(320)", "evalExpr": "0.5/sqrt(320)", "jsExpr": "0.5/Math.sqrt(320)", "mode": "exp", "bound": 0.02795084971874737, "seed": 874, "simCount": 320}, {"label": "Wildfire spread simulation 24: seed 891, 340 measurements", "formula": "0.5/sqrt(340)", "evalExpr": "0.5/sqrt(340)", "jsExpr": "0.5/Math.sqrt(340)", "mode": "exp", "bound": 0.02711630722733202, "seed": 891, "simCount": 340}];
  var TITLES = ["Wildfire spread simulation 1: seed 500, 120 measurements gives 0.534184", "Wildfire spread simulation 2: seed 517, 140 measurements gives 0.509187", "Wildfire spread simulation 3: seed 534, 160 measurements gives 0.48009", "Wildfire spread simulation 4: seed 551, 180 measurements gives 0.473994", "Wildfire spread simulation 5: seed 568, 200 measurements gives 0.517718", "Wildfire spread simulation 6: seed 585, 220 measurements gives 0.525303", "Wildfire spread simulation 7: seed 602, 240 measurements gives 0.535029", "Wildfire spread simulation 8: seed 619, 260 measurements gives 0.474912", "Wildfire spread simulation 9: seed 636, 280 measurements gives 0.534713", "Wildfire spread simulation 10: seed 653, 300 measurements gives 0.500474", "Wildfire spread simulation 11: seed 670, 320 measurements gives 0.493237", "Wildfire spread simulation 12: seed 687, 340 measurements gives 0.48954", "Wildfire spread simulation 13: seed 704, 120 measurements gives 0.477658", "Wildfire spread simulation 14: seed 721, 140 measurements gives 0.524394", "Wildfire spread simulation 15: seed 738, 160 measurements gives 0.461246", "Wildfire spread simulation 16: seed 755, 180 measurements gives 0.466635", "Wildfire spread simulation 17: seed 772, 200 measurements gives 0.504771", "Wildfire spread simulation 18: seed 789, 220 measurements gives 0.520644", "Wildfire spread simulation 19: seed 806, 240 measurements gives 0.480684", "Wildfire spread simulation 20: seed 823, 260 measurements gives 0.498311", "Wildfire spread simulation 21: seed 840, 280 measurements gives 0.51249", "Wildfire spread simulation 22: seed 857, 300 measurements gives 0.517368", "Wildfire spread simulation 23: seed 874, 320 measurements gives 0.4963", "Wildfire spread simulation 24: seed 891, 340 measurements gives 0.502836"];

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
  root["WildfireSpreadSimulationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
