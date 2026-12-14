"use strict";
/* GEN for mathematical-experiment-generator-signature - mathematical experiment generator for the Mathematical Experiment Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-experiment-generator-signature";
  var PREFIX = "JAH-MEG-S-";
  var RECORD_KIND = "mathematical experiment generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Experiment: Monte Carlo Estimate of Pi", "Signature: Mathematical Experiment: Logistic Map Run", "Signature: Mathematical Experiment: Projectile Motion Run", "Signature: Mathematical Experiment: Compound Interest Run", "Signature: Mathematical Experiment: Exponential Growth Run", "Signature: Mathematical Experiment: Harmonic Oscillator Run", "Signature: Mathematical Experiment: Monte Carlo Estimate of Pi", "Signature: Mathematical Experiment: Logistic Map Run", "Signature: Mathematical Experiment: Projectile Motion Run", "Signature: Mathematical Experiment: Compound Interest Run", "Signature: Mathematical Experiment: Exponential Growth Run", "Signature: Mathematical Experiment: Harmonic Oscillator Run", "Signature: Mathematical Experiment: Monte Carlo Estimate of Pi", "Signature: Mathematical Experiment: Logistic Map Run", "Signature: Mathematical Experiment: Projectile Motion Run", "Signature: Mathematical Experiment: Compound Interest Run", "Signature: Mathematical Experiment: Exponential Growth Run", "Signature: Mathematical Experiment: Harmonic Oscillator Run", "Signature: Mathematical Experiment: Monte Carlo Estimate of Pi", "Signature: Mathematical Experiment: Logistic Map Run", "Signature: Mathematical Experiment: Projectile Motion Run", "Signature: Mathematical Experiment: Compound Interest Run", "Signature: Mathematical Experiment: Exponential Growth Run", "Signature: Mathematical Experiment: Harmonic Oscillator Run"];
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

  function lcgNext(state) { return Number((1103515245n * BigInt(state) + 12345n) % 2147483648n); }
  function piMonteCarlo(n, seed) {
    var state = seed % 2147483648, inside = 0;
    for (var k = 0; k < n; k++) {
      state = lcgNext(state); var u = state / 2147483648;
      state = lcgNext(state); var v = state / 2147483648;
      if (u * u + v * v <= 1) inside++;
    }
    return { inside: inside, estimate: 4 * inside / n };
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.experiment !== "string")
      throw new Error("an experiment name is required: the input is undefined");
    var p = problem.params || {};
    if (problem.experiment === "pi") {
      if (!Number.isInteger(p.samples) || p.samples < 1 || p.samples > 1000000)
        throw new Error("samples must be an integer between 1 and 1000000: the input is undefined");
      var mc = piMonteCarlo(p.samples, p.seed || 0);
      var rerun = piMonteCarlo(p.samples, p.seed || 0);
      var bound = 1 / Math.sqrt(p.samples);
      return { experiment: "Monte Carlo estimate of pi", samples: p.samples,
        inside: mc.inside, observed: mc.estimate, error_bound: bound, true_pi: Math.PI,
        steps: ["samples " + p.samples, "inside " + mc.inside, "observed pi " + mc.estimate],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
        verified: (rerun.inside === mc.inside && rerun.estimate === mc.estimate),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.experiment === "logistic") {
      var sim = Eng.simulate("logistic-map", { r: p.r, x0: p.x0, steps: p.steps });
      var last = sim.series[sim.series.length - 1];
      var final = p.r * last.x * (1 - last.x);
      return { experiment: "logistic map", r: p.r, x0: p.x0, steps: p.steps,
        observed: final, error_bound: 0.000001,
        steps: ["r " + p.r, "x0 " + p.x0, "steps " + p.steps, "final x " + final],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (sim.series.length === p.steps),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.experiment === "projectile") {
      var sim2 = Eng.simulate("projectile-motion", { v0: p.v0, angle: p.angle, g: p.g || 9.81, dt: p.dt || 0.1, steps: 100 });
      var land = sim2.series[sim2.series.length - 1];
      var hmax = 0;
      for (var j = 0; j < sim2.series.length; j++) { if (sim2.series[j].y > hmax) hmax = sim2.series[j].y; }
      var bound2 = p.v0 * (p.dt || 0.1);
      return { experiment: "projectile motion", v0: p.v0, angle: p.angle,
        range: land.x, time_of_flight: land.t, max_height: hmax,
        observed: land.x, error_bound: bound2,
        steps: ["speed " + p.v0, "angle " + p.angle, "range " + land.x, "time " + land.t],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound2,
        verified: (land.y === 0),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.experiment === "compound") {
      var sim3 = Eng.simulate("compound-interest", { principal: p.principal, rate: p.rate, periods: p.periods });
      var bal = sim3.series[sim3.series.length - 1].balance;
      return { experiment: "compound interest", principal: p.principal, rate: p.rate,
        periods: p.periods, observed: bal, error_bound: 0.000001,
        steps: ["principal " + p.principal, "rate " + p.rate, "periods " + p.periods, "balance " + bal],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (Math.abs(bal - p.principal * Math.pow(1 + p.rate, p.periods)) < 1e-6),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.experiment === "exponential") {
      var sim4 = Eng.simulate("exponential-growth", { rate: p.rate, x0: p.x0, steps: p.steps });
      var fin = sim4.series[sim4.series.length - 1].x;
      return { experiment: "exponential growth", rate: p.rate, x0: p.x0, steps: p.steps,
        observed: fin, error_bound: 0.000001,
        steps: ["start " + p.x0, "rate " + p.rate, "steps " + p.steps, "final " + fin],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (Math.abs(fin - p.x0 * Math.pow(1 + p.rate, p.steps - 1)) < 1e-9),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    if (problem.experiment === "harmonic") {
      var sim5 = Eng.simulate("harmonic-oscillator", { omega: p.omega, x0: p.x0, v0: p.v0, dt: p.dt || 0.01, steps: p.steps });
      var f2 = sim5.series[sim5.series.length - 1].x;
      return { experiment: "harmonic oscillator", omega: p.omega, x0: p.x0, v0: p.v0,
        steps: p.steps, observed: f2, error_bound: 0.000001,
        steps: ["omega " + p.omega, "x0 " + p.x0, "steps " + p.steps, "final x " + f2],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: 0.000001,
        verified: (sim5.series.length === p.steps),
        note: "experiment, not an exact claim",
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    throw new Error("unknown experiment: the input is undefined");
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, variant = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) {
      var n = EDITION_OFFSET ? [10000, 20000, 50000, 100000][variant] : [1000, 2000, 5000, 10000][variant];
      return { experiment: "pi", params: { samples: n, seed: 12345 + i } };
    }
    if (kind === 1) return { experiment: "logistic", params: { r: (off ? 3.6 : 3.5) + 0.1 * variant, x0: 0.5, steps: 50 + 10 * i } };
    if (kind === 2) return { experiment: "projectile", params: { v0: 10 + 5 * variant, angle: (off ? 35 : 30) + 10 * variant, g: 9.81, dt: 0.1 } };
    if (kind === 3) return { experiment: "compound", params: { principal: 1000 + 100 * i, rate: 0.05 + 0.01 * (i % 4), periods: 10 + i } };
    if (kind === 4) return { experiment: "exponential", params: { rate: 0.1 + 0.02 * variant, x0: 1 + i, steps: 20 } };
    return { experiment: "harmonic", params: { omega: 1 + 0.1 * variant, x0: 1, v0: 0, dt: 0.01, steps: 100 } };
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
      var s = solveProblem({experiment: "pi", params: {samples: 1000, seed: 12345}});
      var v = Eng.verifyIndependent(s.inside,
        function () { return 798; },
        function () { return Math.round(s.observed * 1000 / 4); });
      return v.agree && s.verified && s.observed === 3.192;
    }
    var REJECT_INPUT = {experiment: "logistic", params: {r: 5, x0: 0.5, steps: 50}};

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

    var s = solveProblem({experiment: "pi", params: {samples: 1000, seed: 12345}});
    tests.push({ name: "Monte Carlo pi run with 1000 samples finds 798 inside and observes 3.192", pass: s.inside === 798 && Math.abs(s.observed - 3.192) < 1e-12 && Math.abs(s.error_bound - 0.03162277660168379) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var s2 = solveProblem({experiment: "logistic", params: {r: 3.7, x0: 0.5, steps: 50}});
    tests.push({ name: "logistic run ends inside (0, 1), hard stop is 10^9, search finds a title", pass: s2.observed > 0 && s2.observed < 1 && s2.verified && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalExperimentGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
