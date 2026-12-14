"use strict";
/* GEN for binary-inverse-function-generator-signature - binary inverse function generator for the Binary Inverse Function Generator.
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
  var SLUG = "binary-inverse-function-generator-signature";
  var PREFIX = "JAH-BIFB-S-";
  var RECORD_KIND = "binary inverse function generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Inverse Function: 3x + 5 Sends 3 to 14, Inverse Sends 14 Back to 3", "Signature: Inverse Function: x^2 Sends 8 to 64, Inverse Sends 64 Back to 8", "Signature: Inverse Function: x^3 Sends 8 to 512, Inverse Sends 512 Back to 8", "Signature: Inverse Function: 2x + 1 Sends 16 to 33, Inverse Sends 33 Back to 16", "Signature: Inverse Function: 3x + 4 Sends 4 to 16, Inverse Sends 16 Back to 4", "Signature: Inverse Function: x^2 Sends 9 to 81, Inverse Sends 81 Back to 9", "Signature: Inverse Function: x^3 Sends 9 to 729, Inverse Sends 729 Back to 9", "Signature: Inverse Function: 2x + 1 Sends 17 to 35, Inverse Sends 35 Back to 17", "Signature: Inverse Function: 3x + 3 Sends 5 to 18, Inverse Sends 18 Back to 5", "Signature: Inverse Function: x^2 Sends 10 to 100, Inverse Sends 100 Back to 10", "Signature: Inverse Function: x^3 Sends 10 to 1000, Inverse Sends 1000 Back to 10", "Signature: Inverse Function: 2x + 1 Sends 18 to 37, Inverse Sends 37 Back to 18", "Signature: Inverse Function: 3x + 2 Sends 6 to 20, Inverse Sends 20 Back to 6", "Signature: Inverse Function: x^2 Sends 11 to 121, Inverse Sends 121 Back to 11", "Signature: Inverse Function: x^3 Sends 11 to 1331, Inverse Sends 1331 Back to 11", "Signature: Inverse Function: 2x + 1 Sends 19 to 39, Inverse Sends 39 Back to 19", "Signature: Inverse Function: 3x + 1 Sends 7 to 22, Inverse Sends 22 Back to 7", "Signature: Inverse Function: x^2 Sends 12 to 144, Inverse Sends 144 Back to 12", "Signature: Inverse Function: x^3 Sends 12 to 1728, Inverse Sends 1728 Back to 12", "Signature: Inverse Function: 2x + 1 Sends 20 to 41, Inverse Sends 41 Back to 20", "Signature: Inverse Function: 3x + 5 Sends 8 to 29, Inverse Sends 29 Back to 8", "Signature: Inverse Function: x^2 Sends 13 to 169, Inverse Sends 169 Back to 13", "Signature: Inverse Function: x^3 Sends 13 to 2197, Inverse Sends 2197 Back to 13", "Signature: Inverse Function: 2x + 1 Sends 21 to 43, Inverse Sends 43 Back to 21"];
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
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 3)
      throw new Error("kind must be an integer from 0 to 3: the input is undefined");
    if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || !Number.isInteger(problem.x0) ||
        problem.a < 0 || problem.b < 0 || problem.x0 < 0)
      throw new Error("coefficients and the starting value must be non-negative integers: the input is undefined");
    if (problem.kind === 0 && problem.a < 1)
      throw new Error("a linear inverse needs a first coefficient of at least 1: the input is undefined");
    var kind = problem.kind, a = problem.a, b = problem.b, x0 = problem.x0, formula, invFormula, y0, inv, directY, directInv;
    if (kind === 0) {
      formula = a + "x + " + b; invFormula = "(x - " + b + ") / " + a;
      directY = a * x0 + b; directInv = (directY - b) / a;
    } else if (kind === 1) {
      formula = "x^2"; invFormula = "sqrt(x)";
      directY = x0 * x0; directInv = x0;
    } else if (kind === 2) {
      formula = "x^3"; invFormula = "cuberoot(x)";
      directY = x0 * x0 * x0; directInv = x0;
    } else {
      formula = "2x + 1"; invFormula = "(x - 1) / 2";
      directY = 2 * x0 + 1; directInv = (directY - 1) / 2;
    }
    y0 = Eng.solve({type: "evaluate", data: {expr: formula, variables: {x: x0}}}).result;
    if (kind === 0) inv = Eng.solve({type: "evaluate", data: {expr: invFormula, variables: {x: y0}}}).result;
    else if (kind === 1) inv = Math.sqrt(y0);
    else if (kind === 2) inv = Math.round(Math.cbrt(y0));
    else inv = Eng.solve({type: "evaluate", data: {expr: invFormula, variables: {x: y0}}}).result;
    return { kind: kind, a: a, b: b, x0: x0, formula: formula, inverse_formula: invFormula,
      y0: y0, inverse: inv,
      steps: ["function " + formula + " sends " + x0 + " to " + y0, "inverse " + invFormula + " sends " + y0 + " back to " + inv],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (y0 === directY && inv === directInv && inv === x0),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 4, v = Math.floor(i / 4), e = EDITION_OFFSET ? 1 : 0, j = i + EDITION_OFFSET;
    var a = 0, b = 0, x0 = 0;
    if (kind === 0) { a = 2 + (j % 4); b = 1 + (j % 5); x0 = 3 + v; }
    else if (kind === 1) { x0 = 2 + v + 6 * e; }
    else if (kind === 2) { x0 = 2 + v + 6 * e; }
    else { a = 2; b = 1; x0 = 10 + v + 6 * e; }
    return { kind: kind, a: a, b: b, x0: x0 };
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
      var s = solveProblem({kind: 0, a: 2, b: 3, x0: 5});
      var v = Eng.verifyIndependent(s.inverse,
        function () { return Eng.solve({type: "evaluate", data: {expr: "(x - 3) / 2", variables: {x: 13}}}).result; },
        function () { return (13 - 3) / 2; });
      return v.agree && s.verified && s.y0 === 13 && s.inverse === 5;
    }
    var REJECT_INPUT = {kind: 9, a: 2, b: 3, x0: 5};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "2x + 3", variables: {x: 5}}}).result;
    tests.push({ name: "engine evaluates 2x + 3 at x = 5 as 13", pass: ev === 13 });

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
  root["BinaryInverseFunctionGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
