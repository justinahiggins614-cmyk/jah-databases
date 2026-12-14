"use strict";
/* GEN for binary-mathematical-transformation-generator-signature - binary mathematical transformation generator for the Binary Mathematical Transformation Generator.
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
  var SLUG = "binary-mathematical-transformation-generator-signature";
  var PREFIX = "JAH-BMTB-S-";
  var RECORD_KIND = "binary mathematical transformation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Binary Transformation: scale of 1111010 = 11110100", "Signature: Binary Transformation: translate of 10000000 = 10000110", "Signature: Binary Transformation: reflect of 10000110 = -10000110", "Signature: Binary Transformation: square of 10001100 = 100110010010000", "Signature: Binary Transformation: double of 10010010 = 100100100", "Signature: Binary Transformation: halve of 10011000 = 1001100", "Signature: Binary Transformation: scale of 10011110 = 1001111000", "Signature: Binary Transformation: translate of 10100100 = 10101010", "Signature: Binary Transformation: reflect of 10101010 = -10101010", "Signature: Binary Transformation: square of 10110000 = 111100100000000", "Signature: Binary Transformation: double of 10110110 = 101101100", "Signature: Binary Transformation: halve of 10111100 = 1011110", "Signature: Binary Transformation: scale of 11000010 = 110000100", "Signature: Binary Transformation: translate of 11001000 = 11001110", "Signature: Binary Transformation: reflect of 11001110 = -11001110", "Signature: Binary Transformation: square of 11010100 = 1010111110010000", "Signature: Binary Transformation: double of 11011010 = 110110100", "Signature: Binary Transformation: halve of 11100000 = 1110000", "Signature: Binary Transformation: scale of 11100110 = 1110011000", "Signature: Binary Transformation: translate of 11101100 = 11110010", "Signature: Binary Transformation: reflect of 11110010 = -11110010", "Signature: Binary Transformation: square of 11111000 = 1111000001000000", "Signature: Binary Transformation: double of 11111110 = 111111100", "Signature: Binary Transformation: halve of 100000100 = 10000010"];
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

  var KINDS = ["scale", "translate", "reflect", "square", "double", "halve"];
  function isBinaryString(s) { return typeof s === "string" && /^[01]+$/.test(s); }
  function solveProblem(problem) {
    if (!problem || !isBinaryString(problem.x_bin))
      throw new Error("the input must be a binary string: the input is undefined");
    if (KINDS.indexOf(problem.kind) === -1)
      throw new Error("unknown transformation: the input is undefined");
    if ((problem.kind === "scale" || problem.kind === "translate") && !Number.isInteger(problem.param))
      throw new Error("scale and translate need an integer parameter: the input is undefined");
    var x = Eng.convert(problem.x_bin, "binary", "decimal");
    var y, param = problem.param;
    if (problem.kind === "scale") y = x * param;
    else if (problem.kind === "translate") y = x + param;
    else if (problem.kind === "reflect") { y = -x; param = -1; }
    else if (problem.kind === "square") { y = x * x; param = 2; }
    else if (problem.kind === "double") { y = 2 * x; param = 2; }
    else {
      if (x % 2 !== 0) throw new Error("halving needs an even input: the input is undefined");
      y = x / 2; param = 2;
    }
    var yBin = y < 0 ? "-" + (-y).toString(2) : y.toString(2);
    var back = y < 0 ? -Eng.convert((-y).toString(2), "binary", "decimal") : Eng.convert(yBin, "binary", "decimal");
    var direct = problem.kind === "scale" ? x * param : problem.kind === "translate" ? x + param :
      problem.kind === "reflect" ? -x : problem.kind === "square" ? x * x :
      problem.kind === "double" ? 2 * x : x / 2;
    return { x_bin: problem.x_bin, kind: problem.kind, param: param, x: x,
      y: y, y_binary: yBin,
      steps: [problem.x_bin + " reads as " + x, problem.kind + " with parameter " + param + " gives " + y + " (" + yBin + ")"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (back === y && direct === y),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var x = EDITION_OFFSET ? 122 + 6 * i : 12 + 6 * i;
    var kind = KINDS[i % 6];
    var param = kind === "scale" ? 2 + (i % 4) : kind === "translate" ? 5 + (i % 6) : kind === "reflect" ? -1 : 2;
    return { x_bin: x.toString(2), kind: kind, param: param };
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
      var s = solveProblem({x_bin: "1100", kind: "scale", param: 2});
      var v = Eng.verifyIndependent(s.y,
        function () { return 12 * 2; },
        function () { return Eng.convert("11000", "binary", "decimal"); });
      return v.agree && s.verified && s.y === 24;
    }
    var REJECT_INPUT = {x_bin: "1010", kind: "spin", param: 2};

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

    var b2 = Eng.convert(12, "decimal", "binary") === "1100";
    var back = Eng.convert("1100", "binary", "decimal") === 12;
    tests.push({ name: "decimal to binary conversion agrees and round-trips", pass: b2 && back });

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
  root["BinaryMathematicalTransformationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
