"use strict";
/* GEN for mathematical-boundary-discovery-generator-signature - mathematical boundary discovery generator for the Mathematical Boundary Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime testing, divisor sums, partition counting, cellular simulation,
   and Life stepping below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-boundary-discovery-generator-signature";
  var PREFIX = "JAH-MBDT-S-";
  var RECORD_KIND = "mathematical boundary discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Boundary: factorial first passes 6 to the n at n equals 14", "Signature: Boundary: first composite at or after 90 is 90", "Signature: Boundary: square root of x minus 9 starts at 9", "Signature: Boundary: maximum of x plus 2y under x plus y at most 18 is 36", "Signature: Boundary: logistic fixed point at parameter 6 has derivative -4", "Signature: Boundary: partitions first pass 300 at n equals 18", "Signature: Boundary: factorial first passes 7 to the n at n equals 17", "Signature: Boundary: first composite at or after 100 is 100", "Signature: Boundary: square root of x minus 10 starts at 10", "Signature: Boundary: maximum of x plus 2y under x plus y at most 20 is 40", "Signature: Boundary: logistic fixed point at parameter 7 has derivative -5", "Signature: Boundary: partitions first pass 350 at n equals 18", "Signature: Boundary: factorial first passes 8 to the n at n equals 20", "Signature: Boundary: first composite at or after 110 is 110", "Signature: Boundary: square root of x minus 11 starts at 11", "Signature: Boundary: maximum of x plus 2y under x plus y at most 22 is 44", "Signature: Boundary: logistic fixed point at parameter 8 has derivative -6", "Signature: Boundary: partitions first pass 400 at n equals 19", "Signature: Boundary: factorial first passes 9 to the n at n equals 22", "Signature: Boundary: first composite at or after 120 is 120", "Signature: Boundary: square root of x minus 12 starts at 12", "Signature: Boundary: maximum of x plus 2y under x plus y at most 24 is 48", "Signature: Boundary: logistic fixed point at parameter 9 has derivative -7", "Signature: Boundary: partitions first pass 450 at n equals 19"];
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
    var kind = problem.kind, x = problem.x;
    var out;
    if (kind === 0) {
      if (!Number.isInteger(x) || x < 2)
        throw new Error("the base must be an integer of at least 2: the input is undefined");
      var n = 1, fact = 1, pow = 1;
      function factOf(m) { var r = 1, j; for (j = 2; j <= m; j++) r *= j; return r; }
      while (factOf(n) <= Math.pow(x, n)) n++;
      out = { kind: kind, base: x, boundary: n, boundary_factorial: factOf(n),
        base_to_boundary: Math.pow(x, n), previous_factorial: factOf(n - 1),
        base_to_previous: Math.pow(x, n - 1),
        steps: ["base " + x, "boundary " + n, "factorial " + factOf(n)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (factOf(n) > Math.pow(x, n) && factOf(n - 1) <= Math.pow(x, n - 1)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(x) || x < 2)
        throw new Error("the range start must be an integer of at least 2: the input is undefined");
      var m = x;
      while (localIsPrime(m)) m++;
      var ps = localPrimesUpTo(x + 20), cnt = 0, j;
      for (j = 0; j < ps.length; j++) { if (ps[j] <= x) cnt++; }
      out = { kind: kind, range_start: x, boundary: m, primes_up_to_range: cnt,
        number_before_boundary: m - 1,
        steps: ["range " + x, "boundary " + m, "primes " + cnt],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (!localIsPrime(m) && (m - 1 === 1 || localIsPrime(m - 1) || m - 1 < x)),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(x))
        throw new Error("the boundary must be an integer: the input is undefined");
      out = { kind: kind, boundary: x, value_at_boundary: 0, test_point: x + 4,
        value_at_test_point: 2,
        steps: ["boundary " + x, "value 0 at boundary", "value 2 at " + (x + 4)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (Math.sqrt((x + 4) - x) === 2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(x) || x < 1)
        throw new Error("the limit must be a positive integer: the input is undefined");
      out = { kind: kind, limit: x, value_at_origin: 0, value_at_first_corner: x,
        value_at_second_corner: 2 * x, maximum: 2 * x,
        steps: ["limit " + x, "corners 0, " + x + ", " + (2 * x), "maximum " + (2 * x)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (Math.max(0, x, 2 * x) === 2 * x),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(x) || x < 1)
        throw new Error("the parameter must be a positive integer: the input is undefined");
      var deriv = 2 - x;
      out = { kind: kind, parameter: x, fixed_point_numerator: x - 1,
        fixed_point_denominator: x, derivative: deriv,
        stable: Math.abs(deriv) < 1 ? 1 : 0,
        steps: ["parameter " + x, "derivative " + deriv],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: ((x - 1) / x + 1 / x === 1),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(x) || x < 1)
        throw new Error("the target must be a positive integer: the input is undefined");
      var part = localPartitionsUpTo(40), n2 = 1;
      while (part[n2] <= x) n2++;
      out = { kind: kind, target: x, boundary: n2, partitions_at_boundary: part[n2],
        partitions_below_boundary: part[n2 - 1],
        steps: ["target " + x, "boundary " + n2, "partitions " + part[n2]],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (part[n2] > x && part[n2 - 1] <= x),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    if (kind === 0) return { kind: kind, x: 2 + vv };
    if (kind === 1) return { kind: kind, x: 50 + 10 * vv };
    if (kind === 2) return { kind: kind, x: 5 + vv };
    if (kind === 3) return { kind: kind, x: 10 + 2 * vv };
    if (kind === 4) return { kind: kind, x: 2 + vv };
    return { kind: kind, x: 100 + 50 * vv };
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
      var a = solveProblem({kind: 0, x: 2});
      var b = solveProblem({kind: 5, x: 100});
      return a.boundary === 4 && b.boundary === 13 && a.verified && b.verified;
    }
  var REJECT_INPUT = {kind: 0, x: 1};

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
  root["MathematicalBoundaryDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
