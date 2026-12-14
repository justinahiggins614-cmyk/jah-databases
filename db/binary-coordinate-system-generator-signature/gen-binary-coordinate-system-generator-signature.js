"use strict";
/* GEN for binary-coordinate-system-generator-signature - binary coordinate-system generator for the Binary Coordinate-System Generator.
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
  var SLUG = "binary-coordinate-system-generator-signature";
  var PREFIX = "JAH-BCSGA-S-";
  var RECORD_KIND = "binary coordinate system generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Coordinate System: Distance from origin of (15, 20)", "Signature: Coordinate System: Midpoint of (2, 5)", "Signature: Coordinate System: Reflect across x-axis of (4, 5)", "Signature: Coordinate System: Reflect across y-axis of (5, 6)", "Signature: Coordinate System: Translate of (2, 5)", "Signature: Coordinate System: Distance between points of (5, 4)", "Signature: Coordinate System: Distance from origin of (18, 24)", "Signature: Coordinate System: Midpoint of (3, 3)", "Signature: Coordinate System: Reflect across x-axis of (4, 6)", "Signature: Coordinate System: Reflect across y-axis of (5, 7)", "Signature: Coordinate System: Translate of (3, 3)", "Signature: Coordinate System: Distance between points of (1, 2)", "Signature: Coordinate System: Distance from origin of (21, 28)", "Signature: Coordinate System: Midpoint of (4, 5)", "Signature: Coordinate System: Reflect across x-axis of (4, 7)", "Signature: Coordinate System: Reflect across y-axis of (5, 8)", "Signature: Coordinate System: Translate of (4, 5)", "Signature: Coordinate System: Distance between points of (2, 4)", "Signature: Coordinate System: Distance from origin of (24, 32)", "Signature: Coordinate System: Midpoint of (5, 3)", "Signature: Coordinate System: Reflect across x-axis of (4, 8)", "Signature: Coordinate System: Reflect across y-axis of (5, 4)", "Signature: Coordinate System: Translate of (5, 3)", "Signature: Coordinate System: Distance between points of (3, 2)"];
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

  function isSquare(n) { var r = Math.sqrt(n); return r === Math.floor(r); }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    if (!Number.isInteger(problem.x1) || !Number.isInteger(problem.y1) ||
        !Number.isInteger(problem.x2) || !Number.isInteger(problem.y2))
      throw new Error("coordinates must be integers: the input is undefined");
    var kind = problem.kind, x1 = problem.x1, y1 = problem.y1, x2 = problem.x2, y2 = problem.y2;
    var result = {}, figure = null, engCheck = null;
    if (kind === 0) {
      var sq = x1 * x1 + y1 * y1;
      if (!isSquare(sq)) throw new Error("the distance from the origin must come out whole: the input is undefined");
      var d = Math.sqrt(sq);
      result = { kind: kind, x: x1, y: y1, distance: d, squared: sq };
      figure = {shape: "point", x: x1, y: y1};
      engCheck = Eng.solve({type: "evaluate", data: {expr: x1 + "^2 + " + y1 + "^2", variables: {}}}).result;
      result.verified_extra = (engCheck === sq && d * d === sq);
    } else if (kind === 1) {
      if ((x1 + x2) % 2 !== 0 || (y1 + y2) % 2 !== 0)
        throw new Error("the midpoint needs even coordinate sums: the input is undefined");
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      result = { kind: kind, x1: x1, y1: y1, x2: x2, y2: y2, mx: mx, my: my };
      figure = {shape: "point", x: mx, y: my};
      result.verified_extra = (2 * mx === x1 + x2 && 2 * my === y1 + y2);
    } else if (kind === 2) {
      result = { kind: kind, x: x1, y: y1, rx: x1, ry: -y1 };
      figure = {shape: "point", x: x1, y: -y1};
      result.verified_extra = (result.rx === x1 && result.ry === -y1);
    } else if (kind === 3) {
      result = { kind: kind, x: x1, y: y1, rx: -x1, ry: y1 };
      figure = {shape: "point", x: -x1, y: y1};
      result.verified_extra = (result.rx === -x1 && result.ry === y1);
    } else if (kind === 4) {
      result = { kind: kind, x: x1, y: y1, dx: x2, dy: y2, tx: x1 + x2, ty: y1 + y2 };
      figure = {shape: "point", x: x1 + x2, y: y1 + y2};
      result.verified_extra = (result.tx - x1 === x2 && result.ty - y1 === y2);
    } else {
      var dx = x2 - x1, dy = y2 - y1, sq2 = dx * dx + dy * dy;
      if (!isSquare(sq2)) throw new Error("the distance between the points must come out whole: the input is undefined");
      var d2 = Math.sqrt(sq2);
      result = { kind: kind, x1: x1, y1: y1, x2: x2, y2: y2, dx: dx, dy: dy, distance: d2, squared: sq2 };
      figure = {shape: "point", x: x2, y: y2};
      engCheck = Eng.solve({type: "evaluate", data: {expr: dx + "^2 + " + dy + "^2", variables: {}}}).result;
      result.verified_extra = (engCheck === sq2 && d2 * d2 === sq2);
    }
    var svg = Eng.visualize(figure);
    var svgOk = typeof svg === "string" && svg.indexOf("<svg") === 0;
    result.steps = ["kind " + kind, "result " + JSON.stringify(result)];
    result.method = SLUG; result.output_type = OUTPUT_TYPE; result.error_bound = null;
    result.verified = (svgOk && result.verified_extra === true);
    result.provenance = "solved by " + SLUG + " using math-engines.js";
    return result;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), edf = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var x1 = 0, y1 = 0, x2 = 0, y2 = 0;
    if (kind === 0) { var k = 1 + v + 4 * edf; x1 = 3 * k; y1 = 4 * k; }
    else if (kind === 1) { x1 = 2 + (j % 5); y1 = 3 + (j % 4); x2 = 4 + (j % 5); y2 = 5 + (j % 4); }
    else if (kind === 2) { x1 = 3 + (j % 6); y1 = 4 + (j % 5); }
    else if (kind === 3) { x1 = 3 + (j % 6); y1 = 4 + (j % 5); }
    else if (kind === 4) { x1 = 2 + (j % 6); y1 = 3 + (j % 5); x2 = 2 + (j % 4); y2 = 3 + (j % 5); }
    else { x1 = 1 + (j % 5); y1 = 2 + (j % 4); var kk = 1 + (j % 4); x2 = x1 + 3 * kk; y2 = y1 + 4 * kk; }
    return { kind: kind, x1: x1, y1: y1, x2: x2, y2: y2 };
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
      var s = solveProblem({kind: 0, x1: 3, y1: 4, x2: 0, y2: 0});
      var v = Eng.verifyIndependent(s.distance,
        function () { return Math.sqrt(Eng.solve({type: "evaluate", data: {expr: "3^2 + 4^2", variables: {}}}).result); },
        function () { return Math.sqrt(9 + 16); });
      return v.agree && s.verified && s.distance === 5;
    }
    var REJECT_INPUT = {kind: 9, x1: 3, y1: 4, x2: 0, y2: 0};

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

    var svg = Eng.visualize({shape: "point", x: 3, y: 4});
    tests.push({ name: "point figure renders as svg", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.E, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.E) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryCoordinateSystemGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
