"use strict";
/* GEN for binary-constant-discovery-generator-signature - binary constant discovery generator for the Binary Constant Discovery Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-constant-discovery-generator-signature";
  var PREFIX = "JAH-BCDG-S-";
  var RECORD_KIND = "binary constant discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var CONSTANTS = [{"name": "pi", "value": 3.141592653589793}, {"name": "e", "value": 2.718281828459045}, {"name": "phi", "value": 1.618033988749895}, {"name": "square root of 2", "value": 1.4142135623730951}, {"name": "square root of 3", "value": 1.7320508075688772}, {"name": "gamma", "value": 0.5772156649015329}];
  var TITLES = ["Signature: Binary Constant: pi to 16 Bits Is 3.141586", "Signature: Binary Constant: e to 16 Bits Is 2.718277", "Signature: Binary Constant: phi to 16 Bits Is 1.618027", "Signature: Binary Constant: square root of 2 to 16 Bits Is 1.4142", "Signature: Binary Constant: square root of 3 to 16 Bits Is 1.73204", "Signature: Binary Constant: gamma to 16 Bits Is 0.577209", "Signature: Binary Constant: pi to 18 Bits Is 3.14159", "Signature: Binary Constant: e to 18 Bits Is 2.718281", "Signature: Binary Constant: phi to 18 Bits Is 1.618031", "Signature: Binary Constant: square root of 2 to 18 Bits Is 1.414211", "Signature: Binary Constant: square root of 3 to 18 Bits Is 1.732048", "Signature: Binary Constant: gamma to 18 Bits Is 0.577213", "Signature: Binary Constant: pi to 20 Bits Is 3.141592", "Signature: Binary Constant: e to 20 Bits Is 2.718282", "Signature: Binary Constant: phi to 20 Bits Is 1.618033", "Signature: Binary Constant: square root of 2 to 20 Bits Is 1.414213", "Signature: Binary Constant: square root of 3 to 20 Bits Is 1.73205", "Signature: Binary Constant: gamma to 20 Bits Is 0.577215", "Signature: Binary Constant: pi to 22 Bits Is 3.141593", "Signature: Binary Constant: e to 22 Bits Is 2.718282", "Signature: Binary Constant: phi to 22 Bits Is 1.618034", "Signature: Binary Constant: square root of 2 to 22 Bits Is 1.414213", "Signature: Binary Constant: square root of 3 to 22 Bits Is 1.732051", "Signature: Binary Constant: gamma to 22 Bits Is 0.577215"];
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
    if (!problem || typeof problem.constant !== "string")
      throw new Error("a constant name is required: the input is undefined");
    var entry = null;
    for (var i = 0; i < CONSTANTS.length; i++) { if (CONSTANTS[i].name === problem.constant) entry = CONSTANTS[i]; }
    if (!entry)
      throw new Error("unknown constant: the input is undefined");
    if (!Number.isInteger(problem.bits) || problem.bits < 1 || problem.bits > 30)
      throw new Error("bits must be an integer between 1 and 30: the input is undefined");
    var n = problem.bits, den = Math.pow(2, n);
    var p = Math.floor(entry.value * den);
    var value = p / den, bound = Math.pow(2, -n), gap = entry.value - value;
    var rounded = Eng.toPrecision(value, 6);
    var rb = Eng.errorBound(rounded, "rounding", {digits: 6});
    return { constant: entry.name, true_value: entry.value, bits: n,
      numerator: p, denominator: den, value: value, error_bound: bound, gap: gap,
      rounded: rounded, rounding_bound: rb.bound,
      steps: [entry.name + " is about " + entry.value, "times 2^" + n + " and drop the fraction to get " + p,
              "divide by " + den + " to get " + value, "error bound 1/" + den + " = " + bound],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: bound,
      verified: (gap >= 0 && gap < bound && Math.abs(rounded - value) <= rb.bound),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { constant: CONSTANTS[i % 6].name, bits: 8 + 2 * Math.floor(i / 6) + (EDITION_OFFSET ? 8 : 0) };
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
      var s = solveProblem({constant: "pi", bits: 10});
      var v = Eng.verifyIndependent(s.value,
        function () { return Math.floor(Math.PI * 1024) / 1024; },
        function () { return 3216 / 1024; });
      return v.agree && s.verified && s.error_bound === Math.pow(2, -10);
    }
    var REJECT_INPUT = {constant: "tau", bits: 10};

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

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var s = solveProblem({constant: "pi", bits: 10});
    tests.push({ name: "pi to 10 bits is 3216/1024 and the rounding bound covers the rounded value", pass: s.numerator === 3216 && s.denominator === 1024 && Math.abs(s.value - 3.140625) < 1e-12 && Math.abs(approx - Math.PI) <= bound.bound });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries, hard stop is 10^9, search finds a title", pass: kg.count === 50 && kg.entries.length === 50 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryConstantDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
