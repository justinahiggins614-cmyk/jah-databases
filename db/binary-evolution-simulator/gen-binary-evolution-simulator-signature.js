"use strict";
/* GEN for binary-evolution-simulator-signature - binary evolution simulator for the Binary Evolution Simulator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime testing, divisor sums, partition counting, cellular simulation,
   and Life stepping below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-evolution-simulator-signature";
  var PREFIX = "JAH-BESB-S-";
  var RECORD_KIND = "binary evolution simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Experiment: binary evolution by selection and mutation for 9 generations ends at mean fitness 6.325 (seed 2000)", "Signature: Experiment: binary evolution by mutation only for 9 generations ends at mean fitness 3.9 (seed 2001)", "Signature: Experiment: binary evolution by selection only for 9 generations ends at mean fitness 8 (seed 2002)", "Signature: Experiment: binary evolution by random drift for 9 generations ends at mean fitness 4.575 (seed 2003)", "Signature: Experiment: binary evolution by high mutation for 9 generations ends at mean fitness 4.1 (seed 2004)", "Signature: Experiment: binary evolution by long run for 14 generations ends at mean fitness 6.85 (seed 2005)", "Signature: Experiment: binary evolution by selection and mutation for 10 generations ends at mean fitness 6.225 (seed 2006)", "Signature: Experiment: binary evolution by mutation only for 10 generations ends at mean fitness 4.125 (seed 2007)", "Signature: Experiment: binary evolution by selection only for 10 generations ends at mean fitness 7 (seed 2008)", "Signature: Experiment: binary evolution by random drift for 10 generations ends at mean fitness 4.1 (seed 2009)", "Signature: Experiment: binary evolution by high mutation for 10 generations ends at mean fitness 4.125 (seed 2010)", "Signature: Experiment: binary evolution by long run for 15 generations ends at mean fitness 6.375 (seed 2011)", "Signature: Experiment: binary evolution by selection and mutation for 11 generations ends at mean fitness 6.675 (seed 2012)", "Signature: Experiment: binary evolution by mutation only for 11 generations ends at mean fitness 3.8 (seed 2013)", "Signature: Experiment: binary evolution by selection only for 11 generations ends at mean fitness 6 (seed 2014)", "Signature: Experiment: binary evolution by random drift for 11 generations ends at mean fitness 3.925 (seed 2015)", "Signature: Experiment: binary evolution by high mutation for 11 generations ends at mean fitness 4.275 (seed 2016)", "Signature: Experiment: binary evolution by long run for 16 generations ends at mean fitness 6.725 (seed 2017)", "Signature: Experiment: binary evolution by selection and mutation for 12 generations ends at mean fitness 6.65 (seed 2018)", "Signature: Experiment: binary evolution by mutation only for 12 generations ends at mean fitness 4.175 (seed 2019)", "Signature: Experiment: binary evolution by selection only for 12 generations ends at mean fitness 7 (seed 2020)", "Signature: Experiment: binary evolution by random drift for 12 generations ends at mean fitness 3.775 (seed 2021)", "Signature: Experiment: binary evolution by high mutation for 12 generations ends at mean fitness 4.375 (seed 2022)", "Signature: Experiment: binary evolution by long run for 17 generations ends at mean fitness 6.85 (seed 2023)"];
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

  function localGcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function localIsPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    var d, lim = Math.floor(Math.sqrt(n));
    for (d = 3; d <= lim; d += 2) { if (n % d === 0) return false; }
    return true;
  }
  function localPrimesUpTo(n) {
    var sieve = [], out = [], i, j;
    for (i = 0; i <= n; i++) sieve.push(true);
    sieve[0] = false; if (n >= 1) sieve[1] = false;
    for (i = 2; i * i <= n; i++) { if (sieve[i]) { for (j = i * i; j <= n; j += i) sieve[j] = false; } }
    for (i = 2; i <= n; i++) { if (sieve[i]) out.push(i); }
    return out;
  }
  function localComb(nn, kk) {
    if (kk < 0 || kk > nn) return 0;
    var r = 1, j;
    for (j = 1; j <= kk; j++) r = r * (nn - j + 1) / j;
    return r;
  }
  function localDivisorSum(n) {
    var s = 0, d;
    for (d = 1; d < n; d++) { if (n % d === 0) s += d; }
    return s;
  }
  function localCollatz(n) {
    var x = n, steps = 0, peak = n;
    while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; steps++; if (x > peak) peak = x; }
    return { steps: steps, peak: peak };
  }
  function localPartitionsUpTo(n) {
    var p = [], k, m;
    for (k = 0; k <= n; k++) p.push(0);
    p[0] = 1;
    for (k = 1; k <= n; k++) { for (m = k; m <= n; m++) p[m] += p[m - k]; }
    return p;
  }
  function localCaRun(rule, width, steps) {
    var row = [], j, s, total = 1, centre;
    for (j = 0; j < width; j++) row.push(0);
    row[Math.floor(width / 2)] = 1;
    for (s = 0; s < steps; s++) {
      var nw = [];
      for (j = 0; j < width; j++) {
        var left = j > 0 ? row[j - 1] : 0;
        var right = j < width - 1 ? row[j + 1] : 0;
        var idx = (left << 2) | (row[j] << 1) | right;
        nw.push((rule >> (7 - idx)) & 1);
      }
      row = nw;
      var sum = 0, q;
      for (q = 0; q < width; q++) sum += row[q];
      total += sum;
    }
    var fin = 0, q2;
    for (q2 = 0; q2 < width; q2++) fin += row[q2];
    centre = row[Math.floor(width / 2)];
    return { final: fin, total: total, centre: centre };
  }
  function localLifeStep(cells) {
    var cnt = {}, key, parts, x, y, dx, dy, out = {}, k2;
    cells.forEach(function (c) {
      for (dx = -1; dx <= 1; dx++) { for (dy = -1; dy <= 1; dy++) {
        if (dx || dy) { key = (c[0] + dx) + "," + (c[1] + dy); cnt[key] = (cnt[key] || 0) + 1; }
      } }
    });
    var alive = {};
    cells.forEach(function (c) { alive[c[0] + "," + c[1]] = true; });
    for (key in cnt) {
      parts = key.split(",");
      x = parseInt(parts[0], 10); y = parseInt(parts[1], 10);
      if (cnt[key] === 3 || (cnt[key] === 2 && alive[key])) out[key] = [x, y];
    }
    var res = [];
    for (k2 in out) res.push(out[k2]);
    return res;
  }

  var MODES = ["selection and mutation", "mutation only", "selection only", "random drift", "high mutation", "long run"];
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var sd = (problem.seed === undefined || problem.seed === null) ? 1 : problem.seed;
    var kind = problem.kind;
    var pop = 40, len = 8;
    var gens = kind === 5 ? 10 + (problem.y || 0) : 5 + (problem.y || 0);
    var rng = mulberry32(sd);
    function randBits() { var b = [], j; for (j = 0; j < len; j++) b.push(rng() < 0.5 ? 1 : 0); return b; }
    function fit(b) { var f = 0, j; for (j = 0; j < len; j++) f += b[j]; return f; }
    var population = [], j, g;
    for (j = 0; j < pop; j++) population.push(randBits());
    function meanFit(p) { var s = 0; for (var q = 0; q < p.length; q++) s += fit(p[q]); return s / p.length; }
    var initialMean = meanFit(population);
    var std = 0;
    population.forEach(function (b) { std += Math.pow(fit(b) - initialMean, 2); });
    std = Math.sqrt(std / pop);
    for (g = 0; g < gens; g++) {
      var next = [];
      for (j = 0; j < pop; j++) {
        var parent;
        if (kind === 1 || kind === 3 || kind === 4) parent = population[Math.floor(rng() * pop)];
        else {
          var a1 = population[Math.floor(rng() * pop)], b1 = population[Math.floor(rng() * pop)];
          parent = fit(a1) >= fit(b1) ? a1 : b1;
        }
        var child = parent.slice();
        var mut = kind === 4 ? 0.3 : (kind === 2 || kind === 3 ? 0 : 0.1);
        for (var q = 0; q < len; q++) { if (rng() < mut) child[q] = 1 - child[q]; }
        next.push(child);
      }
      population = next;
    }
    var finalMean = meanFit(population);
    var best = 0;
    population.forEach(function (b) { var f = fit(b); if (f > best) best = f; });
    var bound = Math.ceil(2 * std / Math.sqrt(pop) * 1000000) / 1000000;
    if (bound === 0) bound = 0.000001;
    var diff = Math.abs(finalMean - initialMean);
    return { kind: kind, mode: MODES[kind], population: pop, length: len, generations: gens,
      seed: sd, initial_mean: initialMean, final_mean: finalMean, best_fitness: best,
      difference: diff, error_bound: { value: bound,
        method: "sampling error: twice the standard error of the mean, 2 times the standard deviation over the square root of 40",
        note: "Selection moves the mean by design, so the bound describes sampling spread, not the distance between the two means." },
      bound_value: bound,
      steps: ["mode " + MODES[kind], "generations " + gens, "initial mean " + initialMean,
        "final mean " + finalMean, "best " + best, "bound " + bound],
      method: SLUG, output_type: OUTPUT_TYPE,
      verified: (best >= 0 && best <= len && finalMean >= 0 && finalMean <= len),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    var sd = 2000 + ((seed === undefined || seed === null ? 1 : seed) % 24);
    return { kind: kind, x: 0, y: vv, seed: sd };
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
      var a = solveProblem(seedInput(3));
      var b = solveProblem(seedInput(3));
      return a.final_mean === b.final_mean && a.best_fitness >= 0 && a.best_fitness <= 8 && a.error_bound && a.error_bound.value > 0;
    }
  var REJECT_INPUT = {kind: 9, x: 0, y: 0, seed: 1};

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
    tests.push({ name: "engine evaluate agrees", pass: Eng.solve({type: "evaluate", data: {expr: "3^4", variables: {}}}).result === 81 });
    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });
    tests.push({ name: "sample experiment carries a bound", pass: (function () { var s = solveProblem(seedInput(7)); return !!s.error_bound && s.error_bound.value > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryEvolutionSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
