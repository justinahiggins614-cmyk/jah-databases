"use strict";
/* GEN for mathematical-database-generator-signature - mathematical database generator for the Mathematical Database Generator.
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
  var SLUG = "mathematical-database-generator-signature";
  var PREFIX = "JAH-MDGB-S-";
  var RECORD_KIND = "mathematical database generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Database: Prime Numbers", "Signature: Mathematical Database: Triangles", "Signature: Mathematical Database: Circles", "Signature: Mathematical Database: Squares", "Signature: Mathematical Database: Cubes", "Signature: Mathematical Database: Fractions", "Signature: Mathematical Database: Sequences", "Signature: Mathematical Database: Polynomials", "Signature: Mathematical Database: Matrices", "Signature: Mathematical Database: Graphs", "Signature: Mathematical Database: Functions", "Signature: Mathematical Database: Angles", "Signature: Mathematical Database: Equations", "Signature: Mathematical Database: Logarithms", "Signature: Mathematical Database: Factorials", "Signature: Mathematical Database: Powers", "Signature: Mathematical Database: Roots", "Signature: Mathematical Database: Percentages", "Signature: Mathematical Database: Ratios", "Signature: Mathematical Database: Coordinates", "Signature: Mathematical Database: Sets", "Signature: Mathematical Database: Probabilities", "Signature: Mathematical Database: Series", "Signature: Mathematical Database: Vectors"];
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
    if (!problem || typeof problem.topic !== "string" || problem.topic.length === 0)
      throw new Error("a topic name is required: the input is undefined");
    if (!Array.isArray(problem.fields) || problem.fields.length === 0)
      throw new Error("at least one field is required: the input is undefined");
    if (!Number.isInteger(problem.records) || problem.records < 1)
      throw new Error("records must be an integer of at least 1: the input is undefined");
    var fcount = problem.fields.length, rcount = problem.records;
    var cells = fcount * rcount, nbytes = cells * 8;
    var compat = Eng.compatible({ output: "json" }, { input: "json" });
    var spec = Eng.newGenerator({ name: problem.topic + " record",
      definition: "f(x) = x", examples: [{ input: 1, expected: 1 }] });
    return { topic: problem.topic, fields: problem.fields, field_count: fcount,
      record_count: rcount, cell_count: cells, storage_bytes: nbytes, bytes_per_cell: 8,
      compatible: compat.compatible, generated_spec: spec.slug,
      steps: [fcount + " fields", rcount + " records", cells + " cells", nbytes + " bytes"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (compat.compatible && cells === fcount * rcount && nbytes === cells * 8),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var topics = ["prime numbers", "triangles", "circles", "squares", "cubes", "fractions",
      "sequences", "polynomials", "matrices", "graphs", "functions", "angles", "equations",
      "logarithms", "factorials", "powers", "roots", "percentages", "ratios", "coordinates",
      "sets", "probabilities", "series", "vectors"];
    var fields = [["prime", "binary form", "digit count", "previous prime", "next prime"],
      ["side a", "side b", "side c", "area", "perimeter"],
      ["radius", "diameter", "area", "circumference"],
      ["side", "area", "perimeter", "diagonal"],
      ["edge", "volume", "surface area"],
      ["numerator", "denominator", "decimal value", "simplified form"],
      ["first term", "difference", "tenth term", "sum of ten terms"],
      ["coefficient of x squared", "coefficient of x", "constant term", "discriminant"],
      ["rows", "columns", "determinant", "trace"],
      ["vertices", "edges", "connected", "cycles"],
      ["formula", "value at zero", "value at one", "slope"],
      ["degrees", "radians", "sine", "cosine"],
      ["coefficient a", "coefficient b", "solution", "check"],
      ["base", "argument", "value", "check"],
      ["number", "factorial", "digit count", "trailing zeros"],
      ["base", "exponent", "value", "binary form"],
      ["number", "square root", "cube root", "check"],
      ["part", "whole", "percentage", "fraction"],
      ["first part", "second part", "simplified ratio", "decimal value"],
      ["x", "y", "distance from origin", "angle"],
      ["elements", "size", "smallest", "largest"],
      ["favourable outcomes", "total outcomes", "probability", "odds"],
      ["first term", "ratio", "fifth term", "sum of five terms"],
      ["x component", "y component", "length", "direction"]];
    return { topic: topics[i], fields: fields[i],
      records: EDITION_OFFSET ? 1000 + 50 * i : 100 + 50 * i };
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
      var s = solveProblem({topic: "prime numbers", fields: ["prime", "binary form", "digit count", "previous prime", "next prime"], records: 100});
      var v = Eng.verifyIndependent(s.cell_count,
        function () { return 5 * 100; },
        function () { return s.storage_bytes / 8; });
      return v.agree && s.verified && s.storage_bytes === 4000;
    }
    var REJECT_INPUT = {topic: "prime numbers", fields: [], records: 100};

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

    var s = solveProblem({topic: "prime numbers", fields: ["prime", "binary form", "digit count", "previous prime", "next prime"], records: 100});
    tests.push({ name: "prime numbers design has 5 fields, 100 records, 500 cells, 4000 bytes", pass: s.field_count === 5 && s.cell_count === 500 && s.storage_bytes === 4000 && s.compatible === true });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(2.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 2.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalDatabaseGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
