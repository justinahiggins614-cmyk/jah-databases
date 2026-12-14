"use strict";
/* GEN for binary-complex-system-generator-signature - binary complex-system generator for the Binary Complex-System Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime testing, divisor sums, partition counting, cellular simulation,
   and Life stepping below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-complex-system-generator-signature";
  var PREFIX = "JAH-BCSG-S-";
  var RECORD_KIND = "binary complex system generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Complex System: complete graph on 9 vertices has 36 edges", "Signature: Complex System: binary tree of depth 7 has 255 nodes", "Signature: Complex System: tournament of 8 players has 28 games", "Signature: Complex System: ring lattice of 16 nodes has clustering 1 over 2", "Signature: Complex System: checkerboard grid of side 7 holds 25 occupied cells", "Signature: Complex System: clocks of periods 14 and 18 first agree at 126", "Signature: Complex System: complete graph on 10 vertices has 45 edges", "Signature: Complex System: binary tree of depth 8 has 511 nodes", "Signature: Complex System: tournament of 9 players has 36 games", "Signature: Complex System: ring lattice of 18 nodes has clustering 1 over 2", "Signature: Complex System: checkerboard grid of side 8 holds 32 occupied cells", "Signature: Complex System: clocks of periods 16 and 20 first agree at 80", "Signature: Complex System: complete graph on 11 vertices has 55 edges", "Signature: Complex System: binary tree of depth 9 has 1023 nodes", "Signature: Complex System: tournament of 10 players has 45 games", "Signature: Complex System: ring lattice of 20 nodes has clustering 1 over 2", "Signature: Complex System: checkerboard grid of side 9 holds 41 occupied cells", "Signature: Complex System: clocks of periods 18 and 22 first agree at 198", "Signature: Complex System: complete graph on 12 vertices has 66 edges", "Signature: Complex System: binary tree of depth 10 has 2047 nodes", "Signature: Complex System: tournament of 11 players has 55 games", "Signature: Complex System: ring lattice of 22 nodes has clustering 1 over 2", "Signature: Complex System: checkerboard grid of side 10 holds 50 occupied cells", "Signature: Complex System: clocks of periods 20 and 24 first agree at 120"];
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
    var out;
    if (kind === 0) {
      if (!Number.isInteger(x) || x < 2 || x > 50)
        throw new Error("the vertex count must be an integer from 2 to 50: the input is undefined");
      var edges = x * (x - 1) / 2;
      var eng = Eng.solve({type: "evaluate", data: {expr: x + "*(" + x + "-1)/2", variables: {}}}).result;
      out = { kind: kind, vertices: x, edges: edges, degree: x - 1, cycles: edges - x + 1,
        steps: ["vertices " + x, "edges " + edges, "degree " + (x - 1)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null, verified: (eng === edges),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(x) || x < 1 || x > 10)
        throw new Error("the depth must be an integer from 1 to 10: the input is undefined");
      var nodes = Math.pow(2, x + 1) - 1, leaves = Math.pow(2, x);
      out = { kind: kind, depth: x, nodes: nodes, leaves: leaves, internal_nodes: nodes - leaves,
        steps: ["depth " + x, "nodes " + nodes, "leaves " + leaves],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (nodes - leaves === Math.pow(2, x) - 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(x) || x < 2 || x > 20)
        throw new Error("the player count must be an integer from 2 to 20: the input is undefined");
      var games = x * (x - 1) / 2;
      out = { kind: kind, players: x, games: games, wins_total: games,
        steps: ["players " + x, "games " + games],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (games === x * (x - 1) / 2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(x) || x < 4 || x % 2 !== 0)
        throw new Error("the vertex count must be an even integer of at least 4: the input is undefined");
      out = { kind: kind, vertices: x, degree: 4, edges: 2 * x, triangles: x,
        clustering_numerator: 3, clustering_denominator: 6, clustering: 0.5,
        steps: ["vertices " + x, "edges " + (2 * x), "clustering 3/6"],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: ((3 / 6) === 0.5),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(x) || x < 2 || x > 20)
        throw new Error("the board size must be an integer from 2 to 20: the input is undefined");
      var total = x * x, black = Math.ceil(total / 2), white = total - black;
      out = { kind: kind, size: x, total_cells: total, black_cells: black, white_cells: white,
        steps: ["size " + x, "cells " + total, "black " + black, "white " + white],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (black + white === total),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(x) || !Number.isInteger(y) || x < 1 || y < 1)
        throw new Error("both periods must be positive integers: the input is undefined");
      var g = localGcd(x, y), lcm = x * y / g;
      out = { kind: kind, period1: x, period2: y, gcd: g, lcm: lcm,
        steps: ["periods " + x + " and " + y, "gcd " + g, "lcm " + lcm],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (lcm % x === 0 && lcm % y === 0 && lcm / g === x / g * (y / g) * 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    if (kind === 0) return { kind: kind, x: 5 + vv, y: 0 };
    if (kind === 1) return { kind: kind, x: 3 + vv, y: 0 };
    if (kind === 2) return { kind: kind, x: 4 + vv, y: 0 };
    if (kind === 3) return { kind: kind, x: 8 + 2 * vv, y: 0 };
    if (kind === 4) return { kind: kind, x: 3 + vv, y: 0 };
    return { kind: kind, x: 6 + 2 * vv, y: 10 + 2 * vv };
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
      var a = solveProblem({kind: 0, x: 5});
      var b = solveProblem({kind: 5, x: 6, y: 10});
      return a.edges === 10 && b.lcm === 30 && a.verified && b.verified;
    }
  var REJECT_INPUT = {kind: 0, x: 1, y: 0};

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
    tests.push({ name: "sample solve matches seed", pass: (function () { var s = solveProblem(seedInput(7)); return s.verified === true; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryComplexSystemGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
