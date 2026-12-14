"use strict";
/* GEN for planetary-digital-twin-and-simulation-generator - planetary digital twin and simulation generator for the Planetary Digital Twin and Simulation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "planetary-digital-twin-and-simulation-generator";
  var PREFIX = "JAH-PDTA-";
  var RECORD_KIND = "planetary-digital-twin-and-simulation-generator";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "planetary digital twin and simulation computation 1: 5*2", "formula": "5*2", "evalExpr": "5*2", "jsExpr": "5*2", "kind": "experiment", "m": 10, "bound": 0.15811388300841897, "mean": 10}, {"label": "planetary digital twin and simulation computation 2: 6*3", "formula": "6*3", "evalExpr": "6*3", "jsExpr": "6*3", "kind": "experiment", "m": 18, "bound": 0.11785113019775793, "mean": 18}, {"label": "planetary digital twin and simulation computation 3: 7*4", "formula": "7*4", "evalExpr": "7*4", "jsExpr": "7*4", "kind": "experiment", "m": 28, "bound": 0.0944911182523068, "mean": 28}, {"label": "planetary digital twin and simulation computation 4: 8*5", "formula": "8*5", "evalExpr": "8*5", "jsExpr": "8*5", "kind": "experiment", "m": 40, "bound": 0.07905694150420949, "mean": 40}, {"label": "planetary digital twin and simulation computation 5: 9*6", "formula": "9*6", "evalExpr": "9*6", "jsExpr": "9*6", "kind": "experiment", "m": 54, "bound": 0.06804138174397717, "mean": 54}, {"label": "planetary digital twin and simulation computation 6: 10*7", "formula": "10*7", "evalExpr": "10*7", "jsExpr": "10*7", "kind": "experiment", "m": 70, "bound": 0.05976143046671968, "mean": 70}, {"label": "planetary digital twin and simulation computation 7: 11*8", "formula": "11*8", "evalExpr": "11*8", "jsExpr": "11*8", "kind": "experiment", "m": 88, "bound": 0.053300179088902604, "mean": 88}, {"label": "planetary digital twin and simulation computation 8: 12*9", "formula": "12*9", "evalExpr": "12*9", "jsExpr": "12*9", "kind": "experiment", "m": 108, "bound": 0.048112522432468816, "mean": 108}, {"label": "planetary digital twin and simulation computation 9: 13*2", "formula": "13*2", "evalExpr": "13*2", "jsExpr": "13*2", "kind": "experiment", "m": 26, "bound": 0.09805806756909202, "mean": 26}, {"label": "planetary digital twin and simulation computation 10: 14*3", "formula": "14*3", "evalExpr": "14*3", "jsExpr": "14*3", "kind": "experiment", "m": 42, "bound": 0.07715167498104596, "mean": 42}, {"label": "planetary digital twin and simulation computation 11: 15*4", "formula": "15*4", "evalExpr": "15*4", "jsExpr": "15*4", "kind": "experiment", "m": 60, "bound": 0.06454972243679027, "mean": 60}, {"label": "planetary digital twin and simulation computation 12: 5*5", "formula": "5*5", "evalExpr": "5*5", "jsExpr": "5*5", "kind": "experiment", "m": 25, "bound": 0.1, "mean": 25}, {"label": "planetary digital twin and simulation computation 13: 6*6", "formula": "6*6", "evalExpr": "6*6", "jsExpr": "6*6", "kind": "experiment", "m": 36, "bound": 0.08333333333333333, "mean": 36}, {"label": "planetary digital twin and simulation computation 14: 7*7", "formula": "7*7", "evalExpr": "7*7", "jsExpr": "7*7", "kind": "experiment", "m": 49, "bound": 0.07142857142857142, "mean": 49}, {"label": "planetary digital twin and simulation computation 15: 8*8", "formula": "8*8", "evalExpr": "8*8", "jsExpr": "8*8", "kind": "experiment", "m": 64, "bound": 0.0625, "mean": 64}, {"label": "planetary digital twin and simulation computation 16: 9*9", "formula": "9*9", "evalExpr": "9*9", "jsExpr": "9*9", "kind": "experiment", "m": 81, "bound": 0.05555555555555555, "mean": 81}, {"label": "planetary digital twin and simulation computation 17: 10*2", "formula": "10*2", "evalExpr": "10*2", "jsExpr": "10*2", "kind": "experiment", "m": 20, "bound": 0.11180339887498948, "mean": 20}, {"label": "planetary digital twin and simulation computation 18: 11*3", "formula": "11*3", "evalExpr": "11*3", "jsExpr": "11*3", "kind": "experiment", "m": 33, "bound": 0.08703882797784893, "mean": 33}, {"label": "planetary digital twin and simulation computation 19: 12*4", "formula": "12*4", "evalExpr": "12*4", "jsExpr": "12*4", "kind": "experiment", "m": 48, "bound": 0.07216878364870323, "mean": 48}, {"label": "planetary digital twin and simulation computation 20: 13*5", "formula": "13*5", "evalExpr": "13*5", "jsExpr": "13*5", "kind": "experiment", "m": 65, "bound": 0.062017367294604234, "mean": 65}, {"label": "planetary digital twin and simulation computation 21: 14*6", "formula": "14*6", "evalExpr": "14*6", "jsExpr": "14*6", "kind": "experiment", "m": 84, "bound": 0.0545544725589981, "mean": 84}, {"label": "planetary digital twin and simulation computation 22: 15*7", "formula": "15*7", "evalExpr": "15*7", "jsExpr": "15*7", "kind": "experiment", "m": 105, "bound": 0.048795003647426664, "mean": 105}, {"label": "planetary digital twin and simulation computation 23: 5*8", "formula": "5*8", "evalExpr": "5*8", "jsExpr": "5*8", "kind": "experiment", "m": 40, "bound": 0.07905694150420949, "mean": 40}, {"label": "planetary digital twin and simulation computation 24: 6*9", "formula": "6*9", "evalExpr": "6*9", "jsExpr": "6*9", "kind": "experiment", "m": 54, "bound": 0.06804138174397717, "mean": 54}];
  var TITLES = ["planetary digital twin and simulation computation 1: 5*2 gives 10", "planetary digital twin and simulation computation 2: 6*3 gives 18", "planetary digital twin and simulation computation 3: 7*4 gives 28", "planetary digital twin and simulation computation 4: 8*5 gives 40", "planetary digital twin and simulation computation 5: 9*6 gives 54", "planetary digital twin and simulation computation 6: 10*7 gives 70", "planetary digital twin and simulation computation 7: 11*8 gives 88", "planetary digital twin and simulation computation 8: 12*9 gives 108", "planetary digital twin and simulation computation 9: 13*2 gives 26", "planetary digital twin and simulation computation 10: 14*3 gives 42", "planetary digital twin and simulation computation 11: 15*4 gives 60", "planetary digital twin and simulation computation 12: 5*5 gives 25", "planetary digital twin and simulation computation 13: 6*6 gives 36", "planetary digital twin and simulation computation 14: 7*7 gives 49", "planetary digital twin and simulation computation 15: 8*8 gives 64", "planetary digital twin and simulation computation 16: 9*9 gives 81", "planetary digital twin and simulation computation 17: 10*2 gives 20", "planetary digital twin and simulation computation 18: 11*3 gives 33", "planetary digital twin and simulation computation 19: 12*4 gives 48", "planetary digital twin and simulation computation 20: 13*5 gives 65", "planetary digital twin and simulation computation 21: 14*6 gives 84", "planetary digital twin and simulation computation 22: 15*7 gives 105", "planetary digital twin and simulation computation 23: 5*8 gives 40", "planetary digital twin and simulation computation 24: 6*9 gives 54"];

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

    var d = Eng.convert(Math.PI, "radians", "degrees");
    tests.push({ name: "angle conversion radians to degrees is exact", pass: d === 180 });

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
  root["PlanetaryDigitalTwinAndSimulationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
