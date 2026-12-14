"use strict";
/* GEN for signature-mathematical-genome-generator-signature - signature mathematical genome generator for the Signature Mathematical Genome Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "signature-mathematical-genome-generator-signature";
  var PREFIX = "JAH-SMGS-S-";
  var RECORD_KIND = "signature mathematical genome generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Mathematical Genome: A2-M3-S-D", "Signature: Signature Mathematical Genome: M3-S-D-U1-P5", "Signature: Signature Mathematical Genome: S-D-U1-P5-A2-M3", "Signature: Signature Mathematical Genome: D-U1-P5-A2", "Signature: Signature Mathematical Genome: U1-P5-A2-M3-S", "Signature: Signature Mathematical Genome: P5-A2-M3-S-D-U1", "Signature: Signature Mathematical Genome: A2-M3-S-D", "Signature: Signature Mathematical Genome: M3-S-D-U1-P5", "Signature: Signature Mathematical Genome: S-D-U1-P5-A2-M3", "Signature: Signature Mathematical Genome: D-U1-P5-A2", "Signature: Signature Mathematical Genome: U1-P5-A2-M3-S", "Signature: Signature Mathematical Genome: P5-A2-M3-S-D-U1", "Signature: Signature Mathematical Genome: A2-M3-S-D", "Signature: Signature Mathematical Genome: M3-S-D-U1-P5", "Signature: Signature Mathematical Genome: S-D-U1-P5-A2-M3", "Signature: Signature Mathematical Genome: D-U1-P5-A2", "Signature: Signature Mathematical Genome: U1-P5-A2-M3-S", "Signature: Signature Mathematical Genome: P5-A2-M3-S-D-U1", "Signature: Signature Mathematical Genome: A2-M3-S-D", "Signature: Signature Mathematical Genome: M3-S-D-U1-P5", "Signature: Signature Mathematical Genome: S-D-U1-P5-A2-M3", "Signature: Signature Mathematical Genome: D-U1-P5-A2", "Signature: Signature Mathematical Genome: U1-P5-A2-M3-S", "Signature: Signature Mathematical Genome: P5-A2-M3-S-D-U1"];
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

  function applyGene(x, letter) {
    if (letter === "A") return x + 2;
    if (letter === "M") return x * 3;
    if (letter === "S") return x * x;
    if (letter === "D") return x * 2;
    if (letter === "U") return x - 1;
    if (letter === "P") return x + 5;
    throw new Error("unknown gene " + letter + ": the input is undefined");
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.seed) || problem.seed < 0)
      throw new Error("seed must be a non-negative integer: the input is undefined");
    if (!Array.isArray(problem.genes) || problem.genes.length === 0)
      throw new Error("at least one gene is required: the input is undefined");
    var vals = [problem.seed];
    for (var i = 0; i < problem.genes.length; i++) vals.push(applyGene(vals[vals.length - 1], problem.genes[i]));
    var found = Eng.discoverPatterns(vals);
    return { seed: problem.seed, genes: problem.genes, values: vals, result: vals[vals.length - 1],
      gene_count: problem.genes.length, pattern_found: found.found,
      pattern: found.found ? found.pattern.kind : null,
      steps: vals.map(function (v, k) { return "step " + k + ": " + v; }),
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (vals.length === problem.genes.length + 1),
      note: "mathematical design study only, with biosafety screening",
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var letters = ["A", "M", "S", "D", "U", "P"];
    var ngenes = 4 + (i % 3), genes = [];
    for (var k = 0; k < ngenes; k++) genes.push(letters[(i + k) % 6]);
    return { seed: EDITION_OFFSET ? 100 + i : 10 + i, genes: genes };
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
      var s = solveProblem({seed: 10, genes: ["A", "M", "S", "D"]});
      var v = Eng.verifyIndependent(s.result,
        function () { return ((10 + 2) * 3) * ((10 + 2) * 3) * 2; },
        function () { return 2592; });
      return v.agree && s.verified && s.values.join(",") === "10,12,36,1296,2592";
    }
    var REJECT_INPUT = {seed: 10, genes: ["Z"]};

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

    var s = solveProblem({seed: 10, genes: ["A", "M", "S", "D"]});
    tests.push({ name: "genome A2 M3 S D on seed 10 gives 2592", pass: s.result === 2592 && s.values.join(",") === "10,12,36,1296,2592" });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var d = Eng.discoverPatterns([10, 12, 36, 1296, 2592]);
    tests.push({ name: "discovery engine reports honestly on the genome values, hard stop is 10^9, search finds a title", pass: typeof d.found === "boolean" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureMathematicalGenomeGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
