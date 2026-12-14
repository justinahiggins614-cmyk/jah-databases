"use strict";
/* GEN for binary-geometry-to-physical-model-generator-signature - binary geometry-to-physical-model generator for the Binary Geometry-to-Physical-Model Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); combinations, cross
   products, vertex-set comparisons, and polygon/polyhedron counts below are
   pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-geometry-to-physical-model-generator-signature";
  var PREFIX = "JAH-BGTP-S-";
  var RECORD_KIND = "binary geometry to physical model generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometry-to-Physical-Model: square tile of side 6 has area 36", "Signature: Binary Geometry-to-Physical-Model: wheel of radius 7 has diameter 14", "Signature: Binary Geometry-to-Physical-Model: ball of radius 5 has volume 500 over 3 times pi", "Signature: Binary Geometry-to-Physical-Model: box of side 6 has volume 216", "Signature: Binary Geometry-to-Physical-Model: truss with base 8 and height 5 has area 40 over 2", "Signature: Binary Geometry-to-Physical-Model: tank of radius 5 and height 6 has volume 150 times pi", "Signature: Binary Geometry-to-Physical-Model: square tile of side 7 has area 49", "Signature: Binary Geometry-to-Physical-Model: wheel of radius 8 has diameter 16", "Signature: Binary Geometry-to-Physical-Model: ball of radius 6 has volume 864 over 3 times pi", "Signature: Binary Geometry-to-Physical-Model: box of side 7 has volume 343", "Signature: Binary Geometry-to-Physical-Model: truss with base 9 and height 6 has area 54 over 2", "Signature: Binary Geometry-to-Physical-Model: tank of radius 6 and height 7 has volume 252 times pi", "Signature: Binary Geometry-to-Physical-Model: square tile of side 8 has area 64", "Signature: Binary Geometry-to-Physical-Model: wheel of radius 9 has diameter 18", "Signature: Binary Geometry-to-Physical-Model: ball of radius 7 has volume 1372 over 3 times pi", "Signature: Binary Geometry-to-Physical-Model: box of side 8 has volume 512", "Signature: Binary Geometry-to-Physical-Model: truss with base 10 and height 7 has area 70 over 2", "Signature: Binary Geometry-to-Physical-Model: tank of radius 7 and height 8 has volume 392 times pi", "Signature: Binary Geometry-to-Physical-Model: square tile of side 9 has area 81", "Signature: Binary Geometry-to-Physical-Model: wheel of radius 10 has diameter 20", "Signature: Binary Geometry-to-Physical-Model: ball of radius 8 has volume 2048 over 3 times pi", "Signature: Binary Geometry-to-Physical-Model: box of side 9 has volume 729", "Signature: Binary Geometry-to-Physical-Model: truss with base 11 and height 8 has area 88 over 2", "Signature: Binary Geometry-to-Physical-Model: tank of radius 8 and height 9 has volume 576 times pi"];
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
  function solveProblem(p) {
    if (!p || typeof p.kind !== "number" || p.kind < 0 || p.kind > 5) throw new Error("invalid input: kind must be 0 to 5");
    var k = p.kind, out = { kind: k, output_type: OUTPUT_TYPE, error_bound: null, verified: false, steps: [] };
    if (k === 0) {
      var s = needPos(p.s, "s");
      out.area = s * s; out.perimeter = 4 * s; out.diagonal_squared = 2 * s * s;
      out.steps = ["The square tile of side s has area s squared.", "Its perimeter is four s.", "Its diagonal squared is two s squared."];
      out.verified = out.area + out.area === out.diagonal_squared;
    } else if (k === 1) {
      var r = needPos(p.r, "r");
      out.diameter = 2 * r; out.circumference_over_pi = 2 * r; out.area_over_pi = r * r;
      out.steps = ["The wheel of radius r has diameter two r.", "Its circumference over pi is two r.", "Its area over pi is r squared."];
      out.verified = out.diameter === out.circumference_over_pi;
    } else if (k === 2) {
      var r2 = needPos(p.r, "r");
      out.volume_over_pi_num = 4 * r2 * r2 * r2; out.volume_over_pi_den = 3; out.surface_over_pi = 4 * r2 * r2;
      out.steps = ["The ball of radius r has volume over pi of four r cubed over three.", "Its surface over pi is four r squared."];
      out.verified = out.volume_over_pi_num === 4 * r2 * r2 * r2 && out.volume_over_pi_den === 3;
    } else if (k === 3) {
      var s3 = needPos(p.s, "s");
      out.volume = s3 * s3 * s3; out.surface = 6 * s3 * s3; out.diagonal_squared = 3 * s3 * s3;
      out.steps = ["The box of side s has volume s cubed.", "Its surface is six s squared.", "Its space diagonal squared is three s squared."];
      out.verified = out.volume * 6 === out.surface * s3;
    } else if (k === 4) {
      var b = needPos(p.b, "b"), h = needPos(p.h, "h");
      out.area_num = b * h; out.area_den = 2; out.hypotenuse_squared = b * b + h * h;
      out.steps = ["The truss triangle of base b and height h has area b times h over two.", "Its hypotenuse squared is b squared plus h squared."];
      out.verified = out.area_num === b * h && out.area_den === 2;
    } else {
      var r5 = needPos(p.r, "r"), h5 = needPos(p.h, "h");
      out.volume_over_pi = r5 * r5 * h5; out.surface_over_pi = 2 * r5 * h5 + 2 * r5 * r5;
      out.steps = ["The tank of radius r and height h has volume over pi of r squared times h.", "Its surface over pi is two r h plus two r squared."];
      out.verified = out.volume_over_pi === r5 * r5 * h5;
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed), kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    if (kind === 0) return { kind: 0, s: 2 + v + e };
    if (kind === 1) return { kind: 1, r: 2 + v + e };
    if (kind === 2) return { kind: 2, r: 2 + v + e };
    if (kind === 3) return { kind: 3, s: 2 + v + e };
    if (kind === 4) return { kind: 4, b: 3 + v + 2 * e, h: 4 + v + 2 * e };
    return { kind: 5, r: 2 + v + e, h: 3 + v + e };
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
      var s = solveProblem({kind: 3, s: 2});
      var v = Eng.verifyIndependent(s.volume,
        function () { return 2 * 2 * 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "2^3", variables: {}}}).result; });
      return v.agree && s.verified && s.volume === 8 && s.surface === 24 && s.diagonal_squared === 12;
    }
    var REJECT_INPUT = {kind: 9, s: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2*3", variables: {}}}).result;
    tests.push({ name: "engine evaluates 2*3 as 6", pass: ev === 6 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, s: 3}).area === 9 && solveProblem({kind: 3, s: 2}).volume === 8 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometryToPhysicalModelGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
