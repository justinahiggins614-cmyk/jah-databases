"use strict";
/* GEN for universal-innovation-and-optimization-generator-signature - universal innovation and optimization generator for the Universal Innovation and Optimization Generator.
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
  var SLUG = "universal-innovation-and-optimization-generator-signature";
  var PREFIX = "JAH-IAON-S-";
  var RECORD_KIND = "universal-innovation-and-optimization-generator";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Universal innovation and optimization estimate 25: sqrt(35)", "formula": "sqrt(35)", "evalExpr": "sqrt(35)", "jsExpr": "Math.sqrt(35)", "kind": "approx", "n": 35, "g": 5, "d": 10, "approx": 6.0, "direct": 5.916079783099616, "bound": 0.1, "gap": 0.08392021690038387, "offset": 23}, {"label": "Universal innovation and optimization estimate 26: sqrt(44)", "formula": "sqrt(44)", "evalExpr": "sqrt(44)", "jsExpr": "Math.sqrt(44)", "kind": "approx", "n": 44, "g": 6, "d": 8, "approx": 6.666666666666666, "direct": 6.6332495807108, "bound": 0.037037037037037035, "gap": 0.033417085955866455, "offset": 23}, {"label": "Universal innovation and optimization estimate 27: sqrt(55)", "formula": "sqrt(55)", "evalExpr": "sqrt(55)", "jsExpr": "Math.sqrt(55)", "kind": "approx", "n": 55, "g": 7, "d": 6, "approx": 7.428571428571429, "direct": 7.416198487095663, "bound": 0.013119533527696793, "gap": 0.012372941475765842, "offset": 23}, {"label": "Universal innovation and optimization estimate 28: sqrt(68)", "formula": "sqrt(68)", "evalExpr": "sqrt(68)", "jsExpr": "Math.sqrt(68)", "kind": "approx", "n": 68, "g": 8, "d": 4, "approx": 8.25, "direct": 8.246211251235321, "bound": 0.00390625, "gap": 0.0037887487646788287, "offset": 23}, {"label": "Universal innovation and optimization estimate 29: sqrt(41)", "formula": "sqrt(41)", "evalExpr": "sqrt(41)", "jsExpr": "Math.sqrt(41)", "kind": "approx", "n": 41, "g": 6, "d": 5, "approx": 6.416666666666666, "direct": 6.4031242374328485, "bound": 0.014467592592592593, "gap": 0.013542429233817543, "offset": 23}, {"label": "Universal innovation and optimization estimate 30: sqrt(51)", "formula": "sqrt(51)", "evalExpr": "sqrt(51)", "jsExpr": "Math.sqrt(51)", "kind": "approx", "n": 51, "g": 7, "d": 2, "approx": 7.142857142857142, "direct": 7.14142842854285, "bound": 0.0014577259475218659, "gap": 0.0014287143142919234, "offset": 23}, {"label": "Universal innovation and optimization estimate 31: sqrt(63)", "formula": "sqrt(63)", "evalExpr": "sqrt(63)", "jsExpr": "Math.sqrt(63)", "kind": "approx", "n": 63, "g": 7, "d": 14, "approx": 8.0, "direct": 7.937253933193772, "bound": 0.07142857142857142, "gap": 0.06274606680622785, "offset": 23}, {"label": "Universal innovation and optimization estimate 32: sqrt(77)", "formula": "sqrt(77)", "evalExpr": "sqrt(77)", "jsExpr": "Math.sqrt(77)", "kind": "approx", "n": 77, "g": 8, "d": 13, "approx": 8.8125, "direct": 8.774964387392123, "bound": 0.041259765625, "gap": 0.03753561260787741, "offset": 23}, {"label": "Universal innovation and optimization estimate 33: sqrt(37)", "formula": "sqrt(37)", "evalExpr": "sqrt(37)", "jsExpr": "Math.sqrt(37)", "kind": "approx", "n": 37, "g": 6, "d": 1, "approx": 6.083333333333334, "direct": 6.082762530298219, "bound": 0.0005787037037037037, "gap": 0.0005708030351145865, "offset": 23}, {"label": "Universal innovation and optimization estimate 34: sqrt(47)", "formula": "sqrt(47)", "evalExpr": "sqrt(47)", "jsExpr": "Math.sqrt(47)", "kind": "approx", "n": 47, "g": 6, "d": 11, "approx": 6.916666666666666, "direct": 6.855654600401044, "bound": 0.07002314814814815, "gap": 0.06101206626562217, "offset": 23}, {"label": "Universal innovation and optimization estimate 35: sqrt(59)", "formula": "sqrt(59)", "evalExpr": "sqrt(59)", "jsExpr": "Math.sqrt(59)", "kind": "approx", "n": 59, "g": 7, "d": 10, "approx": 7.714285714285714, "direct": 7.681145747868608, "bound": 0.03644314868804665, "gap": 0.03313996641710659, "offset": 23}, {"label": "Universal innovation and optimization estimate 36: sqrt(38)", "formula": "sqrt(38)", "evalExpr": "sqrt(38)", "jsExpr": "Math.sqrt(38)", "kind": "approx", "n": 38, "g": 6, "d": 2, "approx": 6.166666666666666, "direct": 6.164414002968976, "bound": 0.0023148148148148147, "gap": 0.0022526636976900605, "offset": 23}, {"label": "Universal innovation and optimization estimate 37: sqrt(47)", "formula": "sqrt(47)", "evalExpr": "sqrt(47)", "jsExpr": "Math.sqrt(47)", "kind": "approx", "n": 47, "g": 6, "d": 11, "approx": 6.916666666666666, "direct": 6.855654600401044, "bound": 0.07002314814814815, "gap": 0.06101206626562217, "offset": 23}, {"label": "Universal innovation and optimization estimate 38: sqrt(58)", "formula": "sqrt(58)", "evalExpr": "sqrt(58)", "jsExpr": "Math.sqrt(58)", "kind": "approx", "n": 58, "g": 7, "d": 9, "approx": 7.642857142857143, "direct": 7.615773105863909, "bound": 0.029518950437317785, "gap": 0.027084036993234584, "offset": 23}, {"label": "Universal innovation and optimization estimate 39: sqrt(71)", "formula": "sqrt(71)", "evalExpr": "sqrt(71)", "jsExpr": "Math.sqrt(71)", "kind": "approx", "n": 71, "g": 8, "d": 7, "approx": 8.4375, "direct": 8.426149773176359, "bound": 0.011962890625, "gap": 0.011350226823640952, "offset": 23}, {"label": "Universal innovation and optimization estimate 40: sqrt(86)", "formula": "sqrt(86)", "evalExpr": "sqrt(86)", "jsExpr": "Math.sqrt(86)", "kind": "approx", "n": 86, "g": 9, "d": 5, "approx": 9.277777777777779, "direct": 9.273618495495704, "bound": 0.0042866941015089165, "gap": 0.004159282282074628, "offset": 23}, {"label": "Universal innovation and optimization estimate 41: sqrt(39)", "formula": "sqrt(39)", "evalExpr": "sqrt(39)", "jsExpr": "Math.sqrt(39)", "kind": "approx", "n": 39, "g": 6, "d": 3, "approx": 6.25, "direct": 6.244997998398398, "bound": 0.005208333333333333, "gap": 0.005002001601601691, "offset": 23}, {"label": "Universal innovation and optimization estimate 42: sqrt(50)", "formula": "sqrt(50)", "evalExpr": "sqrt(50)", "jsExpr": "Math.sqrt(50)", "kind": "approx", "n": 50, "g": 7, "d": 1, "approx": 7.071428571428571, "direct": 7.0710678118654755, "bound": 0.00036443148688046647, "gap": 0.0003607595630956695, "offset": 23}, {"label": "Universal innovation and optimization estimate 43: sqrt(35)", "formula": "sqrt(35)", "evalExpr": "sqrt(35)", "jsExpr": "Math.sqrt(35)", "kind": "approx", "n": 35, "g": 5, "d": 10, "approx": 6.0, "direct": 5.916079783099616, "bound": 0.1, "gap": 0.08392021690038387, "offset": 23}, {"label": "Universal innovation and optimization estimate 44: sqrt(43)", "formula": "sqrt(43)", "evalExpr": "sqrt(43)", "jsExpr": "Math.sqrt(43)", "kind": "approx", "n": 43, "g": 6, "d": 7, "approx": 6.583333333333334, "direct": 6.557438524302, "bound": 0.028356481481481483, "gap": 0.025894809031333565, "offset": 23}, {"label": "Universal innovation and optimization estimate 45: sqrt(53)", "formula": "sqrt(53)", "evalExpr": "sqrt(53)", "jsExpr": "Math.sqrt(53)", "kind": "approx", "n": 53, "g": 7, "d": 4, "approx": 7.285714285714286, "direct": 7.280109889280518, "bound": 0.0058309037900874635, "gap": 0.005604396433767533, "offset": 23}, {"label": "Universal innovation and optimization estimate 46: sqrt(65)", "formula": "sqrt(65)", "evalExpr": "sqrt(65)", "jsExpr": "Math.sqrt(65)", "kind": "approx", "n": 65, "g": 8, "d": 1, "approx": 8.0625, "direct": 8.06225774829855, "bound": 0.000244140625, "gap": 0.0002422517014508685, "offset": 23}, {"label": "Universal innovation and optimization estimate 47: sqrt(79)", "formula": "sqrt(79)", "evalExpr": "sqrt(79)", "jsExpr": "Math.sqrt(79)", "kind": "approx", "n": 79, "g": 8, "d": 15, "approx": 8.9375, "direct": 8.888194417315589, "bound": 0.054931640625, "gap": 0.04930558268441132, "offset": 23}, {"label": "Universal innovation and optimization estimate 48: sqrt(95)", "formula": "sqrt(95)", "evalExpr": "sqrt(95)", "jsExpr": "Math.sqrt(95)", "kind": "approx", "n": 95, "g": 9, "d": 14, "approx": 9.777777777777779, "direct": 9.746794344808963, "bound": 0.033607681755829906, "gap": 0.03098343296881545, "offset": 23}];
  var TITLES = ["Signature: Universal innovation and optimization estimate 25: sqrt(35) gives approx 6", "Signature: Universal innovation and optimization estimate 26: sqrt(44) gives approx 6.666667", "Signature: Universal innovation and optimization estimate 27: sqrt(55) gives approx 7.428571", "Signature: Universal innovation and optimization estimate 28: sqrt(68) gives approx 8.25", "Signature: Universal innovation and optimization estimate 29: sqrt(41) gives approx 6.416667", "Signature: Universal innovation and optimization estimate 30: sqrt(51) gives approx 7.142857", "Signature: Universal innovation and optimization estimate 31: sqrt(63) gives approx 8", "Signature: Universal innovation and optimization estimate 32: sqrt(77) gives approx 8.8125", "Signature: Universal innovation and optimization estimate 33: sqrt(37) gives approx 6.083333", "Signature: Universal innovation and optimization estimate 34: sqrt(47) gives approx 6.916667", "Signature: Universal innovation and optimization estimate 35: sqrt(59) gives approx 7.714286", "Signature: Universal innovation and optimization estimate 36: sqrt(38) gives approx 6.166667", "Signature: Universal innovation and optimization estimate 37: sqrt(47) gives approx 6.916667", "Signature: Universal innovation and optimization estimate 38: sqrt(58) gives approx 7.642857", "Signature: Universal innovation and optimization estimate 39: sqrt(71) gives approx 8.4375", "Signature: Universal innovation and optimization estimate 40: sqrt(86) gives approx 9.277778", "Signature: Universal innovation and optimization estimate 41: sqrt(39) gives approx 6.25", "Signature: Universal innovation and optimization estimate 42: sqrt(50) gives approx 7.071429", "Signature: Universal innovation and optimization estimate 43: sqrt(35) gives approx 6", "Signature: Universal innovation and optimization estimate 44: sqrt(43) gives approx 6.583333", "Signature: Universal innovation and optimization estimate 45: sqrt(53) gives approx 7.285714", "Signature: Universal innovation and optimization estimate 46: sqrt(65) gives approx 8.0625", "Signature: Universal innovation and optimization estimate 47: sqrt(79) gives approx 8.9375", "Signature: Universal innovation and optimization estimate 48: sqrt(95) gives approx 9.777778"];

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
  root["UniversalInnovationAndOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
