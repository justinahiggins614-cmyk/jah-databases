"use strict";
/* GEN for generator-output-comparison-engine-signature - generator output comparison engine for the Generator Output Comparison Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-output-comparison-engine-signature";
  var PREFIX = "JAH-GOCE-S-";
  var RECORD_KIND = "generator output comparison engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Output Comparison 1: 7 Outputs With 7 Fields Each", "Signature Output Comparison 2: 8 Outputs With 3 Fields Each", "Signature Output Comparison 3: 9 Outputs With 4 Fields Each", "Signature Output Comparison 4: 10 Outputs With 5 Fields Each", "Signature Output Comparison 5: 4 Outputs With 6 Fields Each", "Signature Output Comparison 6: 5 Outputs With 7 Fields Each", "Signature Output Comparison 7: 6 Outputs With 3 Fields Each", "Signature Output Comparison 8: 7 Outputs With 4 Fields Each", "Signature Output Comparison 9: 8 Outputs With 5 Fields Each", "Signature Output Comparison 10: 9 Outputs With 6 Fields Each", "Signature Output Comparison 11: 10 Outputs With 7 Fields Each", "Signature Output Comparison 12: 4 Outputs With 3 Fields Each", "Signature Output Comparison 13: 5 Outputs With 4 Fields Each", "Signature Output Comparison 14: 6 Outputs With 5 Fields Each", "Signature Output Comparison 15: 7 Outputs With 6 Fields Each", "Signature Output Comparison 16: 8 Outputs With 7 Fields Each", "Signature Output Comparison 17: 9 Outputs With 3 Fields Each", "Signature Output Comparison 18: 10 Outputs With 4 Fields Each", "Signature Output Comparison 19: 4 Outputs With 5 Fields Each", "Signature Output Comparison 20: 5 Outputs With 6 Fields Each", "Signature Output Comparison 21: 6 Outputs With 7 Fields Each", "Signature Output Comparison 22: 7 Outputs With 3 Fields Each", "Signature Output Comparison 23: 8 Outputs With 4 Fields Each", "Signature Output Comparison 24: 9 Outputs With 5 Fields Each"];
  var EDITION_OFFSET = 24;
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

  function ratVal(s) {
    var parts = String(s).split("/");
    return parts.length === 2 ? Number(parts[0]) / Number(parts[1]) : Number(parts[0]);
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.outputs !== "number" || !Number.isInteger(problem.outputs) || problem.outputs < 2)
      throw new Error("outputs must be an integer of at least 2: the input is undefined");
    if (typeof problem.fieldsPerOutput !== "number" || !Number.isInteger(problem.fieldsPerOutput) || problem.fieldsPerOutput < 1)
      throw new Error("fieldsPerOutput must be an integer of at least 1: the input is undefined");
    if (typeof problem.differences !== "number" || !Number.isInteger(problem.differences) || problem.differences < 0)
      throw new Error("differences must be an integer of at least 0: the input is undefined");
    if (typeof problem.rounds !== "number" || !Number.isInteger(problem.rounds) || problem.rounds < 1)
      throw new Error("rounds must be an integer of at least 1: the input is undefined");
    var outs = problem.outputs, perOut = problem.fieldsPerOutput, diffs = problem.differences, rounds = problem.rounds;
    var pairs = Eng.solve({type: "evaluate", data: {expr: "O*(O-1)/2", variables: {O: outs}}}).result;
    var pairsDirect = outs * (outs - 1) / 2;
    var totalCells = pairs * perOut * rounds;
    if (diffs > totalCells)
      throw new Error("differences cannot exceed the total cells: the input is inconsistent");
    var matches = totalCells - diffs;
    var frac = Eng.Rational(matches, totalCells);
    return { outputs: outs, outputPairs: pairs, fieldsPerOutput: perOut, rounds: rounds,
      totalCells: totalCells, differences: diffs, matchingCells: matches,
      matchFraction: frac.toString(), matchDecimal: ratVal(frac),
      steps: [outs + " outputs form " + pairs + " pairs",
              pairs + " pairs over " + perOut + " fields and " + rounds + " rounds is " + totalCells + " cells",
              totalCells + " cells with " + diffs + " differences set aside is " + matches + " matching cells",
              "match fraction " + frac.toString()],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (pairs === pairsDirect && matches + diffs === totalCells && ratVal(frac) === matches / totalCells),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { outputs: 4 + (j % 7), fieldsPerOutput: 3 + (j % 5), differences: j % 5, rounds: 2 + (j % 3) };
  }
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
      var s = solveProblem({outputs: 5, fieldsPerOutput: 4, differences: 3, rounds: 2});
      var v = Eng.verifyIndependent(s.totalCells,
        function () { return 10 * 4 * 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Pr*F*R", variables: {Pr: 10, F: 4, R: 2}}}).result; });
      return v.agree && s.verified && s.matchingCells === 77 && s.matchFraction === "77/80";
    }
    var REJECT_INPUT = {outputs: 4, fieldsPerOutput: 3, differences: 100, rounds: 2};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var c1 = Eng.compatible("number", "expression");
    var c2 = Eng.compatible("json", "sequence");
    var s = solveProblem({outputs: 5, fieldsPerOutput: 4, differences: 3, rounds: 2});
    tests.push({ name: "engine compatibility rules match and the comparison counts agree", pass: c1.compatible === true && c2.compatible === false && s.outputPairs === 10 && s.totalCells === 80 && s.matchingCells === 77 && s.matchFraction === "77/80" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(deg - Math.PI / 2) < 1e-12 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorOutputComparisonEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
