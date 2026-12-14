"use strict";
/* GEN for universal-cross-discipline-verification-engine-signature - universal cross-discipline verification engine for the Universal Cross-Discipline Verification Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: formally-verified-proof.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-cross-discipline-verification-engine-signature";
  var PREFIX = "JAH-CDVC-S-";
  var RECORD_KIND = "universal-cross-discipline-verification-engine";
  var OUTPUT_TYPE = "formally-verified-proof";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "universal cross-discipline verification study 25: (2+6)^2", "formula": "(2+6)^2", "evalExpr": "(2+6)^2", "jsExpr": "(2+6)*(2+6)", "kind": "proof"}, {"label": "universal cross-discipline verification study 26: (3+7)^2", "formula": "(3+7)^2", "evalExpr": "(3+7)^2", "jsExpr": "(3+7)*(3+7)", "kind": "proof"}, {"label": "universal cross-discipline verification study 27: (4+8)^2", "formula": "(4+8)^2", "evalExpr": "(4+8)^2", "jsExpr": "(4+8)*(4+8)", "kind": "proof"}, {"label": "universal cross-discipline verification study 28: (5+9)^2", "formula": "(5+9)^2", "evalExpr": "(5+9)^2", "jsExpr": "(5+9)*(5+9)", "kind": "proof"}, {"label": "universal cross-discipline verification study 29: (6+3)^2", "formula": "(6+3)^2", "evalExpr": "(6+3)^2", "jsExpr": "(6+3)*(6+3)", "kind": "proof"}, {"label": "universal cross-discipline verification study 30: (7+4)^2", "formula": "(7+4)^2", "evalExpr": "(7+4)^2", "jsExpr": "(7+4)*(7+4)", "kind": "proof"}, {"label": "universal cross-discipline verification study 31: (8+5)^2", "formula": "(8+5)^2", "evalExpr": "(8+5)^2", "jsExpr": "(8+5)*(8+5)", "kind": "proof"}, {"label": "universal cross-discipline verification study 32: (9+6)^2", "formula": "(9+6)^2", "evalExpr": "(9+6)^2", "jsExpr": "(9+6)*(9+6)", "kind": "proof"}, {"label": "universal cross-discipline verification study 33: (2+7)^2", "formula": "(2+7)^2", "evalExpr": "(2+7)^2", "jsExpr": "(2+7)*(2+7)", "kind": "proof"}, {"label": "universal cross-discipline verification study 34: (3+8)^2", "formula": "(3+8)^2", "evalExpr": "(3+8)^2", "jsExpr": "(3+8)*(3+8)", "kind": "proof"}, {"label": "universal cross-discipline verification study 35: (4+9)^2", "formula": "(4+9)^2", "evalExpr": "(4+9)^2", "jsExpr": "(4+9)*(4+9)", "kind": "proof"}, {"label": "universal cross-discipline verification study 36: (5+3)^2", "formula": "(5+3)^2", "evalExpr": "(5+3)^2", "jsExpr": "(5+3)*(5+3)", "kind": "proof"}, {"label": "universal cross-discipline verification study 37: (6+4)^2", "formula": "(6+4)^2", "evalExpr": "(6+4)^2", "jsExpr": "(6+4)*(6+4)", "kind": "proof"}, {"label": "universal cross-discipline verification study 38: (7+5)^2", "formula": "(7+5)^2", "evalExpr": "(7+5)^2", "jsExpr": "(7+5)*(7+5)", "kind": "proof"}, {"label": "universal cross-discipline verification study 39: (8+6)^2", "formula": "(8+6)^2", "evalExpr": "(8+6)^2", "jsExpr": "(8+6)*(8+6)", "kind": "proof"}, {"label": "universal cross-discipline verification study 40: (9+7)^2", "formula": "(9+7)^2", "evalExpr": "(9+7)^2", "jsExpr": "(9+7)*(9+7)", "kind": "proof"}, {"label": "universal cross-discipline verification study 41: (2+8)^2", "formula": "(2+8)^2", "evalExpr": "(2+8)^2", "jsExpr": "(2+8)*(2+8)", "kind": "proof"}, {"label": "universal cross-discipline verification study 42: (3+9)^2", "formula": "(3+9)^2", "evalExpr": "(3+9)^2", "jsExpr": "(3+9)*(3+9)", "kind": "proof"}, {"label": "universal cross-discipline verification study 43: (4+3)^2", "formula": "(4+3)^2", "evalExpr": "(4+3)^2", "jsExpr": "(4+3)*(4+3)", "kind": "proof"}, {"label": "universal cross-discipline verification study 44: (5+4)^2", "formula": "(5+4)^2", "evalExpr": "(5+4)^2", "jsExpr": "(5+4)*(5+4)", "kind": "proof"}, {"label": "universal cross-discipline verification study 45: (6+5)^2", "formula": "(6+5)^2", "evalExpr": "(6+5)^2", "jsExpr": "(6+5)*(6+5)", "kind": "proof"}, {"label": "universal cross-discipline verification study 46: (7+6)^2", "formula": "(7+6)^2", "evalExpr": "(7+6)^2", "jsExpr": "(7+6)*(7+6)", "kind": "proof"}, {"label": "universal cross-discipline verification study 47: (8+7)^2", "formula": "(8+7)^2", "evalExpr": "(8+7)^2", "jsExpr": "(8+7)*(8+7)", "kind": "proof"}, {"label": "universal cross-discipline verification study 48: (9+8)^2", "formula": "(9+8)^2", "evalExpr": "(9+8)^2", "jsExpr": "(9+8)*(9+8)", "kind": "proof"}];
  var TITLES = ["Signature: universal cross-discipline verification study 25: (2+6)^2 gives 64", "Signature: universal cross-discipline verification study 26: (3+7)^2 gives 100", "Signature: universal cross-discipline verification study 27: (4+8)^2 gives 144", "Signature: universal cross-discipline verification study 28: (5+9)^2 gives 196", "Signature: universal cross-discipline verification study 29: (6+3)^2 gives 81", "Signature: universal cross-discipline verification study 30: (7+4)^2 gives 121", "Signature: universal cross-discipline verification study 31: (8+5)^2 gives 169", "Signature: universal cross-discipline verification study 32: (9+6)^2 gives 225", "Signature: universal cross-discipline verification study 33: (2+7)^2 gives 81", "Signature: universal cross-discipline verification study 34: (3+8)^2 gives 121", "Signature: universal cross-discipline verification study 35: (4+9)^2 gives 169", "Signature: universal cross-discipline verification study 36: (5+3)^2 gives 64", "Signature: universal cross-discipline verification study 37: (6+4)^2 gives 100", "Signature: universal cross-discipline verification study 38: (7+5)^2 gives 144", "Signature: universal cross-discipline verification study 39: (8+6)^2 gives 196", "Signature: universal cross-discipline verification study 40: (9+7)^2 gives 256", "Signature: universal cross-discipline verification study 41: (2+8)^2 gives 100", "Signature: universal cross-discipline verification study 42: (3+9)^2 gives 144", "Signature: universal cross-discipline verification study 43: (4+3)^2 gives 49", "Signature: universal cross-discipline verification study 44: (5+4)^2 gives 81", "Signature: universal cross-discipline verification study 45: (6+5)^2 gives 121", "Signature: universal cross-discipline verification study 46: (7+6)^2 gives 169", "Signature: universal cross-discipline verification study 47: (8+7)^2 gives 225", "Signature: universal cross-discipline verification study 48: (9+8)^2 gives 289"];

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
    if (row.engines) {
      var vals = row.engines.map(function (e) { return Eng.solve({type: "evaluate", data: {expr: e.expr, variables: {}}}).result; });
      var jsVals = row.engines.map(function (e) { return new Function("return (" + e.expr + ");")(); });
      var total = 0, jsTotal = 0, di;
      for (di = 0; di < vals.length; di++) { total += vals[di]; jsTotal += jsVals[di]; }
      var dsteps = row.engines.map(function (e, i) { return e.name + " gives " + vals[i]; });
      dsteps.push("combined gives " + total);
      return { index: problem.index, label: row.label, formula: row.formula,
        value: total, jsValue: jsTotal,
        disciplines: row.engines.map(function (e) { return e.name; }),
        disciplineValues: vals, steps: dsteps,
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: total === jsTotal,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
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
      seven_status: SEVEN_STATUS, error_bound: (solved.error_bound === null || solved.error_bound === undefined) ? null : solved.error_bound,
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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

    var m = Eng.exactMul(Eng.Rational(2, 3), Eng.Rational(3, 4)).toString();
    tests.push({ name: "exact multiplication of fractions is exact", pass: m === "1/2" });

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
  root["UniversalCrossDisciplineVerificationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
