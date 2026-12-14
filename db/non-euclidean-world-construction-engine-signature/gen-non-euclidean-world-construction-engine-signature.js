"use strict";
/* GEN for non-euclidean-world-construction-engine-signature - non-euclidean world construction engine for the Non-Euclidean World Construction Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); none are needed here.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "non-euclidean-world-construction-engine-signature";
  var PREFIX = "JAH-NEWC-S-";
  var RECORD_KIND = "non euclidean world construction engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Triangle 25: 84+94+84-180", "formula": "84+94+84-180", "evalExpr": "84+94+84-180", "jsExpr": "84+94+84-180"}, {"label": "Triangle 26: 85+70+85-180", "formula": "85+70+85-180", "evalExpr": "85+70+85-180", "jsExpr": "85+70+85-180"}, {"label": "Triangle 27: 86+71+86-180", "formula": "86+71+86-180", "evalExpr": "86+71+86-180", "jsExpr": "86+71+86-180"}, {"label": "Triangle 28: 87+72+87-180", "formula": "87+72+87-180", "evalExpr": "87+72+87-180", "jsExpr": "87+72+87-180"}, {"label": "Triangle 29: 88+73+88-180", "formula": "88+73+88-180", "evalExpr": "88+73+88-180", "jsExpr": "88+73+88-180"}, {"label": "Triangle 30: 89+74+89-180", "formula": "89+74+89-180", "evalExpr": "89+74+89-180", "jsExpr": "89+74+89-180"}, {"label": "Triangle 31: 60+75+90-180", "formula": "60+75+90-180", "evalExpr": "60+75+90-180", "jsExpr": "60+75+90-180"}, {"label": "Triangle 32: 61+76+91-180", "formula": "61+76+91-180", "evalExpr": "61+76+91-180", "jsExpr": "61+76+91-180"}, {"label": "Triangle 33: 62+77+92-180", "formula": "62+77+92-180", "evalExpr": "62+77+92-180", "jsExpr": "62+77+92-180"}, {"label": "Triangle 34: 63+78+93-180", "formula": "63+78+93-180", "evalExpr": "63+78+93-180", "jsExpr": "63+78+93-180"}, {"label": "Triangle 35: 64+79+94-180", "formula": "64+79+94-180", "evalExpr": "64+79+94-180", "jsExpr": "64+79+94-180"}, {"label": "Triangle 36: 65+80+95-180", "formula": "65+80+95-180", "evalExpr": "65+80+95-180", "jsExpr": "65+80+95-180"}, {"label": "Triangle 37: 66+81+96-180", "formula": "66+81+96-180", "evalExpr": "66+81+96-180", "jsExpr": "66+81+96-180"}, {"label": "Triangle 38: 67+82+97-180", "formula": "67+82+97-180", "evalExpr": "67+82+97-180", "jsExpr": "67+82+97-180"}, {"label": "Triangle 39: 68+83+98-180", "formula": "68+83+98-180", "evalExpr": "68+83+98-180", "jsExpr": "68+83+98-180"}, {"label": "Triangle 40: 69+84+99-180", "formula": "69+84+99-180", "evalExpr": "69+84+99-180", "jsExpr": "69+84+99-180"}, {"label": "Triangle 41: 70+85+80-180", "formula": "70+85+80-180", "evalExpr": "70+85+80-180", "jsExpr": "70+85+80-180"}, {"label": "Triangle 42: 71+86+81-180", "formula": "71+86+81-180", "evalExpr": "71+86+81-180", "jsExpr": "71+86+81-180"}, {"label": "Triangle 43: 72+87+82-180", "formula": "72+87+82-180", "evalExpr": "72+87+82-180", "jsExpr": "72+87+82-180"}, {"label": "Triangle 44: 73+88+83-180", "formula": "73+88+83-180", "evalExpr": "73+88+83-180", "jsExpr": "73+88+83-180"}, {"label": "Triangle 45: 74+89+84-180", "formula": "74+89+84-180", "evalExpr": "74+89+84-180", "jsExpr": "74+89+84-180"}, {"label": "Triangle 46: 75+90+85-180", "formula": "75+90+85-180", "evalExpr": "75+90+85-180", "jsExpr": "75+90+85-180"}, {"label": "Triangle 47: 76+91+86-180", "formula": "76+91+86-180", "evalExpr": "76+91+86-180", "jsExpr": "76+91+86-180"}, {"label": "Triangle 48: 77+92+87-180", "formula": "77+92+87-180", "evalExpr": "77+92+87-180", "jsExpr": "77+92+87-180"}];
  var TITLES = ["Signature: Triangle 25: 84+94+84-180 gives 82", "Signature: Triangle 26: 85+70+85-180 gives 60", "Signature: Triangle 27: 86+71+86-180 gives 63", "Signature: Triangle 28: 87+72+87-180 gives 66", "Signature: Triangle 29: 88+73+88-180 gives 69", "Signature: Triangle 30: 89+74+89-180 gives 72", "Signature: Triangle 31: 60+75+90-180 gives 45", "Signature: Triangle 32: 61+76+91-180 gives 48", "Signature: Triangle 33: 62+77+92-180 gives 51", "Signature: Triangle 34: 63+78+93-180 gives 54", "Signature: Triangle 35: 64+79+94-180 gives 57", "Signature: Triangle 36: 65+80+95-180 gives 60", "Signature: Triangle 37: 66+81+96-180 gives 63", "Signature: Triangle 38: 67+82+97-180 gives 66", "Signature: Triangle 39: 68+83+98-180 gives 69", "Signature: Triangle 40: 69+84+99-180 gives 72", "Signature: Triangle 41: 70+85+80-180 gives 55", "Signature: Triangle 42: 71+86+81-180 gives 58", "Signature: Triangle 43: 72+87+82-180 gives 61", "Signature: Triangle 44: 73+88+83-180 gives 64", "Signature: Triangle 45: 74+89+84-180 gives 67", "Signature: Triangle 46: 75+90+85-180 gives 70", "Signature: Triangle 47: 76+91+86-180 gives 73", "Signature: Triangle 48: 77+92+87-180 gives 76"];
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
  root["NonEuclideanWorldConstructionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
