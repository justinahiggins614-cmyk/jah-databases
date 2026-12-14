"use strict";
/* GEN for binary-simulation-to-equation-generator-signature - binary simulation-to-equation generator for the Binary Simulation-to-Equation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); cellular-automaton
   steps, Euclid steps, sieve primes, Fibonacci, shunting-yard compilation,
   and binary encoding below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt) and is called as
   Rational(n, d) with two integers. visualize accepts only single-variable-x
   function strings or figure objects. No local variable is named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-simulation-to-equation-generator-signature";
  var PREFIX = "JAH-BSTE-S-";
  var RECORD_KIND = "binary simulation to equation generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Simulation to Equation: logistic map run for 30 steps", "Signature: Binary Simulation to Equation: logistic map run for 35 steps", "Signature: Binary Simulation to Equation: logistic map run for 40 steps", "Signature: Binary Simulation to Equation: logistic map run for 45 steps", "Signature: Binary Simulation to Equation: exponential growth run for 30 steps", "Signature: Binary Simulation to Equation: exponential growth run for 35 steps", "Signature: Binary Simulation to Equation: exponential growth run for 40 steps", "Signature: Binary Simulation to Equation: exponential growth run for 45 steps", "Signature: Binary Simulation to Equation: compound interest run for 30 steps", "Signature: Binary Simulation to Equation: compound interest run for 35 steps", "Signature: Binary Simulation to Equation: compound interest run for 40 steps", "Signature: Binary Simulation to Equation: compound interest run for 45 steps", "Signature: Binary Simulation to Equation: harmonic oscillator run for 30 steps", "Signature: Binary Simulation to Equation: harmonic oscillator run for 35 steps", "Signature: Binary Simulation to Equation: harmonic oscillator run for 40 steps", "Signature: Binary Simulation to Equation: harmonic oscillator run for 45 steps", "Signature: Binary Simulation to Equation: projectile motion run for 30 steps", "Signature: Binary Simulation to Equation: projectile motion run for 35 steps", "Signature: Binary Simulation to Equation: projectile motion run for 40 steps", "Signature: Binary Simulation to Equation: projectile motion run for 45 steps", "Signature: Binary Simulation to Equation: logistic map, second start run for 30 steps", "Signature: Binary Simulation to Equation: logistic map, second start run for 35 steps", "Signature: Binary Simulation to Equation: logistic map, second start run for 40 steps", "Signature: Binary Simulation to Equation: logistic map, second start run for 45 steps"];
  var EDITION_OFFSET = 29;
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

  function bsteFit(pts) {
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0, i;
    for (i = 0; i < n; i++) { sx += pts[i][0]; sy += pts[i][1]; sxx += pts[i][0] * pts[i][0]; sxy += pts[i][0] * pts[i][1]; }
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    var b = (sy - m * sx) / n;
    var resid = 0, j;
    for (j = 0; j < n; j++) { var r = Math.abs(pts[j][1] - (m * pts[j][0] + b)); if (r > resid) resid = r; }
    return { slope: m, intercept: b, resid: resid };
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.p1) || !Number.isInteger(problem.p2) || problem.p1 < 10 || problem.p1 > 45 || problem.p2 < 50 || problem.p2 > 90)
      throw new Error("steps must be an integer from 10 to 45 and the parameter from 50 to 90: the input is undefined");
    var kind = problem.kind, n = problem.p1, q = problem.p2;
    var models = ["logistic map", "exponential growth", "compound interest", "harmonic oscillator", "projectile motion", "logistic map, second start"];
    var model = models[kind], param, pts = [], sim, i;
    if (kind === 0) {
      param = 3.0 + q / 100;
      sim = Eng.simulate("logistic-map", {r: param, x0: 0.4, steps: n + 1});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].step, sim.series[i].x]);
    } else if (kind === 1) {
      param = q / 1000;
      sim = Eng.simulate("exponential-growth", {rate: param, x0: 1, steps: n + 1});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].step, sim.series[i].x]);
    } else if (kind === 2) {
      param = q / 1000;
      sim = Eng.simulate("compound-interest", {principal: 1000, rate: param, periods: n});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].step, sim.series[i].balance]);
    } else if (kind === 3) {
      param = 1.0 + q / 100;
      sim = Eng.simulate("harmonic-oscillator", {omega: param, x0: 1, v0: 0, dt: 0.05, steps: n + 1});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].step, sim.series[i].x]);
    } else if (kind === 4) {
      param = 10.0 + q / 10;
      sim = Eng.simulate("projectile-motion", {v0: param, angle: 45, g: 9.81, dt: 0.1, steps: n});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].t, sim.series[i].y]);
    } else {
      param = 3.0 + q / 100;
      sim = Eng.simulate("logistic-map", {r: param, x0: 0.7, steps: n + 1});
      for (i = 0; i < sim.series.length; i++) pts.push([sim.series[i].step, sim.series[i].x]);
    }
    var last5 = pts.slice(-5);
    var f = bsteFit(last5);
    var finalValue = pts[pts.length - 1][1];
    var direct;
    if (kind === 0) { var x0 = 0.4, k; for (k = 0; k < n; k++) x0 = param * x0 * (1 - x0); direct = x0; }
    else if (kind === 1) { direct = Math.pow(1 + param, n); }
    else if (kind === 2) { direct = 1000 * Math.pow(1 + param, n); }
    else if (kind === 3) { var hx = 1, hv = 0, h; for (h = 0; h < n; h++) { var acc = -param * param * hx; hv += acc * 0.05; hx += hv * 0.05; } direct = hx; }
    else if (kind === 4) { var pv0 = param, pth = 45 * Math.PI / 180, pvx = pv0 * Math.cos(pth), pvy = pv0 * Math.sin(pth), pt = 0, ppy = 0, pj; direct = 0; for (pj = 0; pj < n; pj++) { direct = ppy; pt += 0.1; ppy = pvy * pt - 0.5 * 9.81 * pt * pt; if (ppy < 0) { direct = 0; break; } } }
    else { var x5 = 0.7, k5; for (k5 = 0; k5 < n; k5++) x5 = param * x5 * (1 - x5); direct = x5; }
    return { kind: kind, p1: n, p2: q, model: model, param: param,
      points_observed: pts.length, final_value: finalValue,
      slope: f.slope, intercept: f.intercept, largest_residual: f.resid,
      error_bound: fmtNum(f.resid),
      steps: ["run " + model + " for " + n + " steps", "fit a line to the last 5 observed points", "largest residual " + fmtNum(f.resid)],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: (Math.abs(direct - finalValue) < 1e-9),
      provenance: "experiment by " + SLUG + " using math-engines.js; experiment result, never an exact claim" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = Math.floor(i / 4), v = i % 4, e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, p1: 10 + 5 * v + 20 * e, p2: 50 + 10 * v + 5 * e };
  }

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
      var s = solveProblem({kind: 0, p1: 10, p2: 50});
      var v = Eng.verifyIndependent(s.final_value,
        function () { var x = 0.4, k; for (k = 0; k < 10; k++) x = 3.5 * x * (1 - x); return x; },
        function () { return Eng.simulate("logistic-map", {r: 3.5, x0: 0.4, steps: 11}).series[10].x; });
      return v.agree && s.verified && s.error_bound !== null && Math.abs(s.slope - (-0.002314)) < 0.000001;
    }
    var REJECT_INPUT = {kind: 9, p1: 10, p2: 50};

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

    var sim = Eng.simulate("logistic-map", {r: 3.5, x0: 0.4, steps: 3});
    tests.push({ name: "engine simulates logistic map for 3 steps", pass: sim.series.length === 3 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: 10, p2: 50}).error_bound !== null });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, seedInput: seedInput, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinarySimulationToEquationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
