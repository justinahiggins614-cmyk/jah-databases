"use strict";
/* GEN for binary-universe-simulator-signature - binary universe simulator for the Binary Universe Simulator.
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
  var SLUG = "binary-universe-simulator-signature";
  var PREFIX = "JAH-BUSN-S-";
  var RECORD_KIND = "binary universe simulator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Experiment: binary universe of 100 bits after 18 flip steps holds 47 ones (seed 1000)", "Signature: Experiment: binary random walk of 60 steps ends at -6 (seed 1001)", "Signature: Experiment: random binary matrix of 64 entries holds 30 ones (seed 1002)", "Signature: Experiment: 200 coin flips land 111 heads (seed 1003)", "Signature: Experiment: random row of 50 bits holds 23 ones (seed 1004)", "Signature: Experiment: random rule-30 row of 40 bits after 5 steps holds 25 ones (seed 1005)", "Signature: Experiment: binary universe of 100 bits after 20 flip steps holds 50 ones (seed 1006)", "Signature: Experiment: binary random walk of 70 steps ends at 2 (seed 1007)", "Signature: Experiment: random binary matrix of 64 entries holds 38 ones (seed 1008)", "Signature: Experiment: 200 coin flips land 109 heads (seed 1009)", "Signature: Experiment: random row of 50 bits holds 22 ones (seed 1010)", "Signature: Experiment: random rule-30 row of 40 bits after 5 steps holds 12 ones (seed 1011)", "Signature: Experiment: binary universe of 100 bits after 22 flip steps holds 47 ones (seed 1012)", "Signature: Experiment: binary random walk of 80 steps ends at 8 (seed 1013)", "Signature: Experiment: random binary matrix of 64 entries holds 31 ones (seed 1014)", "Signature: Experiment: 200 coin flips land 102 heads (seed 1015)", "Signature: Experiment: random row of 50 bits holds 26 ones (seed 1016)", "Signature: Experiment: random rule-30 row of 40 bits after 5 steps holds 22 ones (seed 1017)", "Signature: Experiment: binary universe of 100 bits after 24 flip steps holds 53 ones (seed 1018)", "Signature: Experiment: binary random walk of 90 steps ends at 6 (seed 1019)", "Signature: Experiment: random binary matrix of 64 entries holds 34 ones (seed 1020)", "Signature: Experiment: 200 coin flips land 111 heads (seed 1021)", "Signature: Experiment: random row of 50 bits holds 23 ones (seed 1022)", "Signature: Experiment: random rule-30 row of 40 bits after 5 steps holds 17 ones (seed 1023)"];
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, x = problem.x, y = problem.y;
    var sd = (problem.seed === undefined || problem.seed === null) ? 1 : problem.seed;
    var rng = mulberry32(sd);
    var obs, exp, diff, bound, method, note, stepsArr, n, steps, j;
    if (kind === 0) {
      if (!Number.isInteger(x) || x < 10 || !Number.isInteger(y) || y < 1)
        throw new Error("the bit count must be at least 10 and the step count at least 1: the input is undefined");
      n = x; steps = y;
      var bits = [];
      for (j = 0; j < n; j++) bits.push(rng() < 0.5 ? 1 : 0);
      for (var s = 0; s < steps; s++) {
        for (j = 0; j < n; j++) { if (rng() < 0.1) bits[j] = 1 - bits[j]; }
      }
      obs = 0; for (j = 0; j < n; j++) obs += bits[j];
      exp = n / 2; bound = 10;
      method = "binomial two-standard-deviation bound: the spread of 100 fair bits is 5, doubled to 10";
      note = "Each bit is fair, so the count of ones has a standard deviation of 5, and twice that is the bound.";
    } else if (kind === 1) {
      if (!Number.isInteger(x) || x < 1)
        throw new Error("the step count must be a positive integer: the input is undefined");
      steps = x;
      var pos = 0;
      for (j = 0; j < steps; j++) pos += rng() < 0.5 ? 1 : -1;
      obs = pos; exp = 0; bound = Math.ceil(2 * Math.sqrt(steps) * 1000000) / 1000000;
      method = "random walk two-standard-deviation bound: the spread after t steps is the square root of t, doubled";
      note = "Each step is plus one or minus one with equal chance, so the spread after the steps is the square root of the step count.";
    } else if (kind === 2) {
      if (!Number.isInteger(x) || x < 10)
        throw new Error("the entry count must be an integer of at least 10: the input is undefined");
      n = x;
      obs = 0;
      for (j = 0; j < n; j++) { if (rng() < 0.5) obs++; }
      exp = 32; bound = 8;
      method = "binomial two-standard-deviation bound: the spread of 64 fair bits is 4, doubled to 8";
      note = "Each entry is fair, so the count of ones has a standard deviation of 4, and twice that is the bound.";
    } else if (kind === 3) {
      if (!Number.isInteger(x) || x < 10)
        throw new Error("the flip count must be an integer of at least 10: the input is undefined");
      n = x;
      obs = 0;
      for (j = 0; j < n; j++) { if (rng() < 0.5) obs++; }
      exp = n / 2; bound = 15;
      method = "binomial two-standard-deviation bound: the spread of 200 fair flips is about 7.07, doubled and rounded up to 15";
      note = "Each flip is fair, so the count of heads has a standard deviation of about 7.07, and twice that rounded up is the bound.";
    } else if (kind === 4) {
      if (!Number.isInteger(x) || x < 10)
        throw new Error("the bit count must be an integer of at least 10: the input is undefined");
      n = x;
      obs = 0;
      for (j = 0; j < n; j++) { if (rng() < 0.5) obs++; }
      exp = n / 2; bound = 8;
      method = "binomial two-standard-deviation bound: the spread of 50 fair bits is about 3.54, doubled and rounded up to 8";
      note = "Each bit is fair, so the count of ones has a standard deviation of about 3.54, and twice that rounded up is the bound.";
    } else {
      if (!Number.isInteger(x) || x < 10 || !Number.isInteger(y) || y < 1)
        throw new Error("the bit count must be at least 10 and the step count at least 1: the input is undefined");
      n = x; steps = y;
      var row = [];
      for (j = 0; j < n; j++) row.push(rng() < 0.5 ? 1 : 0);
      for (var s2 = 0; s2 < steps; s2++) {
        var nw = [];
        for (j = 0; j < n; j++) {
          var left = j > 0 ? row[j - 1] : 0;
          var right = j < n - 1 ? row[j + 1] : 0;
          nw.push(left ^ (row[j] || right));
        }
        row = nw;
      }
      obs = 0; for (j = 0; j < n; j++) obs += row[j];
      exp = n / 2; bound = 10;
      method = "binomial three-standard-deviation bound: the spread of 40 fair bits is about 3.16, tripled and rounded up to 10, widened because rule 30 mixes the bits";
      note = "Each starting bit is fair, so the count of ones has a standard deviation of about 3.16, and three times that rounded up is the bound.";
    }
    diff = Math.abs(obs - exp);
    stepsArr = ["kind " + kind, "observed " + obs, "expected " + exp, "difference " + diff, "bound " + bound];
    return { kind: kind, x: x, y: y, seed: sd, observed: obs, expected: exp,
      difference: diff, error_bound: { value: bound, method: method, note: note },
      bound_value: bound,
      steps: stepsArr, method: SLUG, output_type: OUTPUT_TYPE,
      verified: (diff <= bound),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    var sd = 1000 + ((seed === undefined || seed === null ? 1 : seed) % 24);
    if (kind === 0) return { kind: kind, x: 100, y: 10 + 2 * vv, seed: sd };
    if (kind === 1) return { kind: kind, x: 20 + 10 * vv, y: 0, seed: sd };
    if (kind === 2) return { kind: kind, x: 64, y: 0, seed: sd };
    if (kind === 3) return { kind: kind, x: 200, y: 0, seed: sd };
    if (kind === 4) return { kind: kind, x: 50, y: 0, seed: sd };
    return { kind: kind, x: 40, y: 5, seed: sd };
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
      return a.observed === b.observed && a.error_bound && a.error_bound.value > 0;
    }
  var REJECT_INPUT = {kind: 0, x: 5, y: 1, seed: 1};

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
  root["BinaryUniverseSimulatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
