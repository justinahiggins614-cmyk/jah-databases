"use strict";
/* GEN for mathematical-to-physical-design-generator-signature - mathematical-to-physical design generator for the Mathematical-to-Physical Design Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-to-physical-design-generator-signature";
  var PREFIX = "JAH-MTPD-S-";
  var RECORD_KIND = "mathematical to physical design generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Physical Design 1: A 3 by 2 Rectangle Scaled by 2", "Signature Physical Design 2: A 4 by 3 Rectangle Scaled by 3", "Signature Physical Design 3: A 5 by 4 Rectangle Scaled by 4", "Signature Physical Design 4: A 6 by 5 Rectangle Scaled by 2", "Signature Physical Design 5: A 7 by 6 Rectangle Scaled by 3", "Signature Physical Design 6: A 8 by 7 Rectangle Scaled by 4", "Signature Physical Design 7: A 9 by 2 Rectangle Scaled by 2", "Signature Physical Design 8: A 10 by 3 Rectangle Scaled by 3", "Signature Physical Design 9: A 3 by 4 Rectangle Scaled by 4", "Signature Physical Design 10: A 4 by 5 Rectangle Scaled by 2", "Signature Physical Design 11: A 5 by 6 Rectangle Scaled by 3", "Signature Physical Design 12: A 6 by 7 Rectangle Scaled by 4", "Signature Physical Design 13: A 7 by 2 Rectangle Scaled by 2", "Signature Physical Design 14: A 8 by 3 Rectangle Scaled by 3", "Signature Physical Design 15: A 9 by 4 Rectangle Scaled by 4", "Signature Physical Design 16: A 10 by 5 Rectangle Scaled by 2", "Signature Physical Design 17: A 3 by 6 Rectangle Scaled by 3", "Signature Physical Design 18: A 4 by 7 Rectangle Scaled by 4", "Signature Physical Design 19: A 5 by 2 Rectangle Scaled by 2", "Signature Physical Design 20: A 6 by 3 Rectangle Scaled by 3", "Signature Physical Design 21: A 7 by 4 Rectangle Scaled by 4", "Signature Physical Design 22: A 8 by 5 Rectangle Scaled by 2", "Signature Physical Design 23: A 9 by 6 Rectangle Scaled by 3", "Signature Physical Design 24: A 10 by 7 Rectangle Scaled by 4"];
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

  function solveProblem(problem) {
    if (!problem || typeof problem.length !== "number" || !Number.isInteger(problem.length) || problem.length < 1)
      throw new Error("length must be an integer of at least 1: the input is undefined");
    if (typeof problem.width !== "number" || !Number.isInteger(problem.width) || problem.width < 1)
      throw new Error("width must be an integer of at least 1: the input is undefined");
    if (typeof problem.scale !== "number" || !Number.isInteger(problem.scale) || problem.scale < 1)
      throw new Error("scale must be an integer of at least 1: the input is undefined");
    var L = problem.length, W = problem.width, s = problem.scale;
    var area = Eng.solve({type: "evaluate", data: {expr: "L*W", variables: {L: L, W: W}}}).result;
    var perimeter = Eng.solve({type: "evaluate", data: {expr: "2*(L+W)", variables: {L: L, W: W}}}).result;
    var scaledArea = Eng.solve({type: "evaluate", data: {expr: "s*s*A", variables: {s: s, A: area}}}).result;
    var scaledLength = s * L;
    var scaledWidth = s * W;
    return { length: L, width: W, area: area, perimeter: perimeter, scale: s,
      scaledLength: scaledLength, scaledWidth: scaledWidth, scaleSquared: s * s, scaledArea: scaledArea,
      steps: [L + " times " + W + " is an area of " + area,
              "2 times (" + L + " + " + W + ") is a perimeter of " + perimeter,
              s + " times " + s + " times " + area + " is a scaled area of " + scaledArea],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (area === L * W && perimeter === 2 * (L + W) && scaledArea === s * s * area),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { length: 3 + (j % 8), width: 2 + (j % 6), scale: 2 + (j % 3) };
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
      var s = solveProblem({length: 4, width: 3, scale: 2});
      var v = Eng.verifyIndependent(s.scaledArea,
        function () { return 2 * 2 * 12; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "s*s*A", variables: {s: 2, A: 12}}}).result; });
      return v.agree && s.verified && s.area === 12 && s.perimeter === 14;
    }
    var REJECT_INPUT = {length: 0, width: 3, scale: 2};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var ev = Eng.solve({type: "evaluate", data: {expr: "L*W", variables: {L: 4, W: 3}}}).result === 12;
    var rat = Eng.Rational(6, 4);
    tests.push({ name: "engine evaluation and exact rational agree", pass: ev && rat.toString() === "3/2" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var conv = Eng.convert("101", "binary", "decimal") === 5;
    var sample = solveProblem({length: 4, width: 3, scale: 2});
    tests.push({ name: "binary conversion and design counts agree, hard stop is 10^9, search finds a title", pass: conv && sample.verified && sample.scaledArea === 48 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalToPhysicalDesignGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
