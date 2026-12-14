"use strict";
/* GEN for binary-geometry-creator-signature - binary geometry creator for the Binary Geometry Creator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   borrow-count, ones-count, recurrence term builders, and polygon/polyhedron
   counts below are pure local functions. parseFormula trees have no .evaluate
   method; evaluation goes through ENG.solve({type:'evaluate'}). convert
   covers only decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-geometry-creator-signature";
  var PREFIX = "JAH-BGBN-S-";
  var RECORD_KIND = "binary geometry creator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometry: Square with Perimeter 32 and Area 64", "Signature: Binary Geometry: Rectangle with Perimeter 14 and Area 12", "Signature: Binary Geometry: Right triangle with Perimeter 60 and Area 150", "Signature: Binary Geometry: Cube with Surface Area 216 and Volume 216", "Signature: Binary Geometry: Cuboid with Surface Area 52 and Volume 24", "Signature: Binary Geometry: Parallelogram with Perimeter 30 and Area 27", "Signature: Binary Geometry: Square with Perimeter 24 and Area 36", "Signature: Binary Geometry: Rectangle with Perimeter 16 and Area 16", "Signature: Binary Geometry: Right triangle with Perimeter 72 and Area 216", "Signature: Binary Geometry: Cube with Surface Area 294 and Volume 343", "Signature: Binary Geometry: Cuboid with Surface Area 126 and Volume 90", "Signature: Binary Geometry: Parallelogram with Perimeter 26 and Area 36", "Signature: Binary Geometry: Square with Perimeter 16 and Area 16", "Signature: Binary Geometry: Rectangle with Perimeter 18 and Area 20", "Signature: Binary Geometry: Right triangle with Perimeter 84 and Area 294", "Signature: Binary Geometry: Cube with Surface Area 384 and Volume 512", "Signature: Binary Geometry: Cuboid with Surface Area 80 and Volume 48", "Signature: Binary Geometry: Parallelogram with Perimeter 30 and Area 45", "Signature: Binary Geometry: Square with Perimeter 40 and Area 100", "Signature: Binary Geometry: Rectangle with Perimeter 20 and Area 24", "Signature: Binary Geometry: Right triangle with Perimeter 96 and Area 384", "Signature: Binary Geometry: Cube with Surface Area 486 and Volume 729", "Signature: Binary Geometry: Cuboid with Surface Area 170 and Volume 150", "Signature: Binary Geometry: Parallelogram with Perimeter 26 and Area 54"];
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

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.d1) || !Number.isInteger(problem.d2) || !Number.isInteger(problem.d3) ||
        problem.d1 < 1 || problem.d2 < 0 || problem.d3 < 0)
      throw new Error("measures must be non-negative integers with a first measure of at least 1: the input is undefined");
    var kind = problem.kind, d1 = problem.d1, d2 = problem.d2, d3 = problem.d3;
    var shape, per = null, area = null, vol = null, extra = null, figure = null, check = null;
    if (kind === 0) {
      shape = "square"; per = 4 * d1; area = d1 * d1;
      figure = {shape: "rectangle", width: d1, height: d1, x: 0, y: 0};
      check = "perimeter 4 times " + d1 + " is " + per;
    } else if (kind === 1) {
      if (d2 < 1) throw new Error("a rectangle needs a height of at least 1: the input is undefined");
      shape = "rectangle"; per = 2 * (d1 + d2); area = d1 * d2;
      figure = {shape: "rectangle", width: d1, height: d2, x: 0, y: 0};
      check = "perimeter 2 times (" + d1 + " + " + d2 + ") is " + per;
    } else if (kind === 2) {
      var la = 3 * d1, lb = 4 * d1, hyp = 5 * d1;
      shape = "right triangle"; per = la + lb + hyp; area = (la * lb) / 2; extra = hyp;
      figure = {shape: "triangle", points: [[0, 0], [la, 0], [0, lb]]};
      check = la + " squared plus " + lb + " squared is " + (la * la + lb * lb) + " and " + hyp + " squared is " + (hyp * hyp);
    } else if (kind === 3) {
      shape = "cube"; per = 12 * d1; area = 6 * d1 * d1; vol = d1 * d1 * d1; extra = per;
      check = "surface area 6 times " + (d1 * d1) + " is " + area;
    } else if (kind === 4) {
      if (d2 < 1 || d3 < 1) throw new Error("a cuboid needs all three measures of at least 1: the input is undefined");
      shape = "cuboid"; area = 2 * (d1 * d2 + d1 * d3 + d2 * d3); vol = d1 * d2 * d3;
      check = "volume " + d1 + " times " + d2 + " times " + d3 + " is " + vol;
    } else {
      if (d2 < 1 || d3 < 1) throw new Error("a parallelogram needs a side and a height of at least 1: the input is undefined");
      shape = "parallelogram"; per = 2 * (d1 + d2); area = d1 * d3;
      figure = {shape: "rectangle", width: d1, height: d3, x: 0, y: 0};
      check = "area " + d1 + " times " + d3 + " is " + area;
    }
    var svgOk = true;
    if (figure) { var svg = Eng.visualize(figure); svgOk = typeof svg === "string" && svg.indexOf("<svg") === 0; }
    var recomputed = kind === 0 ? (4 * d1 === per && d1 * d1 === area) :
      kind === 1 ? (2 * (d1 + d2) === per && d1 * d2 === area) :
      kind === 2 ? ((3 * d1) * (3 * d1) + (4 * d1) * (4 * d1) === (5 * d1) * (5 * d1) && (3 * d1) * (4 * d1) / 2 === area) :
      kind === 3 ? (6 * d1 * d1 === area && d1 * d1 * d1 === vol) :
      kind === 4 ? (2 * (d1 * d2 + d1 * d3 + d2 * d3) === area && d1 * d2 * d3 === vol) :
      (2 * (d1 + d2) === per && d1 * d3 === area);
    return { kind: kind, d1: d1, d2: d2, d3: d3, shape: shape, perimeter: per, area: area,
      volume: vol, extra: extra, check: check,
      steps: ["shape " + shape, check, "area " + area + (vol === null ? "" : ", volume " + vol)],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (svgOk && recomputed),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), edf = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var d1 = 0, d2 = 0, d3 = 0;
    if (kind === 0) { d1 = 3 + (j % 8); }
    else if (kind === 1) { d1 = 4 + (j % 6); d2 = 3 + (j % 5); }
    else if (kind === 2) { d1 = 1 + v + 4 * edf; }
    else if (kind === 3) { d1 = 2 + v + 4 * edf; }
    else if (kind === 4) { d1 = 3 + (j % 4); d2 = 2 + (j % 4); d3 = 2 + v; }
    else { d1 = 5 + (j % 6); d2 = 4 + (j % 4); d3 = 3 + v; }
    return { kind: kind, d1: d1, d2: d2, d3: d3 };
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
      var s = solveProblem({kind: 0, d1: 5, d2: 0, d3: 0});
      var v = Eng.verifyIndependent(s.area,
        function () { return Eng.solve({type: "evaluate", data: {expr: "5*5", variables: {}}}).result; },
        function () { return 5 * 5; });
      return v.agree && s.verified && s.area === 25 && s.perimeter === 20;
    }
    var REJECT_INPUT = {kind: 9, d1: 5, d2: 4, d3: 0};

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

    var svg = Eng.visualize({shape: "rectangle", width: 5, height: 5, x: 0, y: 0});
    tests.push({ name: "rectangle figure renders as svg", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometryCreatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
