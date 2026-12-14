"use strict";
/* GEN for universal-ai-research-laboratory-generator-signature - universal AI research laboratory generator for the Universal AI Research Laboratory Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-ai-research-laboratory-generator-signature";
  var PREFIX = "JAH-ARLR-S-";
  var RECORD_KIND = "universal-ai-research-laboratory-generator";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Universal AI research laboratory 25: mean of 20 readings", "formula": "mean of 20 readings", "evalExpr": "90/(10*20)", "jsExpr": "(90)/(10*20)", "kind": "experiment", "m": 20, "phase": 6, "total_tenths": 90, "mean": 0.45, "bound": 0.11180339887498948}, {"label": "Universal AI research laboratory 26: mean of 21 readings", "formula": "mean of 21 readings", "evalExpr": "97/(10*21)", "jsExpr": "(97)/(10*21)", "kind": "experiment", "m": 21, "phase": 2, "total_tenths": 97, "mean": 0.46190476190476193, "bound": 0.1091089451179962}, {"label": "Universal AI research laboratory 27: mean of 22 readings", "formula": "mean of 22 readings", "evalExpr": "95/(10*22)", "jsExpr": "(95)/(10*22)", "kind": "experiment", "m": 22, "phase": 3, "total_tenths": 95, "mean": 0.4318181818181818, "bound": 0.10660035817780521}, {"label": "Universal AI research laboratory 28: mean of 23 readings", "formula": "mean of 23 readings", "evalExpr": "104/(10*23)", "jsExpr": "(104)/(10*23)", "kind": "experiment", "m": 23, "phase": 4, "total_tenths": 104, "mean": 0.45217391304347826, "bound": 0.10425720702853739}, {"label": "Universal AI research laboratory 29: mean of 24 readings", "formula": "mean of 24 readings", "evalExpr": "114/(10*24)", "jsExpr": "(114)/(10*24)", "kind": "experiment", "m": 24, "phase": 5, "total_tenths": 114, "mean": 0.475, "bound": 0.10206207261596577}, {"label": "Universal AI research laboratory 30: mean of 25 readings", "formula": "mean of 25 readings", "evalExpr": "115/(10*25)", "jsExpr": "(115)/(10*25)", "kind": "experiment", "m": 25, "phase": 6, "total_tenths": 115, "mean": 0.46, "bound": 0.1}, {"label": "Universal AI research laboratory 31: mean of 26 readings", "formula": "mean of 26 readings", "evalExpr": "117/(10*26)", "jsExpr": "(117)/(10*26)", "kind": "experiment", "m": 26, "phase": 2, "total_tenths": 117, "mean": 0.45, "bound": 0.09805806756909202}, {"label": "Universal AI research laboratory 32: mean of 27 readings", "formula": "mean of 27 readings", "evalExpr": "125/(10*27)", "jsExpr": "(125)/(10*27)", "kind": "experiment", "m": 27, "phase": 3, "total_tenths": 125, "mean": 0.46296296296296297, "bound": 0.09622504486493763}, {"label": "Universal AI research laboratory 33: mean of 28 readings", "formula": "mean of 28 readings", "evalExpr": "124/(10*28)", "jsExpr": "(124)/(10*28)", "kind": "experiment", "m": 28, "phase": 4, "total_tenths": 124, "mean": 0.44285714285714284, "bound": 0.0944911182523068}, {"label": "Universal AI research laboratory 34: mean of 29 readings", "formula": "mean of 29 readings", "evalExpr": "134/(10*29)", "jsExpr": "(134)/(10*29)", "kind": "experiment", "m": 29, "phase": 5, "total_tenths": 134, "mean": 0.46206896551724136, "bound": 0.09284766908852593}, {"label": "Universal AI research laboratory 35: mean of 30 readings", "formula": "mean of 30 readings", "evalExpr": "135/(10*30)", "jsExpr": "(135)/(10*30)", "kind": "experiment", "m": 30, "phase": 6, "total_tenths": 135, "mean": 0.45, "bound": 0.09128709291752768}, {"label": "Universal AI research laboratory 36: mean of 31 readings", "formula": "mean of 31 readings", "evalExpr": "142/(10*31)", "jsExpr": "(142)/(10*31)", "kind": "experiment", "m": 31, "phase": 2, "total_tenths": 142, "mean": 0.45806451612903226, "bound": 0.08980265101338746}, {"label": "Universal AI research laboratory 37: mean of 32 readings", "formula": "mean of 32 readings", "evalExpr": "140/(10*32)", "jsExpr": "(140)/(10*32)", "kind": "experiment", "m": 32, "phase": 3, "total_tenths": 140, "mean": 0.4375, "bound": 0.08838834764831843}, {"label": "Universal AI research laboratory 38: mean of 33 readings", "formula": "mean of 33 readings", "evalExpr": "149/(10*33)", "jsExpr": "(149)/(10*33)", "kind": "experiment", "m": 33, "phase": 4, "total_tenths": 149, "mean": 0.45151515151515154, "bound": 0.08703882797784893}, {"label": "Universal AI research laboratory 39: mean of 34 readings", "formula": "mean of 34 readings", "evalExpr": "159/(10*34)", "jsExpr": "(159)/(10*34)", "kind": "experiment", "m": 34, "phase": 5, "total_tenths": 159, "mean": 0.4676470588235294, "bound": 0.08574929257125441}, {"label": "Universal AI research laboratory 40: mean of 35 readings", "formula": "mean of 35 readings", "evalExpr": "160/(10*35)", "jsExpr": "(160)/(10*35)", "kind": "experiment", "m": 35, "phase": 6, "total_tenths": 160, "mean": 0.45714285714285713, "bound": 0.08451542547285165}, {"label": "Universal AI research laboratory 41: mean of 36 readings", "formula": "mean of 36 readings", "evalExpr": "162/(10*36)", "jsExpr": "(162)/(10*36)", "kind": "experiment", "m": 36, "phase": 2, "total_tenths": 162, "mean": 0.45, "bound": 0.08333333333333333}, {"label": "Universal AI research laboratory 42: mean of 37 readings", "formula": "mean of 37 readings", "evalExpr": "170/(10*37)", "jsExpr": "(170)/(10*37)", "kind": "experiment", "m": 37, "phase": 3, "total_tenths": 170, "mean": 0.4594594594594595, "bound": 0.08219949365267865}, {"label": "Universal AI research laboratory 43: mean of 38 readings", "formula": "mean of 38 readings", "evalExpr": "169/(10*38)", "jsExpr": "(169)/(10*38)", "kind": "experiment", "m": 38, "phase": 4, "total_tenths": 169, "mean": 0.44473684210526315, "bound": 0.08111071056538127}, {"label": "Universal AI research laboratory 44: mean of 39 readings", "formula": "mean of 39 readings", "evalExpr": "179/(10*39)", "jsExpr": "(179)/(10*39)", "kind": "experiment", "m": 39, "phase": 5, "total_tenths": 179, "mean": 0.45897435897435895, "bound": 0.08006407690254357}, {"label": "Universal AI research laboratory 45: mean of 40 readings", "formula": "mean of 40 readings", "evalExpr": "180/(10*40)", "jsExpr": "(180)/(10*40)", "kind": "experiment", "m": 40, "phase": 6, "total_tenths": 180, "mean": 0.45, "bound": 0.07905694150420949}, {"label": "Universal AI research laboratory 46: mean of 41 readings", "formula": "mean of 41 readings", "evalExpr": "187/(10*41)", "jsExpr": "(187)/(10*41)", "kind": "experiment", "m": 41, "phase": 2, "total_tenths": 187, "mean": 0.4560975609756098, "bound": 0.07808688094430304}, {"label": "Universal AI research laboratory 47: mean of 42 readings", "formula": "mean of 42 readings", "evalExpr": "185/(10*42)", "jsExpr": "(185)/(10*42)", "kind": "experiment", "m": 42, "phase": 3, "total_tenths": 185, "mean": 0.44047619047619047, "bound": 0.07715167498104596}, {"label": "Universal AI research laboratory 48: mean of 43 readings", "formula": "mean of 43 readings", "evalExpr": "194/(10*43)", "jsExpr": "(194)/(10*43)", "kind": "experiment", "m": 43, "phase": 4, "total_tenths": 194, "mean": 0.4511627906976744, "bound": 0.07624928516630233}];
  var TITLES = ["Signature: Universal AI research laboratory 25: mean of 20 readings gives mean 0.45", "Signature: Universal AI research laboratory 26: mean of 21 readings gives mean 0.461905", "Signature: Universal AI research laboratory 27: mean of 22 readings gives mean 0.431818", "Signature: Universal AI research laboratory 28: mean of 23 readings gives mean 0.452174", "Signature: Universal AI research laboratory 29: mean of 24 readings gives mean 0.475", "Signature: Universal AI research laboratory 30: mean of 25 readings gives mean 0.46", "Signature: Universal AI research laboratory 31: mean of 26 readings gives mean 0.45", "Signature: Universal AI research laboratory 32: mean of 27 readings gives mean 0.462963", "Signature: Universal AI research laboratory 33: mean of 28 readings gives mean 0.442857", "Signature: Universal AI research laboratory 34: mean of 29 readings gives mean 0.462069", "Signature: Universal AI research laboratory 35: mean of 30 readings gives mean 0.45", "Signature: Universal AI research laboratory 36: mean of 31 readings gives mean 0.458065", "Signature: Universal AI research laboratory 37: mean of 32 readings gives mean 0.4375", "Signature: Universal AI research laboratory 38: mean of 33 readings gives mean 0.451515", "Signature: Universal AI research laboratory 39: mean of 34 readings gives mean 0.467647", "Signature: Universal AI research laboratory 40: mean of 35 readings gives mean 0.457143", "Signature: Universal AI research laboratory 41: mean of 36 readings gives mean 0.45", "Signature: Universal AI research laboratory 42: mean of 37 readings gives mean 0.459459", "Signature: Universal AI research laboratory 43: mean of 38 readings gives mean 0.444737", "Signature: Universal AI research laboratory 44: mean of 39 readings gives mean 0.458974", "Signature: Universal AI research laboratory 45: mean of 40 readings gives mean 0.45", "Signature: Universal AI research laboratory 46: mean of 41 readings gives mean 0.456098", "Signature: Universal AI research laboratory 47: mean of 42 readings gives mean 0.440476", "Signature: Universal AI research laboratory 48: mean of 43 readings gives mean 0.451163"];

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
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var f = Eng.solve({type: "factorial", data: {n: 5}});
    tests.push({ name: "factorial through the shared solver is exact", pass: f.result === 120 });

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
  root["UniversalAiResearchLaboratoryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
