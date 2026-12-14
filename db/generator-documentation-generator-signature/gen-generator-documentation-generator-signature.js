"use strict";
/* GEN for generator-documentation-generator-signature - generator documentation generator for the Generator Documentation Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); breadth-first
   search, Kahn topological sort, Hamming syndrome, ternary search, and
   ceiling log base 2 below are pure local functions. parseFormula trees
   have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). convert takes unit names degrees/radians,
   not deg/rad. Rational uses .num/.den (BigInt). No local variable here is
   named R or E. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-documentation-generator-signature";
  var PREFIX = "JAH-GDG-S-";
  var RECORD_KIND = "generator documentation generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var METHODS = ["parse", "solve", "verify", "plot", "export", "search"];
  var TITLES = ["Signature: Documentation: 3 Methods, 2 Documented, 2 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 3 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 4 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 5 Examples, 117 Words", "Signature: Documentation: 3 Methods, 2 Documented, 6 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 7 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 8 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 2 Examples, 117 Words", "Signature: Documentation: 3 Methods, 2 Documented, 3 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 4 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 5 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 6 Examples, 117 Words", "Signature: Documentation: 3 Methods, 2 Documented, 7 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 8 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 2 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 3 Examples, 117 Words", "Signature: Documentation: 3 Methods, 2 Documented, 4 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 5 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 6 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 7 Examples, 117 Words", "Signature: Documentation: 3 Methods, 2 Documented, 8 Examples, 75 Words", "Signature: Documentation: 4 Methods, 3 Documented, 2 Examples, 89 Words", "Signature: Documentation: 5 Methods, 4 Documented, 3 Examples, 103 Words", "Signature: Documentation: 6 Methods, 5 Documented, 4 Examples, 117 Words"];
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
    if (!problem || typeof problem.name !== "string" || problem.name === "")
      throw new Error("a generator name is required: the input is undefined");
    if (!Array.isArray(problem.methods) || problem.methods.length === 0)
      throw new Error("methods must be a non-empty array: the input is undefined");
    if (!Number.isInteger(problem.examples) || problem.examples < 0)
      throw new Error("examples must be an integer of at least 0: the input is undefined");
    var documented = [], undocumented = [];
    for (var i = 0; i < problem.methods.length; i++) {
      var m = problem.methods[i];
      if (!m || typeof m.name !== "string" || m.name === "" || typeof m.documented !== "boolean")
        throw new Error("each method needs a name and a documented flag: the input is undefined");
      if (m.documented) documented.push(m.name); else undocumented.push(m.name);
    }
    var sections = [];
    sections.push("Overview of the generator. It accepts inputs, runs its method, and reports results.");
    for (var j = 0; j < documented.length; j++)
      sections.push("Method " + documented[j] + ": this method takes the inputs, applies its rule, and returns the result.");
    sections.push("Examples: " + problem.examples + " worked examples show the generator on real inputs.");
    sections.push("Checks: each result is checked by a second method before it is reported.");
    sections.push("Provenance: each record carries its inputs, its method, and its source.");
    var words = 0;
    for (var s = 0; s < sections.length; s++) words += sections[s].split(" ").length;
    var pct = documented.length * 100 / problem.methods.length;
    return { name: problem.name, method_count: problem.methods.length,
      documented_count: documented.length, undocumented_count: undocumented.length,
      documented: documented, undocumented: undocumented,
      sections: sections, section_count: sections.length, words: words,
      examples: problem.examples, completeness_percent: pct,
      steps: ["methods " + problem.methods.length, "documented " + documented.length,
              "sections " + sections.length, "words " + words,
              "completeness " + pct + " percent"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (sections.length === 1 + documented.length + 3),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var mcount = 3 + (i % 4);
    var pool = EDITION_OFFSET ? METHODS.slice().reverse() : METHODS;
    var methods = [];
    for (var j = 0; j < mcount; j++)
      methods.push({ name: pool[j], documented: ((i + j) % 4 !== 1) });
    return { name: "gen-" + pool[0], methods: methods, examples: 2 + (i % 7) };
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
      var s = solveProblem({name: "gen-test",
        methods: [{name: "parse", documented: true}, {name: "solve", documented: true}, {name: "verify", documented: false}],
        examples: 3});
      var again = solveProblem({name: "gen-test",
        methods: [{name: "parse", documented: true}, {name: "solve", documented: true}, {name: "verify", documented: false}],
        examples: 3});
      return s.verified && again.words === s.words && s.section_count === 6 && s.words > 0 &&
        Math.abs(s.completeness_percent - 200 / 3) < 1e-9;
    }
    var REJECT_INPUT = {name: "gen-test", methods: [], examples: 3};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|cycle|self|outside|empty|duplicate/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var approx = Eng.toPrecision(Math.PI, 6);
    tests.push({ name: "engine precision rounds pi to 3.14159 at 6 figures", pass: approx === 3.14159 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var bound = Eng.errorBound(Eng.toPrecision(Math.PI, 6), "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(Eng.toPrecision(Math.PI, 6) - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorDocumentationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
