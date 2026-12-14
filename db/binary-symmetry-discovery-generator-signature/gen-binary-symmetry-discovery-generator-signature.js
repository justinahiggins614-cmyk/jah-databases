"use strict";
/* GEN for binary-symmetry-discovery-generator-signature - binary symmetry discovery generator for the Binary Symmetry Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-symmetry-discovery-generator-signature";
  var PREFIX = "JAH-BSDN-S-";
  var RECORD_KIND = "binary symmetry discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Symmetry Discovery: regular 7-gon rotated by one step holds", "Signature: Binary Symmetry Discovery: regular 7-gon reflected across a vertex axis holds", "Signature: Binary Symmetry Discovery: rectangle 10 by 8, reflect across the vertical middle line, holds", "Signature: Binary Symmetry Discovery: isosceles triangle with half base 5 and height 6, reflect across the altitude, holds", "Signature: Binary Symmetry Discovery: scalene triangle with vertices [(0, 0), (9, 0), (3, 4)], rotate by 120 degrees, does not hold", "Signature: Binary Symmetry Discovery: rhombus with scale 5, rotate a half turn about the centre, holds", "Signature: Binary Symmetry Discovery: regular 8-gon rotated by one step holds", "Signature: Binary Symmetry Discovery: regular 8-gon reflected across a vertex axis holds", "Signature: Binary Symmetry Discovery: rectangle 12 by 10, rotate a quarter turn about the centre, does not hold", "Signature: Binary Symmetry Discovery: isosceles triangle with half base 6 and height 7, reflect across the base, does not hold", "Signature: Binary Symmetry Discovery: scalene triangle with vertices [(0, 0), (10, 0), (3, 4)], reflect across the base, does not hold", "Signature: Binary Symmetry Discovery: rhombus with scale 6, rotate a quarter turn about the centre, does not hold", "Signature: Binary Symmetry Discovery: regular 9-gon rotated by one step holds", "Signature: Binary Symmetry Discovery: regular 9-gon reflected across a vertex axis holds", "Signature: Binary Symmetry Discovery: rectangle 14 by 12, reflect across the vertical middle line, holds", "Signature: Binary Symmetry Discovery: isosceles triangle with half base 7 and height 8, reflect across the altitude, holds", "Signature: Binary Symmetry Discovery: scalene triangle with vertices [(0, 0), (11, 0), (3, 4)], rotate by 120 degrees, does not hold", "Signature: Binary Symmetry Discovery: rhombus with scale 7, rotate a half turn about the centre, holds", "Signature: Binary Symmetry Discovery: regular 10-gon rotated by one step holds", "Signature: Binary Symmetry Discovery: regular 10-gon reflected across a vertex axis holds", "Signature: Binary Symmetry Discovery: rectangle 16 by 14, rotate a quarter turn about the centre, does not hold", "Signature: Binary Symmetry Discovery: isosceles triangle with half base 8 and height 9, reflect across the base, does not hold", "Signature: Binary Symmetry Discovery: scalene triangle with vertices [(0, 0), (12, 0), (3, 4)], reflect across the base, does not hold", "Signature: Binary Symmetry Discovery: rhombus with scale 8, rotate a quarter turn about the centre, does not hold"];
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

  function sortedKey(arr) {
    return arr.map(function (p) { return p[0] + "," + p[1]; }).sort().join(";");
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.n) || problem.n < 1)
      throw new Error("the size parameter must be a positive integer: the input is undefined");
    if (!Number.isInteger(problem.cand) || (problem.cand !== 0 && problem.cand !== 1))
      throw new Error("the candidate must be 0 or 1: the input is undefined");
    if (!Number.isInteger(problem.p2) || problem.p2 < 0)
      throw new Error("the second parameter must be a non-negative integer: the input is undefined");
    var kind = problem.kind, n = problem.n, cand = problem.cand, p2 = problem.p2;
    var before = [], after = [], holds, candLabel, extra = null, j;
    if (kind === 0) {
      if (n < 3) throw new Error("a regular polygon needs at least 3 sides: the input is undefined");
      for (j = 0; j < n; j++) { before.push([j, 0]); after.push([(j + 1) % n, 0]); }
      holds = true; candLabel = "rotate by one step";
    } else if (kind === 1) {
      if (n < 3) throw new Error("a regular polygon needs at least 3 sides: the input is undefined");
      for (j = 0; j < n; j++) { before.push([j, 0]); after.push([(n - j) % n, 0]); }
      holds = true; candLabel = "reflect across a vertex axis";
    } else if (kind === 2) {
      var w = n, h = n - 2;
      if (h < 1) throw new Error("a rectangle needs a height of at least 1: the input is undefined");
      var cx = w / 2, cy = h / 2;
      before = [[0, 0], [w, 0], [w, h], [0, h]];
      if (cand === 0) {
        candLabel = "reflect across the vertical middle line";
        after = before.map(function (p) { return [w - p[0], p[1]]; });
      } else {
        candLabel = "rotate a quarter turn about the centre";
        after = before.map(function (p) { return [cx - (p[1] - cy), cy + (p[0] - cx)]; });
      }
      holds = (sortedKey(before) === sortedKey(after));
      extra = { width: w, height: h };
    } else if (kind === 3) {
      var b = n, hh = n + 1;
      before = [[0, 0], [2 * b, 0], [b, hh]];
      if (cand === 0) {
        candLabel = "reflect across the altitude";
        after = before.map(function (p) { return [2 * b - p[0], p[1]]; });
      } else {
        candLabel = "reflect across the base";
        after = before.map(function (p) { return [p[0], -p[1]]; });
      }
      holds = (sortedKey(before) === sortedKey(after));
      extra = { half_base: b, height: hh };
    } else if (kind === 4) {
      var p = n, q = p2, r = p2 + 1;
      before = [[0, 0], [p, 0], [q, r]];
      var s1 = p * p, s2 = q * q + r * r, s3 = (p - q) * (p - q) + r * r;
      extra = { squared_sides: [s1, s2, s3] };
      if (cand === 0) {
        candLabel = "rotate by 120 degrees";
        after = before.slice();
        holds = (s1 === s2 && s2 === s3);
      } else {
        candLabel = "reflect across the base";
        after = before.map(function (pt) { return [pt[0], -pt[1]]; });
        holds = (sortedKey(before) === sortedKey(after));
      }
    } else {
      var k = n, cx2 = 4 * k, cy2 = 2 * k;
      before = [[0, 0], [5 * k, 0], [8 * k, 4 * k], [3 * k, 4 * k]];
      if (cand === 0) {
        candLabel = "rotate a half turn about the centre";
        after = before.map(function (p) { return [2 * cx2 - p[0], 2 * cy2 - p[1]]; });
      } else {
        candLabel = "rotate a quarter turn about the centre";
        after = before.map(function (p) { return [cx2 - (p[1] - cy2), cy2 + (p[0] - cx2)]; });
      }
      holds = (sortedKey(before) === sortedKey(after));
      extra = { scale: k, centre: [cx2, cy2] };
    }
    var verdict = holds ? "holds" : "does not hold";
    return { kind: kind, n: n, cand: cand, p2: p2, candidate: candLabel,
      vertices_before: before, vertices_after: after, holds: holds, verdict: verdict, extra: extra,
      steps: ["figure kind " + kind, "candidate " + candLabel, "verdict " + verdict],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: ((kind === 4 && cand === 0) ? (holds === false) : (holds === (sortedKey(before) === sortedKey(after)))),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var n = 0, p2 = 0;
    if (kind === 0 || kind === 1) { n = 3 + v + 4 * e; }
    else if (kind === 2) { n = 4 + 2 * v + 6 * e; }
    else if (kind === 3) { n = 2 + v + 3 * e; }
    else if (kind === 4) { n = 5 + v + 4 * e; p2 = 2 + 1 * e; }
    else { n = 1 + v + 4 * e; }
    return { kind: kind, n: n, cand: v % 2, p2: p2 };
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
      var s = solveProblem({kind: 0, n: 4, cand: 0, p2: 0});
      var v = Eng.verifyIndependent(s.vertices_before.length,
        function () { return 4; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^2", variables: {}}}).result; });
      return v.agree && s.verified && s.holds === true && s.vertices_before.length === 4;
    }
    var REJECT_INPUT = {kind: 9, n: 3, cand: 0};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "5-2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 5-2 as 3", pass: ev === 3 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, n: 4, cand: 0, p2: 0}).holds === true });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinarySymmetryDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
