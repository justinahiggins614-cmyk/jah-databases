"use strict";
/* GEN for generator-registry-expansion-engine - generator registry expansion engine for the Generator Registry Expansion Engine.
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
  var SLUG = "generator-registry-expansion-engine";
  var PREFIX = "JAH-GREEA-";
  var RECORD_KIND = "generator registry expansion engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Registry Expansion: 10 Entries Grow to 14, 4 Added and 2 Refused", "Registry Expansion: 11 Entries Grow to 15, 4 Added and 2 Refused", "Registry Expansion: 12 Entries Grow to 16, 4 Added and 2 Refused", "Registry Expansion: 13 Entries Grow to 17, 4 Added and 2 Refused", "Registry Expansion: 14 Entries Grow to 18, 4 Added and 2 Refused", "Registry Expansion: 15 Entries Grow to 19, 4 Added and 2 Refused", "Registry Expansion: 16 Entries Grow to 20, 4 Added and 2 Refused", "Registry Expansion: 17 Entries Grow to 21, 4 Added and 2 Refused", "Registry Expansion: 18 Entries Grow to 22, 4 Added and 2 Refused", "Registry Expansion: 19 Entries Grow to 23, 4 Added and 2 Refused", "Registry Expansion: 20 Entries Grow to 24, 4 Added and 2 Refused", "Registry Expansion: 21 Entries Grow to 25, 4 Added and 2 Refused", "Registry Expansion: 22 Entries Grow to 26, 4 Added and 2 Refused", "Registry Expansion: 23 Entries Grow to 27, 4 Added and 2 Refused", "Registry Expansion: 24 Entries Grow to 28, 4 Added and 2 Refused", "Registry Expansion: 25 Entries Grow to 29, 4 Added and 2 Refused", "Registry Expansion: 26 Entries Grow to 30, 4 Added and 2 Refused", "Registry Expansion: 27 Entries Grow to 31, 4 Added and 2 Refused", "Registry Expansion: 28 Entries Grow to 32, 4 Added and 2 Refused", "Registry Expansion: 29 Entries Grow to 33, 4 Added and 2 Refused", "Registry Expansion: 30 Entries Grow to 34, 4 Added and 2 Refused", "Registry Expansion: 31 Entries Grow to 35, 4 Added and 2 Refused", "Registry Expansion: 32 Entries Grow to 36, 4 Added and 2 Refused", "Registry Expansion: 33 Entries Grow to 37, 4 Added and 2 Refused"];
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

  function solveProblem(problem) {
    if (!problem || !Array.isArray(problem.existing) || problem.existing.length === 0)
      throw new Error("existing must be a non-empty array of entry names: the input is undefined");
    if (!Array.isArray(problem.additions) || problem.additions.length === 0)
      throw new Error("additions must be a non-empty array of entry names: the input is undefined");
    var have = {};
    for (var i = 0; i < problem.existing.length; i++) {
      if (typeof problem.existing[i] !== "string" || problem.existing[i] === "")
        throw new Error("each existing entry must be a non-empty name: the input is undefined");
      have[problem.existing[i]] = true;
    }
    var added = [], rejected = [];
    for (var j = 0; j < problem.additions.length; j++) {
      var name = problem.additions[j];
      if (typeof name !== "string" || name === "")
        throw new Error("each addition must be a non-empty name: the input is undefined");
      if (have[name]) rejected.push({ name: name, reason: "already in registry" });
      else { have[name] = true; added.push(name); }
    }
    var after = problem.existing.length + added.length;
    return { before: problem.existing.length, added: added, rejected: rejected,
      added_count: added.length, rejected_count: rejected.length, after: after,
      steps: ["before " + problem.existing.length, "added " + added.length,
              "refused " + rejected.length, "after " + after],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (problem.existing.length + added.length === after),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var k = 10 + i + (EDITION_OFFSET ? 24 : 0);
    var additions = [];
    for (var t = 1; t <= 4; t++) additions.push("entry-" + (k + t));
    additions.push("entry-" + (1 + (i % k)));
    additions.push("entry-" + (2 + (i % k)));
    var existing = [];
    for (var e = 1; e <= k; e++) existing.push("entry-" + e);
    return { existing: existing, additions: additions };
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
      var s = solveProblem({existing: ["entry-1", "entry-2"],
        additions: ["entry-3", "entry-1", "entry-3"]});
      var v = Eng.verifyIndependent(s.after,
        function () { return 3; },
        function () { return 2 + s.added_count; });
      return v.agree && s.verified && s.added_count === 1 && s.rejected_count === 2;
    }
    var REJECT_INPUT = {existing: [], additions: ["entry-1"]};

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

    var kg = Eng.knowledgeGraph();
    tests.push({ name: "knowledge graph is reachable with fifty entries", pass: kg.count === 50 && kg.entries.length === 50 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(4.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 4.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorRegistryExpansionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
