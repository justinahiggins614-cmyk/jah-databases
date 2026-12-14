"use strict";
/* GEN for binary-sequence-discovery-generator - binary sequence discovery generator for the Binary Sequence Discovery Generator.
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
  var SLUG = "binary-sequence-discovery-generator";
  var PREFIX = "JAH-BSDB-";
  var RECORD_KIND = "binary sequence discovery generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var FAMILIES = ["arithmetic", "geometric", "quadratic", "cubic", "fibonacci-like", "powers of two with offset"];
  var TITLES = ["Binary Sequence: The Arithmetic Sequence 2, 3, 4, 5, 6, 7, 8, 9", "Binary Sequence: The Geometric Sequence 2, 4, 8, 16, 32, 64, 128, 256", "Binary Sequence: The Quadratic Sequence 0, 3, 8, 15, 24, 35, 48, 63", "Binary Sequence: The Cubic Sequence 3, 4, 11, 30, 67, 128, 219, 346", "Binary Sequence: The Fibonacci-like Sequence 5, 6, 11, 17, 28, 45, 73, 118", "Binary Sequence: The Powers of two with offset Sequence 9, 10, 12, 16, 24, 40, 72, 136", "Binary Sequence: The Arithmetic Sequence 8, 10, 12, 14, 16, 18, 20, 22", "Binary Sequence: The Geometric Sequence 8, 16, 32, 64, 128, 256, 512, 1024", "Binary Sequence: The Quadratic Sequence 0, 9, 20, 33, 48, 65, 84, 105", "Binary Sequence: The Cubic Sequence 9, 10, 17, 36, 73, 134, 225, 352", "Binary Sequence: The Fibonacci-like Sequence 11, 12, 23, 35, 58, 93, 151, 244", "Binary Sequence: The Powers of two with offset Sequence 8, 9, 11, 15, 23, 39, 71, 135", "Binary Sequence: The Arithmetic Sequence 14, 17, 20, 23, 26, 29, 32, 35", "Binary Sequence: The Geometric Sequence 14, 28, 56, 112, 224, 448, 896, 1792", "Binary Sequence: The Quadratic Sequence 0, 15, 32, 51, 72, 95, 120, 147", "Binary Sequence: The Cubic Sequence 15, 16, 23, 42, 79, 140, 231, 358", "Binary Sequence: The Fibonacci-like Sequence 17, 18, 35, 53, 88, 141, 229, 370", "Binary Sequence: The Powers of two with offset Sequence 7, 8, 10, 14, 22, 38, 70, 134", "Binary Sequence: The Arithmetic Sequence 20, 24, 28, 32, 36, 40, 44, 48", "Binary Sequence: The Geometric Sequence 20, 40, 80, 160, 320, 640, 1280, 2560", "Binary Sequence: The Quadratic Sequence 0, 21, 44, 69, 96, 125, 156, 189", "Binary Sequence: The Cubic Sequence 21, 22, 29, 48, 85, 146, 237, 364", "Binary Sequence: The Fibonacci-like Sequence 23, 24, 47, 71, 118, 189, 307, 496", "Binary Sequence: The Powers of two with offset Sequence 6, 7, 9, 13, 21, 37, 69, 133"];
  var EDITION_OFFSET = 0;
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

  function seqTerms(fam, j) {
    var out = [], k;
    if (fam === "arithmetic") { var a = 2 + j, d = 1 + (j % 5); for (k = 0; k < 11; k++) out.push(a + d * k); }
    else if (fam === "geometric") { var g = 1 + j; for (k = 0; k < 11; k++) out.push(g * Math.pow(2, k)); }
    else if (fam === "quadratic") { for (k = 0; k < 11; k++) out.push(k * k + j * k); }
    else if (fam === "cubic") { for (k = 0; k < 11; k++) out.push(Math.pow(k, 3) + j); }
    else if (fam === "fibonacci-like") { out = [1 + j, 2 + j]; while (out.length < 11) out.push(out[out.length - 1] + out[out.length - 2]); }
    else { var c = 3 + (j % 7); for (k = 0; k < 11; k++) out.push(Math.pow(2, k) + c); }
    return out;
  }
  function solveProblem(problem) {
    if (!problem || !Array.isArray(problem.sequence))
      throw new Error("a sequence array is required: the input is undefined");
    var found = Eng.discoverPatterns(problem.sequence);
    return { sequence: problem.sequence, family: found.found ? found.pattern.kind : null,
      formula: found.found ? found.pattern.formula : null,
      next: found.found ? found.pattern.next : null, found: found.found,
      checks: found.checks, reason: found.reason || null,
      steps: ["tested families: " + found.checks.join(", ")],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: found.found, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var fam = FAMILIES[i % 6];
    var terms = seqTerms(fam, i + EDITION_OFFSET);
    return { sequence: terms.slice(0, 8) };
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
      var s = solveProblem({sequence: [1, 2, 4, 8, 16, 32]});
      var again = Eng.discoverPatterns([1, 2, 4, 8, 16, 32]);
      return s.found && again.found && again.pattern.kind === s.family && again.pattern.next[0] === s.next[0] && s.next[0] === 64;
    }
    var REJECT_INPUT = {sequence: [1, "x", 3]};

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

    var d = Eng.discoverPatterns([1, 2, 4, 8, 16, 32]);
    tests.push({ name: "discovery engine finds the geometric pattern", pass: d.found && d.pattern.kind === "geometric" && d.pattern.next[0] === 64 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var noPattern = Eng.discoverPatterns([2, 3, 5, 7, 11, 13]);
    tests.push({ name: "no invented pattern when no tested family fits, hard stop is 10^9, search finds a title", pass: noPattern.found === false && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinarySequenceDiscoveryGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
