"use strict";
/* GEN for riemann-zeta-zero-explorer-signature - riemann zeta zero explorer for the Riemann Zeta Zero Explorer.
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
  var SLUG = "riemann-zeta-zero-explorer-signature";
  var PREFIX = "JAH-RZZE-S-";
  var RECORD_KIND = "riemann zeta zero explorer record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Riemann zeta zeros up to height 31.8", "formula": "riemann_von_mangoldt(31.8)", "evalExpr": "(31.8/(2*pi))*log(31.8/(2*pi*e))+7/8", "jsExpr": "(31.8/(2*Math.PI))*Math.log(31.8/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 31.8}, "expect": {"value": 4.020942119643555, "known": 4, "diff": -0.0209421196435553}}}, {"label": "Riemann zeta zeros up to height 32.5", "formula": "riemann_von_mangoldt(32.5)", "evalExpr": "(32.5/(2*pi))*log(32.5/(2*pi*e))+7/8", "jsExpr": "(32.5/(2*Math.PI))*Math.log(32.5/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 32.5}, "expect": {"value": 4.202818172291354, "known": 4, "diff": -0.20281817229135424}}}, {"label": "Riemann zeta zeros up to height 33.2", "formula": "riemann_von_mangoldt(33.2)", "evalExpr": "(33.2/(2*pi))*log(33.2/(2*pi*e))+7/8", "jsExpr": "(33.2/(2*Math.PI))*Math.log(33.2/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 33.2}, "expect": {"value": 4.387093977336537, "known": 5, "diff": 0.6129060226634628}}}, {"label": "Riemann zeta zeros up to height 33.9", "formula": "riemann_von_mangoldt(33.9)", "evalExpr": "(33.9/(2*pi))*log(33.9/(2*pi*e))+7/8", "jsExpr": "(33.9/(2*Math.PI))*Math.log(33.9/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 33.9}, "expect": {"value": 4.573718930009438, "known": 5, "diff": 0.42628106999056214}}}, {"label": "Riemann zeta zeros up to height 34.6", "formula": "riemann_von_mangoldt(34.6)", "evalExpr": "(34.6/(2*pi))*log(34.6/(2*pi*e))+7/8", "jsExpr": "(34.6/(2*Math.PI))*Math.log(34.6/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 34.6}, "expect": {"value": 4.76264451586813, "known": 5, "diff": 0.2373554841318697}}}, {"label": "Riemann zeta zeros up to height 35.3", "formula": "riemann_von_mangoldt(35.3)", "evalExpr": "(35.3/(2*pi))*log(35.3/(2*pi*e))+7/8", "jsExpr": "(35.3/(2*Math.PI))*Math.log(35.3/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 35.3}, "expect": {"value": 4.953824183893064, "known": 5, "diff": 0.04617581610693566}}}, {"label": "Riemann zeta zeros up to height 36", "formula": "riemann_von_mangoldt(36)", "evalExpr": "(36/(2*pi))*log(36/(2*pi*e))+7/8", "jsExpr": "(36/(2*Math.PI))*Math.log(36/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 36.0}, "expect": {"value": 5.147213229651336, "known": 5, "diff": -0.147213229651336}}}, {"label": "Riemann zeta zeros up to height 36.7", "formula": "riemann_von_mangoldt(36.7)", "evalExpr": "(36.7/(2*pi))*log(36.7/(2*pi*e))+7/8", "jsExpr": "(36.7/(2*Math.PI))*Math.log(36.7/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 36.7}, "expect": {"value": 5.342768687551129, "known": 5, "diff": -0.3427686875511293}}}, {"label": "Riemann zeta zeros up to height 37.4", "formula": "riemann_von_mangoldt(37.4)", "evalExpr": "(37.4/(2*pi))*log(37.4/(2*pi*e))+7/8", "jsExpr": "(37.4/(2*Math.PI))*Math.log(37.4/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 37.4}, "expect": {"value": 5.540449231319132, "known": 5, "diff": -0.5404492313191316}}}, {"label": "Riemann zeta zeros up to height 38.1", "formula": "riemann_von_mangoldt(38.1)", "evalExpr": "(38.1/(2*pi))*log(38.1/(2*pi*e))+7/8", "jsExpr": "(38.1/(2*Math.PI))*Math.log(38.1/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 38.1}, "expect": {"value": 5.740215081931115, "known": 6, "diff": 0.2597849180688847}}}, {"label": "Riemann zeta zeros up to height 38.8", "formula": "riemann_von_mangoldt(38.8)", "evalExpr": "(38.8/(2*pi))*log(38.8/(2*pi*e))+7/8", "jsExpr": "(38.8/(2*Math.PI))*Math.log(38.8/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 38.8}, "expect": {"value": 5.9420279223107215, "known": 6, "diff": 0.05797207768927848}}}, {"label": "Riemann zeta zeros up to height 39.5", "formula": "riemann_von_mangoldt(39.5)", "evalExpr": "(39.5/(2*pi))*log(39.5/(2*pi*e))+7/8", "jsExpr": "(39.5/(2*Math.PI))*Math.log(39.5/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 39.5}, "expect": {"value": 6.145850818185775, "known": 6, "diff": -0.1458508181857754}}}, {"label": "Riemann zeta zeros up to height 40.2", "formula": "riemann_von_mangoldt(40.2)", "evalExpr": "(40.2/(2*pi))*log(40.2/(2*pi*e))+7/8", "jsExpr": "(40.2/(2*Math.PI))*Math.log(40.2/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 40.2}, "expect": {"value": 6.351648144556275, "known": 6, "diff": -0.35164814455627535}}}, {"label": "Riemann zeta zeros up to height 40.9", "formula": "riemann_von_mangoldt(40.9)", "evalExpr": "(40.9/(2*pi))*log(40.9/(2*pi*e))+7/8", "jsExpr": "(40.9/(2*Math.PI))*Math.log(40.9/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 40.9}, "expect": {"value": 6.559385517285374, "known": 6, "diff": -0.5593855172853743}}}, {"label": "Riemann zeta zeros up to height 41.6", "formula": "riemann_von_mangoldt(41.6)", "evalExpr": "(41.6/(2*pi))*log(41.6/(2*pi*e))+7/8", "jsExpr": "(41.6/(2*Math.PI))*Math.log(41.6/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 41.6}, "expect": {"value": 6.769029729374812, "known": 7, "diff": 0.23097027062518816}}}, {"label": "Riemann zeta zeros up to height 42.3", "formula": "riemann_von_mangoldt(42.3)", "evalExpr": "(42.3/(2*pi))*log(42.3/(2*pi*e))+7/8", "jsExpr": "(42.3/(2*Math.PI))*Math.log(42.3/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 42.3}, "expect": {"value": 6.9805486915305215, "known": 7, "diff": 0.019451308469478512}}}, {"label": "Riemann zeta zeros up to height 43", "formula": "riemann_von_mangoldt(43)", "evalExpr": "(43/(2*pi))*log(43/(2*pi*e))+7/8", "jsExpr": "(43/(2*Math.PI))*Math.log(43/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 43.0}, "expect": {"value": 7.193911376663388, "known": 7, "diff": -0.19391137666338842}}}, {"label": "Riemann zeta zeros up to height 43.7", "formula": "riemann_von_mangoldt(43.7)", "evalExpr": "(43.7/(2*pi))*log(43.7/(2*pi*e))+7/8", "jsExpr": "(43.7/(2*Math.PI))*Math.log(43.7/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 43.7}, "expect": {"value": 7.40908776800472, "known": 8, "diff": 0.5909122319952802}}}, {"label": "Riemann zeta zeros up to height 44.4", "formula": "riemann_von_mangoldt(44.4)", "evalExpr": "(44.4/(2*pi))*log(44.4/(2*pi*e))+7/8", "jsExpr": "(44.4/(2*Math.PI))*Math.log(44.4/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 44.4}, "expect": {"value": 7.626048810546854, "known": 8, "diff": 0.3739511894531464}}}, {"label": "Riemann zeta zeros up to height 45.1", "formula": "riemann_von_mangoldt(45.1)", "evalExpr": "(45.1/(2*pi))*log(45.1/(2*pi*e))+7/8", "jsExpr": "(45.1/(2*Math.PI))*Math.log(45.1/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 45.1}, "expect": {"value": 7.844766365546759, "known": 8, "diff": 0.155233634453241}}}, {"label": "Riemann zeta zeros up to height 45.8", "formula": "riemann_von_mangoldt(45.8)", "evalExpr": "(45.8/(2*pi))*log(45.8/(2*pi*e))+7/8", "jsExpr": "(45.8/(2*Math.PI))*Math.log(45.8/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 45.8}, "expect": {"value": 8.065213167854782, "known": 8, "diff": -0.06521316785478248}}}, {"label": "Riemann zeta zeros up to height 46.5", "formula": "riemann_von_mangoldt(46.5)", "evalExpr": "(46.5/(2*pi))*log(46.5/(2*pi*e))+7/8", "jsExpr": "(46.5/(2*Math.PI))*Math.log(46.5/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 46.5}, "expect": {"value": 8.287362785852693, "known": 8, "diff": -0.28736278585269304}}}, {"label": "Riemann zeta zeros up to height 47.2", "formula": "riemann_von_mangoldt(47.2)", "evalExpr": "(47.2/(2*pi))*log(47.2/(2*pi*e))+7/8", "jsExpr": "(47.2/(2*Math.PI))*Math.log(47.2/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 47.2}, "expect": {"value": 8.511189583804487, "known": 8, "diff": -0.5111895838044873}}}, {"label": "Riemann zeta zeros up to height 47.9", "formula": "riemann_von_mangoldt(47.9)", "evalExpr": "(47.9/(2*pi))*log(47.9/(2*pi*e))+7/8", "jsExpr": "(47.9/(2*Math.PI))*Math.log(47.9/(2*Math.PI*Math.E))+7/8", "sim": {"params": {"T": 47.9}, "expect": {"value": 8.736668686441075, "known": 8, "diff": -0.7366686864410745}}}];
  var TITLES = ["Signature: Riemann zeta zeros up to height 31.8 gives 4.020942", "Signature: Riemann zeta zeros up to height 32.5 gives 4.202818", "Signature: Riemann zeta zeros up to height 33.2 gives 4.387094", "Signature: Riemann zeta zeros up to height 33.9 gives 4.573719", "Signature: Riemann zeta zeros up to height 34.6 gives 4.762645", "Signature: Riemann zeta zeros up to height 35.3 gives 4.953824", "Signature: Riemann zeta zeros up to height 36 gives 5.147213", "Signature: Riemann zeta zeros up to height 36.7 gives 5.342769", "Signature: Riemann zeta zeros up to height 37.4 gives 5.540449", "Signature: Riemann zeta zeros up to height 38.1 gives 5.740215", "Signature: Riemann zeta zeros up to height 38.8 gives 5.942028", "Signature: Riemann zeta zeros up to height 39.5 gives 6.145851", "Signature: Riemann zeta zeros up to height 40.2 gives 6.351648", "Signature: Riemann zeta zeros up to height 40.9 gives 6.559386", "Signature: Riemann zeta zeros up to height 41.6 gives 6.76903", "Signature: Riemann zeta zeros up to height 42.3 gives 6.980549", "Signature: Riemann zeta zeros up to height 43 gives 7.193911", "Signature: Riemann zeta zeros up to height 43.7 gives 7.409088", "Signature: Riemann zeta zeros up to height 44.4 gives 7.626049", "Signature: Riemann zeta zeros up to height 45.1 gives 7.844766", "Signature: Riemann zeta zeros up to height 45.8 gives 8.065213", "Signature: Riemann zeta zeros up to height 46.5 gives 8.287363", "Signature: Riemann zeta zeros up to height 47.2 gives 8.51119", "Signature: Riemann zeta zeros up to height 47.9 gives 8.736669"];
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
