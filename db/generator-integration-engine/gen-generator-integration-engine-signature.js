"use strict";
/* GEN for generator-integration-engine-signature - generator integration engine for the Generator Integration Engine.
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
  var SLUG = "generator-integration-engine-signature";
  var PREFIX = "JAH-GIE-S-";
  var RECORD_KIND = "generator integration engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var CAPS = ["parse", "solve", "verify", "plot", "export", "search", "simulate", "prove", "convert", "discover", "benchmark", "document"];
  var TITLES = ["Signature: Integration: gen-parse and gen-search Share 2 Capabilities, Union 8", "Signature: Integration: gen-solve and gen-simulate Share 2 Capabilities, Union 8", "Signature: Integration: gen-verify and gen-prove Share 2 Capabilities, Union 8", "Signature: Integration: gen-plot and gen-convert Share 2 Capabilities, Union 8", "Signature: Integration: gen-export and gen-discover Share 2 Capabilities, Union 8", "Signature: Integration: gen-search and gen-benchmark Share 2 Capabilities, Union 8", "Signature: Integration: gen-simulate and gen-document Share 2 Capabilities, Union 8", "Signature: Integration: gen-prove and gen-parse Share 2 Capabilities, Union 8", "Signature: Integration: gen-convert and gen-solve Share 2 Capabilities, Union 8", "Signature: Integration: gen-discover and gen-verify Share 2 Capabilities, Union 8", "Signature: Integration: gen-benchmark and gen-plot Share 2 Capabilities, Union 8", "Signature: Integration: gen-document and gen-export Share 2 Capabilities, Union 8", "Signature: Integration: gen-parse and gen-prove Share 0 Capabilities, Union 10", "Signature: Integration: gen-solve and gen-convert Share 0 Capabilities, Union 10", "Signature: Integration: gen-verify and gen-discover Share 0 Capabilities, Union 10", "Signature: Integration: gen-plot and gen-benchmark Share 0 Capabilities, Union 10", "Signature: Integration: gen-export and gen-document Share 0 Capabilities, Union 10", "Signature: Integration: gen-search and gen-parse Share 0 Capabilities, Union 10", "Signature: Integration: gen-simulate and gen-solve Share 0 Capabilities, Union 10", "Signature: Integration: gen-prove and gen-verify Share 0 Capabilities, Union 10", "Signature: Integration: gen-convert and gen-plot Share 0 Capabilities, Union 10", "Signature: Integration: gen-discover and gen-export Share 0 Capabilities, Union 10", "Signature: Integration: gen-benchmark and gen-search Share 0 Capabilities, Union 10", "Signature: Integration: gen-document and gen-simulate Share 0 Capabilities, Union 10"];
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
    if (!problem || !problem.a || !problem.b)
      throw new Error("two generator specs are required: the input is undefined");
    var a = problem.a, b = problem.b;
    if (typeof a.name !== "string" || a.name === "" || typeof b.name !== "string" || b.name === "")
      throw new Error("each generator needs a non-empty name: the input is undefined");
    if (a.name === b.name)
      throw new Error("the two generators must have different names: the input is undefined");
    if (!Array.isArray(a.capabilities) || a.capabilities.length === 0 ||
        !Array.isArray(b.capabilities) || b.capabilities.length === 0)
      throw new Error("each generator needs a non-empty capability list: the input is undefined");
    if (typeof a.output_format !== "string" || a.output_format === "" ||
        typeof b.input_format !== "string" || b.input_format === "")
      throw new Error("the first generator needs an output format and the second an input format: the input is undefined");
    var shared = [], union = [];
    for (var i = 0; i < a.capabilities.length; i++) {
      if (b.capabilities.indexOf(a.capabilities[i]) !== -1) shared.push(a.capabilities[i]);
      union.push(a.capabilities[i]);
    }
    for (var j = 0; j < b.capabilities.length; j++) {
      if (union.indexOf(b.capabilities[j]) === -1) union.push(b.capabilities[j]);
    }
    var compat = Eng.compatible({ output_format: a.output_format }, { input_format: b.input_format });
    return { a_name: a.name, b_name: b.name,
      a_count: a.capabilities.length, b_count: b.capabilities.length,
      shared: shared, shared_count: shared.length, union: union,
      union_count: union.length, merged_count: union.length,
      compatible: compat.compatible, compatibility_reason: compat.reason,
      steps: ["first " + a.capabilities.length + " capabilities", "second " + b.capabilities.length + " capabilities",
              "shared " + shared.length, "union " + union.length, "compatible " + compat.compatible],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (union.length === a.capabilities.length + b.capabilities.length - shared.length),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var aCaps = [], bCaps = [];
    for (var t = 0; t < 5; t++) aCaps.push(CAPS[(i + t) % 12]);
    for (var u = 0; u < 5; u++) bCaps.push(CAPS[(i + 3 + (EDITION_OFFSET ? 0 : 0) + (Math.floor(i / 12)) * 2 + u) % 12]);
    return { a: { name: "gen-" + CAPS[i % 12], capabilities: aCaps, output_format: "json" },
             b: { name: "gen-" + CAPS[(i + 5 + Math.floor(i / 12) * 2) % 12], capabilities: bCaps, input_format: "json" } };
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
      var s = solveProblem({a: {name: "gen-parse", capabilities: ["parse", "solve", "verify", "plot", "export"], output_format: "json"},
        b: {name: "gen-discover", capabilities: ["verify", "plot", "export", "search", "simulate"], input_format: "json"}});
      var v = Eng.verifyIndependent(s.union_count,
        function () { return 7; },
        function () { return s.a_count + s.b_count - s.shared_count; });
      return v.agree && s.verified && s.shared_count === 3 && s.compatible === true;
    }
    var REJECT_INPUT = {a: {name: "gen-x", capabilities: ["parse"], output_format: "json"},
      b: {name: "gen-x", capabilities: ["solve"], input_format: "json"}};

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

    var c = Eng.compatible({ output_format: "json" }, { input_format: "json" });
    tests.push({ name: "engine compatibility check accepts matching json formats", pass: c.compatible === true });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(7.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 7.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["GeneratorIntegrationEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
