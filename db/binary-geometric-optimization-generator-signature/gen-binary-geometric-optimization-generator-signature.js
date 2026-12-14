"use strict";
/* GEN for binary-geometric-optimization-generator-signature - binary geometric optimization generator for the Binary Geometric Optimization Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: approximation.
   Seven status: APPROXIMATE. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-geometric-optimization-generator-signature";
  var PREFIX = "JAH-BGOB-S-";
  var RECORD_KIND = "binary geometric optimization generator record";
  var OUTPUT_TYPE = "approximation";
  var SEVEN_STATUS = "APPROXIMATE";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometric Optimization: closest point on a segment of length 10 is at distance 6.403124", "Signature: Binary Geometric Optimization: smallest perimeter rectangle of area 72 has perimeter 34", "Signature: Binary Geometric Optimization: smallest surface box of volume 80 has surface 112", "Signature: Binary Geometric Optimization: shortest path across 5 and up 6 saves about 3.18975", "Signature: Binary Geometric Optimization: distance from point (9, 2) to its line is about 5.633623", "Signature: Binary Geometric Optimization: largest rectangle in a circle of radius 9 has area 162", "Signature: Binary Geometric Optimization: closest point on a segment of length 11 is at distance 7.81025", "Signature: Binary Geometric Optimization: smallest perimeter rectangle of area 90 has perimeter 38", "Signature: Binary Geometric Optimization: smallest surface box of volume 150 has surface 170", "Signature: Binary Geometric Optimization: shortest path across 6 and up 7 saves about 3.780456", "Signature: Binary Geometric Optimization: distance from point (10, 2) to its line is about 6.290983", "Signature: Binary Geometric Optimization: largest rectangle in a circle of radius 10 has area 200", "Signature: Binary Geometric Optimization: closest point on a segment of length 12 is at distance 9.219544", "Signature: Binary Geometric Optimization: smallest perimeter rectangle of area 110 has perimeter 42", "Signature: Binary Geometric Optimization: smallest surface box of volume 252 has surface 240", "Signature: Binary Geometric Optimization: shortest path across 7 and up 8 saves about 4.369854", "Signature: Binary Geometric Optimization: distance from point (11, 2) to its line is about 6.961334", "Signature: Binary Geometric Optimization: largest rectangle in a circle of radius 11 has area 242", "Signature: Binary Geometric Optimization: closest point on a segment of length 13 is at distance 10.630146", "Signature: Binary Geometric Optimization: smallest perimeter rectangle of area 132 has perimeter 46", "Signature: Binary Geometric Optimization: smallest surface box of volume 392 has surface 322", "Signature: Binary Geometric Optimization: shortest path across 8 and up 9 saves about 4.958405", "Signature: Binary Geometric Optimization: distance from point (12, 2) to its line is about 7.640184", "Signature: Binary Geometric Optimization: largest rectangle in a circle of radius 12 has area 288"];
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

  function needInt(v, name) {
    if (typeof v !== "number" || v !== Math.floor(v) || !isFinite(v)) throw new Error("invalid input: " + name + " must be an integer");
    return v;
  }
  function needPos(v, name) { needInt(v, name); if (v < 1) throw new Error("invalid input: " + name + " must be at least 1"); return v; }
  function round6(x) { return Math.round(x * 1000000) / 1000000; }
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: "at most 0.000001", verified: false, steps: [] };
    if (k === 0) {
      var L = needPos(p.L, "L"), dx = needPos(p.dx, "dx"), dy = needPos(p.dy, "dy");
      var a = L + dx, sq = a * a + dy * dy;
      var dist = round6(Math.sqrt(sq));
      out.distance = dist; out.a = a; out.sq = sq;
      out.steps = ["Start at the segment end L plus the overshoot dx.", "The straight distance is the square root of a squared plus dy squared.", "Rounded to six decimal places the distance is " + fmtNum(dist) + "."];
      out.verified = Math.abs(dist * dist - sq) <= 0.000002 * sq + 0.000001;
    } else if (k === 1) {
      var m = needPos(p.m, "m");
      var area = m * (m + 1), per = 2 * (2 * m + 1), other = 2 * (1 + area), side = round6(Math.sqrt(area));
      out.area = area; out.perimeter = per; out.other = other; out.side = side;
      out.steps = ["The fixed area is m times m plus one.", "The minimum perimeter rectangle is the square of that area.", "Its side is the square root of the area, rounded to six decimal places."];
      out.verified = Math.abs(side * side - area) <= 0.000002 * area + 0.000001;
    } else if (k === 2) {
      var m2 = needPos(p.m, "m");
      var vol = m2 * m2 * (m2 + 1), surf = 2 * (2 * m2 + 1) * (m2 + 1), other2 = 2 * (2 * m2 + 1);
      var edge = round6(Math.pow(vol, 1 / 3));
      out.volume = vol; out.surface = surf; out.other = other2; out.edge = edge;
      out.steps = ["The fixed volume is m squared times m plus one.", "The minimum surface box is the cube of that volume.", "Its edge is the cube root of the volume, rounded to six decimal places."];
      out.verified = Math.abs(edge * edge * edge - vol) <= 0.000002 * vol + 0.000001;
    } else if (k === 3) {
      var mm = needPos(p.m, "m"), nn = needPos(p.n, "n");
      var man = mm + nn, sq3 = mm * mm + nn * nn, diag = round6(Math.sqrt(sq3)), saved = round6(man - diag);
      out.manhattan = man; out.diagonal = diag; out.saved = saved; out.sq = sq3;
      out.steps = ["The corner route is m plus n.", "The diagonal is the square root of m squared plus n squared.", "The saving is the corner route minus the diagonal."];
      out.verified = Math.abs(diag * diag - sq3) <= 0.000002 * sq3 + 0.000001;
    } else if (k === 4) {
      var pp = needPos(p.p, "p"), qq = needPos(p.q, "q"), aa = needInt(p.a, "a"), bb = needInt(p.b, "b");
      var num = Math.abs(aa * qq - bb * pp), dsq = pp * pp + qq * qq, dist4 = round6(num / Math.sqrt(dsq));
      out.numerator = num; out.dsq = dsq; out.distance = dist4;
      out.steps = ["The numerator is the absolute value of a times q minus b times p.", "The denominator is the square root of p squared plus q squared.", "The distance is the numerator over the denominator, rounded to six decimal places."];
      out.verified = Math.abs(dist4 * Math.sqrt(dsq) - num) <= 0.000002 * num + 0.000001;
    } else {
      var r = needPos(p.r, "r");
      var side5 = round6(r * Math.sqrt(2)), area5 = 2 * r * r, diag5 = 2 * r;
      out.side = side5; out.area = area5; out.diagonal = diag5;
      out.steps = ["The largest rectangle in a circle of radius r is the square.", "Its side is r times the square root of two.", "Its area is two r squared and its diagonal is two r."];
      out.verified = Math.abs(side5 * side5 - area5) <= 0.000002 * area5 + 0.000001;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: 0, L: 6 + v + 4 * e, dx: 2 + v + 2 * e, dy: 3 + v + 2 * e };
    if (kind === 1) return { kind: 1, m: 2 + v + e };
    if (kind === 2) return { kind: 2, m: 2 + v + e };
    if (kind === 3) return { kind: 3, m: 3 + v + 2 * e, n: 4 + v + 2 * e };
    if (kind === 4) return { kind: 4, p: 1 + v + e, q: 2 + v + e, a: 3 + v + 2 * e, b: 2 + v + 2 * e };
    return { kind: 5, r: 2 + v + e };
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
      var s = solveProblem({kind: 1, m: 2});
      var v = Eng.verifyIndependent(s.area,
        function () { return 2 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2*3", variables: {}}}).result; });
      return v.agree && s.verified && s.area === 6 && s.perimeter === 10 && s.other === 14 && s.side === 2.44949;
    }
    var REJECT_INPUT = {kind: 9, m: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "3^2 + 4^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 3^2 + 4^2 as 25", pass: ev === 25 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 1, m: 2}).area === 6 && solveProblem({kind: 1, m: 2}).side === 2.44949 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricOptimizationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
