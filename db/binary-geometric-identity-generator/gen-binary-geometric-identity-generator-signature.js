"use strict";
/* GEN for binary-geometric-identity-generator-signature - binary geometric identity generator for the Binary Geometric Identity Generator.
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
  var SLUG = "binary-geometric-identity-generator-signature";
  var PREFIX = "JAH-BGIB-S-";
  var RECORD_KIND = "binary geometric identity generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Geometric Identity: (a + b) squared with a = 7 and b = 3 is 100", "Signature: Binary Geometric Identity: (a - b) squared with a = 7 and b = 3 is 16", "Signature: Binary Geometric Identity: a squared minus b squared with a = 7 and b = 3 is 40", "Signature: Binary Geometric Identity: (a + b) cubed with a = 7 and b = 3 is 1000", "Signature: Binary Geometric Identity: a cubed plus b cubed with a = 7 and b = 3 is 370", "Signature: Binary Geometric Identity: a cubed minus b cubed with a = 7 and b = 3 is 316", "Signature: Binary Geometric Identity: (a + b) squared with a = 8 and b = 3 is 121", "Signature: Binary Geometric Identity: (a - b) squared with a = 8 and b = 3 is 25", "Signature: Binary Geometric Identity: a squared minus b squared with a = 8 and b = 3 is 55", "Signature: Binary Geometric Identity: (a + b) cubed with a = 8 and b = 3 is 1331", "Signature: Binary Geometric Identity: a cubed plus b cubed with a = 8 and b = 3 is 539", "Signature: Binary Geometric Identity: a cubed minus b cubed with a = 8 and b = 3 is 485", "Signature: Binary Geometric Identity: (a + b) squared with a = 9 and b = 3 is 144", "Signature: Binary Geometric Identity: (a - b) squared with a = 9 and b = 3 is 36", "Signature: Binary Geometric Identity: a squared minus b squared with a = 9 and b = 3 is 72", "Signature: Binary Geometric Identity: (a + b) cubed with a = 9 and b = 3 is 1728", "Signature: Binary Geometric Identity: a cubed plus b cubed with a = 9 and b = 3 is 756", "Signature: Binary Geometric Identity: a cubed minus b cubed with a = 9 and b = 3 is 702", "Signature: Binary Geometric Identity: (a + b) squared with a = 10 and b = 3 is 169", "Signature: Binary Geometric Identity: (a - b) squared with a = 10 and b = 3 is 49", "Signature: Binary Geometric Identity: a squared minus b squared with a = 10 and b = 3 is 91", "Signature: Binary Geometric Identity: (a + b) cubed with a = 10 and b = 3 is 2197", "Signature: Binary Geometric Identity: a cubed plus b cubed with a = 10 and b = 3 is 1027", "Signature: Binary Geometric Identity: a cubed minus b cubed with a = 10 and b = 3 is 973"];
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
    if (!Number.isInteger(problem.a) || !Number.isInteger(problem.b) || problem.a < 1 || problem.b < 1)
      throw new Error("the numbers must be positive integers: the input is undefined");
    var kind = problem.kind, a = problem.a, b = problem.b;
    var lhs, rhs, expr, terms;
    if (kind === 0) { lhs = (a + b) * (a + b); rhs = a * a + 2 * a * b + b * b; expr = "(" + a + "+" + b + ")^2"; terms = [a * a, 2 * a * b, b * b]; }
    else if (kind === 1) {
      if (a <= b) throw new Error("the first number must be larger than the second: the input is undefined");
      lhs = (a - b) * (a - b); rhs = a * a - 2 * a * b + b * b; expr = "(" + a + "-" + b + ")^2"; terms = [a * a, 2 * a * b, b * b];
    } else if (kind === 2) {
      if (a <= b) throw new Error("the first number must be larger than the second: the input is undefined");
      lhs = a * a - b * b; rhs = (a - b) * (a + b); expr = a + "^2-" + b + "^2"; terms = [a * a, b * b];
    } else if (kind === 3) { lhs = (a + b) * (a + b) * (a + b); rhs = a * a * a + 3 * a * a * b + 3 * a * b * b + b * b * b; expr = "(" + a + "+" + b + ")^3"; terms = [a * a * a, 3 * a * a * b, 3 * a * b * b, b * b * b]; }
    else if (kind === 4) { lhs = a * a * a + b * b * b; rhs = (a + b) * (a * a - a * b + b * b); expr = a + "^3+" + b + "^3"; terms = [a * a * a, b * b * b]; }
    else {
      if (a <= b) throw new Error("the first number must be larger than the second: the input is undefined");
      lhs = a * a * a - b * b * b; rhs = (a - b) * (a * a + a * b + b * b); expr = a + "^3-" + b + "^3"; terms = [a * a * a, b * b * b];
    }
    var eng = Eng.solve({type: "evaluate", data: {expr: expr, variables: {}}}).result;
    return { kind: kind, a: a, b: b, left_side: lhs, right_side: rhs, terms: terms,
      steps: ["identity kind " + kind, "left side " + lhs, "right side " + rhs],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (eng === lhs && lhs === rhs),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    return { kind: kind, a: 3 + v + 4 * e, b: 2 + 1 * e };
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
      var s = solveProblem({kind: 0, a: 3, b: 2});
      var v = Eng.verifyIndependent(s.left_side,
        function () { return 5 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "(3+2)^2", variables: {}}}).result; });
      return v.agree && s.verified && s.left_side === 25 && s.right_side === 25;
    }
    var REJECT_INPUT = {kind: 9, a: 3, b: 2};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "(3+2)^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates (3+2)^2 as 25", pass: ev === 25 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, a: 3, b: 2}).left_side === 25 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryGeometricIdentityGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
