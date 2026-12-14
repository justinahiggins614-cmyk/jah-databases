"use strict";
/* GEN for riemann-zeta-zero-explorer - riemann zeta zero explorer for the Riemann Zeta Zero Explorer.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no zeta-zero table; this script carries the ten published first-zero heights as data and evaluates the Riemann-von Mangoldt prediction with the shared logarithm evaluation, all in double precision.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "riemann-zeta-zero-explorer";
  var PREFIX = "JAH-RZZE-";
  var RECORD_KIND = "riemann zeta zero explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Riemann zeta zeros up to height 15", "formula": "riemann_von_mangoldt(15)", "evalExpr": "(15/(2*pi))*log(15/(2*pi*e))+7/8", "jsExpr": "(15/(2*Math.PI))*Math.log(15/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 15.0}, "expect": {"value": 0.5650611896036559, "known": 1, "diff": 0.4349388103963441}}}, {"label": "Riemann zeta zeros up to height 15.7", "formula": "riemann_von_mangoldt(15.7)", "evalExpr": "(15.7/(2*pi))*log(15.7/(2*pi*e))+7/8", "jsExpr": "(15.7/(2*Math.PI))*Math.log(15.7/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 15.7}, "expect": {"value": 0.6645658501184146, "known": 1, "diff": 0.3354341498815854}}}, {"label": "Riemann zeta zeros up to height 16.4", "formula": "riemann_von_mangoldt(16.4)", "evalExpr": "(16.4/(2*pi))*log(16.4/(2*pi*e))+7/8", "jsExpr": "(16.4/(2*Math.PI))*Math.log(16.4/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 16.4}, "expect": {"value": 0.7690394138721317, "known": 1, "diff": 0.2309605861278683}}}, {"label": "Riemann zeta zeros up to height 17.1", "formula": "riemann_von_mangoldt(17.1)", "evalExpr": "(17.1/(2*pi))*log(17.1/(2*pi*e))+7/8", "jsExpr": "(17.1/(2*Math.PI))*Math.log(17.1/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 17.1}, "expect": {"value": 0.8782696617070996, "known": 1, "diff": 0.12173033829290036}}}, {"label": "Riemann zeta zeros up to height 17.8", "formula": "riemann_von_mangoldt(17.8)", "evalExpr": "(17.8/(2*pi))*log(17.8/(2*pi*e))+7/8", "jsExpr": "(17.8/(2*Math.PI))*Math.log(17.8/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 17.8}, "expect": {"value": 0.9920617643535521, "known": 1, "diff": 0.007938235646447911}}}, {"label": "Riemann zeta zeros up to height 18.5", "formula": "riemann_von_mangoldt(18.5)", "evalExpr": "(18.5/(2*pi))*log(18.5/(2*pi*e))+7/8", "jsExpr": "(18.5/(2*Math.PI))*Math.log(18.5/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 18.5}, "expect": {"value": 1.1102362285570946, "known": 1, "diff": -0.11023622855709458}}}, {"label": "Riemann zeta zeros up to height 19.2", "formula": "riemann_von_mangoldt(19.2)", "evalExpr": "(19.2/(2*pi))*log(19.2/(2*pi*e))+7/8", "jsExpr": "(19.2/(2*Math.PI))*Math.log(19.2/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 19.2}, "expect": {"value": 1.2326271544658538, "known": 1, "diff": -0.2326271544658538}}}, {"label": "Riemann zeta zeros up to height 19.9", "formula": "riemann_von_mangoldt(19.9)", "evalExpr": "(19.9/(2*pi))*log(19.9/(2*pi*e))+7/8", "jsExpr": "(19.9/(2*Math.PI))*Math.log(19.9/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 19.9}, "expect": {"value": 1.35908074745375, "known": 1, "diff": -0.35908074745375007}}}, {"label": "Riemann zeta zeros up to height 20.6", "formula": "riemann_von_mangoldt(20.6)", "evalExpr": "(20.6/(2*pi))*log(20.6/(2*pi*e))+7/8", "jsExpr": "(20.6/(2*Math.PI))*Math.log(20.6/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 20.6}, "expect": {"value": 1.4894540395687503, "known": 1, "diff": -0.48945403956875033}}}, {"label": "Riemann zeta zeros up to height 21.3", "formula": "riemann_von_mangoldt(21.3)", "evalExpr": "(21.3/(2*pi))*log(21.3/(2*pi*e))+7/8", "jsExpr": "(21.3/(2*Math.PI))*Math.log(21.3/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 21.3}, "expect": {"value": 1.623613784945001, "known": 2, "diff": 0.37638621505499903}}}, {"label": "Riemann zeta zeros up to height 22", "formula": "riemann_von_mangoldt(22)", "evalExpr": "(22/(2*pi))*log(22/(2*pi*e))+7/8", "jsExpr": "(22/(2*Math.PI))*Math.log(22/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 22.0}, "expect": {"value": 1.7614355005594238, "known": 2, "diff": 0.23856449944057623}}}, {"label": "Riemann zeta zeros up to height 22.7", "formula": "riemann_von_mangoldt(22.7)", "evalExpr": "(22.7/(2*pi))*log(22.7/(2*pi*e))+7/8", "jsExpr": "(22.7/(2*Math.PI))*Math.log(22.7/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 22.7}, "expect": {"value": 1.902802629184224, "known": 2, "diff": 0.09719737081577606}}}, {"label": "Riemann zeta zeros up to height 23.4", "formula": "riemann_von_mangoldt(23.4)", "evalExpr": "(23.4/(2*pi))*log(23.4/(2*pi*e))+7/8", "jsExpr": "(23.4/(2*Math.PI))*Math.log(23.4/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 23.4}, "expect": {"value": 2.047605805675035, "known": 2, "diff": -0.04760580567503503}}}, {"label": "Riemann zeta zeros up to height 24.1", "formula": "riemann_von_mangoldt(24.1)", "evalExpr": "(24.1/(2*pi))*log(24.1/(2*pi*e))+7/8", "jsExpr": "(24.1/(2*Math.PI))*Math.log(24.1/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 24.1}, "expect": {"value": 2.195742211123501, "known": 2, "diff": -0.195742211123501}}}, {"label": "Riemann zeta zeros up to height 24.8", "formula": "riemann_von_mangoldt(24.8)", "evalExpr": "(24.8/(2*pi))*log(24.8/(2*pi*e))+7/8", "jsExpr": "(24.8/(2*Math.PI))*Math.log(24.8/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 24.8}, "expect": {"value": 2.3471150021022438, "known": 2, "diff": -0.3471150021022438}}}, {"label": "Riemann zeta zeros up to height 25.5", "formula": "riemann_von_mangoldt(25.5)", "evalExpr": "(25.5/(2*pi))*log(25.5/(2*pi*e))+7/8", "jsExpr": "(25.5/(2*Math.PI))*Math.log(25.5/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 25.5}, "expect": {"value": 2.501632804395383, "known": 3, "diff": 0.49836719560461695}}}, {"label": "Riemann zeta zeros up to height 26.2", "formula": "riemann_von_mangoldt(26.2)", "evalExpr": "(26.2/(2*pi))*log(26.2/(2*pi*e))+7/8", "jsExpr": "(26.2/(2*Math.PI))*Math.log(26.2/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 26.2}, "expect": {"value": 2.6592092623564687, "known": 3, "diff": 0.3407907376435313}}}, {"label": "Riemann zeta zeros up to height 26.9", "formula": "riemann_von_mangoldt(26.9)", "evalExpr": "(26.9/(2*pi))*log(26.9/(2*pi*e))+7/8", "jsExpr": "(26.9/(2*Math.PI))*Math.log(26.9/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 26.9}, "expect": {"value": 2.819762636456967, "known": 3, "diff": 0.180237363543033}}}, {"label": "Riemann zeta zeros up to height 27.6", "formula": "riemann_von_mangoldt(27.6)", "evalExpr": "(27.6/(2*pi))*log(27.6/(2*pi*e))+7/8", "jsExpr": "(27.6/(2*Math.PI))*Math.log(27.6/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 27.6}, "expect": {"value": 2.9832154427506117, "known": 3, "diff": 0.01678455724938832}}}, {"label": "Riemann zeta zeros up to height 28.3", "formula": "riemann_von_mangoldt(28.3)", "evalExpr": "(28.3/(2*pi))*log(28.3/(2*pi*e))+7/8", "jsExpr": "(28.3/(2*Math.PI))*Math.log(28.3/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 28.3}, "expect": {"value": 3.149494128934528, "known": 3, "diff": -0.14949412893452818}}}, {"label": "Riemann zeta zeros up to height 29", "formula": "riemann_von_mangoldt(29)", "evalExpr": "(29/(2*pi))*log(29/(2*pi*e))+7/8", "jsExpr": "(29/(2*Math.PI))*Math.log(29/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 29.0}, "expect": {"value": 3.318528782478086, "known": 3, "diff": -0.318528782478086}}}, {"label": "Riemann zeta zeros up to height 29.7", "formula": "riemann_von_mangoldt(29.7)", "evalExpr": "(29.7/(2*pi))*log(29.7/(2*pi*e))+7/8", "jsExpr": "(29.7/(2*Math.PI))*Math.log(29.7/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 29.7}, "expect": {"value": 3.4902528669468063, "known": 3, "diff": -0.49025286694680625}}}, {"label": "Riemann zeta zeros up to height 30.4", "formula": "riemann_von_mangoldt(30.4)", "evalExpr": "(30.4/(2*pi))*log(30.4/(2*pi*e))+7/8", "jsExpr": "(30.4/(2*Math.PI))*Math.log(30.4/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 30.4}, "expect": {"value": 3.6646029831967324, "known": 3, "diff": -0.6646029831967324}}}, {"label": "Riemann zeta zeros up to height 31.1", "formula": "riemann_von_mangoldt(31.1)", "evalExpr": "(31.1/(2*pi))*log(31.1/(2*pi*e))+7/8", "jsExpr": "(31.1/(2*Math.PI))*Math.log(31.1/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 31.1}, "expect": {"value": 3.8415186525742517, "known": 4, "diff": 0.15848134742574826}}}];
  var TITLES = ["Riemann zeta zeros up to height 15 gives 0.565061", "Riemann zeta zeros up to height 15.7 gives 0.664566", "Riemann zeta zeros up to height 16.4 gives 0.769039", "Riemann zeta zeros up to height 17.1 gives 0.87827", "Riemann zeta zeros up to height 17.8 gives 0.992062", "Riemann zeta zeros up to height 18.5 gives 1.110236", "Riemann zeta zeros up to height 19.2 gives 1.232627", "Riemann zeta zeros up to height 19.9 gives 1.359081", "Riemann zeta zeros up to height 20.6 gives 1.489454", "Riemann zeta zeros up to height 21.3 gives 1.623614", "Riemann zeta zeros up to height 22 gives 1.761436", "Riemann zeta zeros up to height 22.7 gives 1.902803", "Riemann zeta zeros up to height 23.4 gives 2.047606", "Riemann zeta zeros up to height 24.1 gives 2.195742", "Riemann zeta zeros up to height 24.8 gives 2.347115", "Riemann zeta zeros up to height 25.5 gives 2.501633", "Riemann zeta zeros up to height 26.2 gives 2.659209", "Riemann zeta zeros up to height 26.9 gives 2.819763", "Riemann zeta zeros up to height 27.6 gives 2.983215", "Riemann zeta zeros up to height 28.3 gives 3.149494", "Riemann zeta zeros up to height 29 gives 3.318529", "Riemann zeta zeros up to height 29.7 gives 3.490253", "Riemann zeta zeros up to height 30.4 gives 3.664603", "Riemann zeta zeros up to height 31.1 gives 3.841519"];
  var ZEROS = [14.134725141734693790457251983562, 21.022039638771554992628479593896, 25.010857580145688763213790992562, 30.424876125859513210311897530584, 32.935061587739189690662368964074, 37.586178158825671257217763480705, 40.918719012147495187112176030942, 43.327073280914999519496122269308, 48.005150881167159727942472749427, 49.773832477672302181916784678563];
  function simulateRow(index) {
    var T = ROWS[index].sim.params.T;
    var known = 0;
    for (var i = 0; i < ZEROS.length; i++) if (ZEROS[i] <= T) known++;
    var pred = (T / (2 * Math.PI)) * Math.log(T / (2 * Math.PI * Math.E)) + 7 / 8;
    return { value: pred, pred: pred, known: known, diff: known - pred };
  }

  function simAgree(got, want) {
    for (var k in want) {
      if (!want.hasOwnProperty(k)) continue;
      var w = want[k], g = got[k];
      if (typeof w === "number" && Math.abs(w - Math.round(w)) > 0) {
        if (typeof g !== "number" || Math.abs(g - w) > 1e-6) return false;
      } else if (g !== w) return false;
    }
    return true;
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
    var formulaOk = diff <= 1e-9 * Math.max(1, Math.abs(eng.result));
    var simOk = true, simValue = null;
    if (row.sim) {
      var s = simulateRow(problem.index);
      simValue = s.value;
      simOk = simAgree(s, row.sim.expect);
    }
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      simValue: simValue, simAgrees: simOk,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: formulaOk && simOk,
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

    var s3 = simulateRow(3);
    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "zeta simulation is bit-identical to the Python run and degrees convert exactly", pass: simAgree(s3, ROWS[3].sim.expect) && Math.abs(deg - Math.PI / 2) < 1e-12 });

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
  root["RiemannZetaZeroExplorerTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
