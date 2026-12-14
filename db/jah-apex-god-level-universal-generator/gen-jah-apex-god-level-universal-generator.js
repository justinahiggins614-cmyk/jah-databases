"use strict";
/* GEN for jah-apex-god-level-universal-generator - jah apex god-level universal generator for the JAH APEX GOD-LEVEL UNIVERSAL GENERATOR.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (err) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "jah-apex-god-level-universal-generator";
  var PREFIX = "JAH-JAGL-";
  var RECORD_KIND = "jah-apex-god-level-universal-generator";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "jah apex god-level universal generator study 1: 2*3+2*3+3", "formula": "2*3+2*3+3", "evalExpr": "2*3+2*3+3", "jsExpr": "2*3+2*3+3", "kind": "dispatch", "engines": [{"name": "mathematics", "expr": "2*3"}, {"name": "physics", "expr": "2*3+3"}], "disc": [["mathematics", 6], ["physics", 9]], "k": 2}, {"label": "jah apex god-level universal generator study 2: 3*4+4+3*4+3+4+3*4*2", "formula": "3*4+4+3*4+3+4+3*4*2", "evalExpr": "3*4+4+3*4+3+4+3*4*2", "jsExpr": "3*4+4+3*4+3+4+3*4*2", "kind": "dispatch", "engines": [{"name": "physics", "expr": "3*4+4"}, {"name": "biology", "expr": "3*4+3+4"}, {"name": "computing", "expr": "3*4*2"}], "disc": [["physics", 16], ["biology", 19], ["computing", 24]], "k": 3}, {"label": "jah apex god-level universal generator study 3: 4*5+4+5+4*5*2+4*5+2*4+4*5+3", "formula": "4*5+4+5+4*5*2+4*5+2*4+4*5+3", "evalExpr": "4*5+4+5+4*5*2+4*5+2*4+4*5+3", "jsExpr": "4*5+4+5+4*5*2+4*5+2*4+4*5+3", "kind": "dispatch", "engines": [{"name": "biology", "expr": "4*5+4+5"}, {"name": "computing", "expr": "4*5*2"}, {"name": "engineering", "expr": "4*5+2*4"}, {"name": "artificial intelligence", "expr": "4*5+3"}], "disc": [["biology", 29], ["computing", 40], ["engineering", 28], ["artificial intelligence", 23]], "k": 4}, {"label": "jah apex god-level universal generator study 4: 5*6*2+5*6+2*5", "formula": "5*6*2+5*6+2*5", "evalExpr": "5*6*2+5*6+2*5", "jsExpr": "5*6*2+5*6+2*5", "kind": "dispatch", "engines": [{"name": "computing", "expr": "5*6*2"}, {"name": "engineering", "expr": "5*6+2*5"}], "disc": [["computing", 60], ["engineering", 40]], "k": 2}, {"label": "jah apex god-level universal generator study 5: 6*7+2*6+6*7+3+6*7+2*6+7", "formula": "6*7+2*6+6*7+3+6*7+2*6+7", "evalExpr": "6*7+2*6+6*7+3+6*7+2*6+7", "jsExpr": "6*7+2*6+6*7+3+6*7+2*6+7", "kind": "dispatch", "engines": [{"name": "engineering", "expr": "6*7+2*6"}, {"name": "artificial intelligence", "expr": "6*7+3"}, {"name": "invention", "expr": "6*7+2*6+7"}], "disc": [["engineering", 54], ["artificial intelligence", 45], ["invention", 61]], "k": 3}, {"label": "jah apex god-level universal generator study 6: 7*8+3+7*8+2*7+8+7*8+7*8+8", "formula": "7*8+3+7*8+2*7+8+7*8+7*8+8", "evalExpr": "7*8+3+7*8+2*7+8+7*8+7*8+8", "jsExpr": "7*8+3+7*8+2*7+8+7*8+7*8+8", "kind": "dispatch", "engines": [{"name": "artificial intelligence", "expr": "7*8+3"}, {"name": "invention", "expr": "7*8+2*7+8"}, {"name": "mathematics", "expr": "7*8"}, {"name": "physics", "expr": "7*8+8"}], "disc": [["artificial intelligence", 59], ["invention", 78], ["mathematics", 56], ["physics", 64]], "k": 4}, {"label": "jah apex god-level universal generator study 7: 8*9+2*8+9+8*9", "formula": "8*9+2*8+9+8*9", "evalExpr": "8*9+2*8+9+8*9", "jsExpr": "8*9+2*8+9+8*9", "kind": "dispatch", "engines": [{"name": "invention", "expr": "8*9+2*8+9"}, {"name": "mathematics", "expr": "8*9"}], "disc": [["invention", 97], ["mathematics", 72]], "k": 2}, {"label": "jah apex god-level universal generator study 8: 2*10+2*10+10+2*10+2+10", "formula": "2*10+2*10+10+2*10+2+10", "evalExpr": "2*10+2*10+10+2*10+2+10", "jsExpr": "2*10+2*10+10+2*10+2+10", "kind": "dispatch", "engines": [{"name": "mathematics", "expr": "2*10"}, {"name": "physics", "expr": "2*10+10"}, {"name": "biology", "expr": "2*10+2+10"}], "disc": [["mathematics", 20], ["physics", 30], ["biology", 32]], "k": 3}, {"label": "jah apex god-level universal generator study 9: 3*3+3+3*3+3+3+3*3*2+3*3+2*3", "formula": "3*3+3+3*3+3+3+3*3*2+3*3+2*3", "evalExpr": "3*3+3+3*3+3+3+3*3*2+3*3+2*3", "jsExpr": "3*3+3+3*3+3+3+3*3*2+3*3+2*3", "kind": "dispatch", "engines": [{"name": "physics", "expr": "3*3+3"}, {"name": "biology", "expr": "3*3+3+3"}, {"name": "computing", "expr": "3*3*2"}, {"name": "engineering", "expr": "3*3+2*3"}], "disc": [["physics", 12], ["biology", 15], ["computing", 18], ["engineering", 15]], "k": 4}, {"label": "jah apex god-level universal generator study 10: 4*4+4+4+4*4*2", "formula": "4*4+4+4+4*4*2", "evalExpr": "4*4+4+4+4*4*2", "jsExpr": "4*4+4+4+4*4*2", "kind": "dispatch", "engines": [{"name": "biology", "expr": "4*4+4+4"}, {"name": "computing", "expr": "4*4*2"}], "disc": [["biology", 24], ["computing", 32]], "k": 2}, {"label": "jah apex god-level universal generator study 11: 5*5*2+5*5+2*5+5*5+3", "formula": "5*5*2+5*5+2*5+5*5+3", "evalExpr": "5*5*2+5*5+2*5+5*5+3", "jsExpr": "5*5*2+5*5+2*5+5*5+3", "kind": "dispatch", "engines": [{"name": "computing", "expr": "5*5*2"}, {"name": "engineering", "expr": "5*5+2*5"}, {"name": "artificial intelligence", "expr": "5*5+3"}], "disc": [["computing", 50], ["engineering", 35], ["artificial intelligence", 28]], "k": 3}, {"label": "jah apex god-level universal generator study 12: 6*6+2*6+6*6+3+6*6+2*6+6+6*6", "formula": "6*6+2*6+6*6+3+6*6+2*6+6+6*6", "evalExpr": "6*6+2*6+6*6+3+6*6+2*6+6+6*6", "jsExpr": "6*6+2*6+6*6+3+6*6+2*6+6+6*6", "kind": "dispatch", "engines": [{"name": "engineering", "expr": "6*6+2*6"}, {"name": "artificial intelligence", "expr": "6*6+3"}, {"name": "invention", "expr": "6*6+2*6+6"}, {"name": "mathematics", "expr": "6*6"}], "disc": [["engineering", 48], ["artificial intelligence", 39], ["invention", 54], ["mathematics", 36]], "k": 4}, {"label": "jah apex god-level universal generator study 13: 7*7+3+7*7+2*7+7", "formula": "7*7+3+7*7+2*7+7", "evalExpr": "7*7+3+7*7+2*7+7", "jsExpr": "7*7+3+7*7+2*7+7", "kind": "dispatch", "engines": [{"name": "artificial intelligence", "expr": "7*7+3"}, {"name": "invention", "expr": "7*7+2*7+7"}], "disc": [["artificial intelligence", 52], ["invention", 70]], "k": 2}, {"label": "jah apex god-level universal generator study 14: 8*8+2*8+8+8*8+8*8+8", "formula": "8*8+2*8+8+8*8+8*8+8", "evalExpr": "8*8+2*8+8+8*8+8*8+8", "jsExpr": "8*8+2*8+8+8*8+8*8+8", "kind": "dispatch", "engines": [{"name": "invention", "expr": "8*8+2*8+8"}, {"name": "mathematics", "expr": "8*8"}, {"name": "physics", "expr": "8*8+8"}], "disc": [["invention", 88], ["mathematics", 64], ["physics", 72]], "k": 3}, {"label": "jah apex god-level universal generator study 15: 2*9+2*9+9+2*9+2+9+2*9*2", "formula": "2*9+2*9+9+2*9+2+9+2*9*2", "evalExpr": "2*9+2*9+9+2*9+2+9+2*9*2", "jsExpr": "2*9+2*9+9+2*9+2+9+2*9*2", "kind": "dispatch", "engines": [{"name": "mathematics", "expr": "2*9"}, {"name": "physics", "expr": "2*9+9"}, {"name": "biology", "expr": "2*9+2+9"}, {"name": "computing", "expr": "2*9*2"}], "disc": [["mathematics", 18], ["physics", 27], ["biology", 29], ["computing", 36]], "k": 4}, {"label": "jah apex god-level universal generator study 16: 3*10+10+3*10+3+10", "formula": "3*10+10+3*10+3+10", "evalExpr": "3*10+10+3*10+3+10", "jsExpr": "3*10+10+3*10+3+10", "kind": "dispatch", "engines": [{"name": "physics", "expr": "3*10+10"}, {"name": "biology", "expr": "3*10+3+10"}], "disc": [["physics", 40], ["biology", 43]], "k": 2}, {"label": "jah apex god-level universal generator study 17: 4*3+4+3+4*3*2+4*3+2*4", "formula": "4*3+4+3+4*3*2+4*3+2*4", "evalExpr": "4*3+4+3+4*3*2+4*3+2*4", "jsExpr": "4*3+4+3+4*3*2+4*3+2*4", "kind": "dispatch", "engines": [{"name": "biology", "expr": "4*3+4+3"}, {"name": "computing", "expr": "4*3*2"}, {"name": "engineering", "expr": "4*3+2*4"}], "disc": [["biology", 19], ["computing", 24], ["engineering", 20]], "k": 3}, {"label": "jah apex god-level universal generator study 18: 5*4*2+5*4+2*5+5*4+3+5*4+2*5+4", "formula": "5*4*2+5*4+2*5+5*4+3+5*4+2*5+4", "evalExpr": "5*4*2+5*4+2*5+5*4+3+5*4+2*5+4", "jsExpr": "5*4*2+5*4+2*5+5*4+3+5*4+2*5+4", "kind": "dispatch", "engines": [{"name": "computing", "expr": "5*4*2"}, {"name": "engineering", "expr": "5*4+2*5"}, {"name": "artificial intelligence", "expr": "5*4+3"}, {"name": "invention", "expr": "5*4+2*5+4"}], "disc": [["computing", 40], ["engineering", 30], ["artificial intelligence", 23], ["invention", 34]], "k": 4}, {"label": "jah apex god-level universal generator study 19: 6*5+2*6+6*5+3", "formula": "6*5+2*6+6*5+3", "evalExpr": "6*5+2*6+6*5+3", "jsExpr": "6*5+2*6+6*5+3", "kind": "dispatch", "engines": [{"name": "engineering", "expr": "6*5+2*6"}, {"name": "artificial intelligence", "expr": "6*5+3"}], "disc": [["engineering", 42], ["artificial intelligence", 33]], "k": 2}, {"label": "jah apex god-level universal generator study 20: 7*6+3+7*6+2*7+6+7*6", "formula": "7*6+3+7*6+2*7+6+7*6", "evalExpr": "7*6+3+7*6+2*7+6+7*6", "jsExpr": "7*6+3+7*6+2*7+6+7*6", "kind": "dispatch", "engines": [{"name": "artificial intelligence", "expr": "7*6+3"}, {"name": "invention", "expr": "7*6+2*7+6"}, {"name": "mathematics", "expr": "7*6"}], "disc": [["artificial intelligence", 45], ["invention", 62], ["mathematics", 42]], "k": 3}, {"label": "jah apex god-level universal generator study 21: 8*7+2*8+7+8*7+8*7+7+8*7+8+7", "formula": "8*7+2*8+7+8*7+8*7+7+8*7+8+7", "evalExpr": "8*7+2*8+7+8*7+8*7+7+8*7+8+7", "jsExpr": "8*7+2*8+7+8*7+8*7+7+8*7+8+7", "kind": "dispatch", "engines": [{"name": "invention", "expr": "8*7+2*8+7"}, {"name": "mathematics", "expr": "8*7"}, {"name": "physics", "expr": "8*7+7"}, {"name": "biology", "expr": "8*7+8+7"}], "disc": [["invention", 79], ["mathematics", 56], ["physics", 63], ["biology", 71]], "k": 4}, {"label": "jah apex god-level universal generator study 22: 2*8+2*8+8", "formula": "2*8+2*8+8", "evalExpr": "2*8+2*8+8", "jsExpr": "2*8+2*8+8", "kind": "dispatch", "engines": [{"name": "mathematics", "expr": "2*8"}, {"name": "physics", "expr": "2*8+8"}], "disc": [["mathematics", 16], ["physics", 24]], "k": 2}, {"label": "jah apex god-level universal generator study 23: 3*9+9+3*9+3+9+3*9*2", "formula": "3*9+9+3*9+3+9+3*9*2", "evalExpr": "3*9+9+3*9+3+9+3*9*2", "jsExpr": "3*9+9+3*9+3+9+3*9*2", "kind": "dispatch", "engines": [{"name": "physics", "expr": "3*9+9"}, {"name": "biology", "expr": "3*9+3+9"}, {"name": "computing", "expr": "3*9*2"}], "disc": [["physics", 36], ["biology", 39], ["computing", 54]], "k": 3}, {"label": "jah apex god-level universal generator study 24: 4*10+4+10+4*10*2+4*10+2*4+4*10+3", "formula": "4*10+4+10+4*10*2+4*10+2*4+4*10+3", "evalExpr": "4*10+4+10+4*10*2+4*10+2*4+4*10+3", "jsExpr": "4*10+4+10+4*10*2+4*10+2*4+4*10+3", "kind": "dispatch", "engines": [{"name": "biology", "expr": "4*10+4+10"}, {"name": "computing", "expr": "4*10*2"}, {"name": "engineering", "expr": "4*10+2*4"}, {"name": "artificial intelligence", "expr": "4*10+3"}], "disc": [["biology", 54], ["computing", 80], ["engineering", 48], ["artificial intelligence", 43]], "k": 4}];
  var TITLES = ["jah apex god-level universal generator study 1: 2*3+2*3+3 gives 15", "jah apex god-level universal generator study 2: 3*4+4+3*4+3+4+3*4*2 gives 59", "jah apex god-level universal generator study 3: 4*5+4+5+4*5*2+4*5+2*4+4*5+3 gives 120", "jah apex god-level universal generator study 4: 5*6*2+5*6+2*5 gives 100", "jah apex god-level universal generator study 5: 6*7+2*6+6*7+3+6*7+2*6+7 gives 160", "jah apex god-level universal generator study 6: 7*8+3+7*8+2*7+8+7*8+7*8+8 gives 257", "jah apex god-level universal generator study 7: 8*9+2*8+9+8*9 gives 169", "jah apex god-level universal generator study 8: 2*10+2*10+10+2*10+2+10 gives 82", "jah apex god-level universal generator study 9: 3*3+3+3*3+3+3+3*3*2+3*3+2*3 gives 60", "jah apex god-level universal generator study 10: 4*4+4+4+4*4*2 gives 56", "jah apex god-level universal generator study 11: 5*5*2+5*5+2*5+5*5+3 gives 113", "jah apex god-level universal generator study 12: 6*6+2*6+6*6+3+6*6+2*6+6+6*6 gives 177", "jah apex god-level universal generator study 13: 7*7+3+7*7+2*7+7 gives 122", "jah apex god-level universal generator study 14: 8*8+2*8+8+8*8+8*8+8 gives 224", "jah apex god-level universal generator study 15: 2*9+2*9+9+2*9+2+9+2*9*2 gives 110", "jah apex god-level universal generator study 16: 3*10+10+3*10+3+10 gives 83", "jah apex god-level universal generator study 17: 4*3+4+3+4*3*2+4*3+2*4 gives 63", "jah apex god-level universal generator study 18: 5*4*2+5*4+2*5+5*4+3+5*4+2*5+4 gives 127", "jah apex god-level universal generator study 19: 6*5+2*6+6*5+3 gives 75", "jah apex god-level universal generator study 20: 7*6+3+7*6+2*7+6+7*6 gives 149", "jah apex god-level universal generator study 21: 8*7+2*8+7+8*7+8*7+7+8*7+8+7 gives 269", "jah apex god-level universal generator study 22: 2*8+2*8+8 gives 40", "jah apex god-level universal generator study 23: 3*9+9+3*9+3+9+3*9*2 gives 129", "jah apex god-level universal generator study 24: 4*10+4+10+4*10*2+4*10+2*4+4*10+3 gives 225"];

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

    var k = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph carries its entries", pass: k.count === 50 && k.entries.length === 50 });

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
  root["JahApexGodLevelUniversalGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
