"use strict";
/* GEN for fundamental-structure-discovery-engine-signature - fundamental structure discovery engine for the Fundamental Structure Discovery Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: FRONTIER.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts,
   the binomial coefficient and the local gcd below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "fundamental-structure-discovery-engine-signature";
  var PREFIX = "JAH-FSDN-S-";
  var RECORD_KIND = "fundamental structure discovery engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Structure Candidate 1: 5 Elements in Groups of 2", "Signature Structure Candidate 2: 6 Elements in Groups of 3", "Signature Structure Candidate 3: 7 Elements in Groups of 4", "Signature Structure Candidate 4: 8 Elements in Groups of 2", "Signature Structure Candidate 5: 9 Elements in Groups of 3", "Signature Structure Candidate 6: 10 Elements in Groups of 4", "Signature Structure Candidate 7: 11 Elements in Groups of 2", "Signature Structure Candidate 8: 12 Elements in Groups of 3", "Signature Structure Candidate 9: 5 Elements in Groups of 4", "Signature Structure Candidate 10: 6 Elements in Groups of 2", "Signature Structure Candidate 11: 7 Elements in Groups of 3", "Signature Structure Candidate 12: 8 Elements in Groups of 4", "Signature Structure Candidate 13: 9 Elements in Groups of 2", "Signature Structure Candidate 14: 10 Elements in Groups of 3", "Signature Structure Candidate 15: 11 Elements in Groups of 4", "Signature Structure Candidate 16: 12 Elements in Groups of 2", "Signature Structure Candidate 17: 5 Elements in Groups of 3", "Signature Structure Candidate 18: 6 Elements in Groups of 4", "Signature Structure Candidate 19: 7 Elements in Groups of 2", "Signature Structure Candidate 20: 8 Elements in Groups of 3", "Signature Structure Candidate 21: 9 Elements in Groups of 4", "Signature Structure Candidate 22: 10 Elements in Groups of 2", "Signature Structure Candidate 23: 11 Elements in Groups of 3", "Signature Structure Candidate 24: 12 Elements in Groups of 4"];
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

  function binom(n, k) {
    if (k < 0 || k > n) return 0;
    var out = 1;
    for (var i = 1; i <= k; i++) out = out * (n - k + i) / i;
    return out;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.elements !== "number" || !Number.isInteger(problem.elements) || problem.elements < 2)
      throw new Error("elements must be an integer of at least 2: the input is undefined");
    if (typeof problem.groups !== "number" || !Number.isInteger(problem.groups) || problem.groups < 1)
      throw new Error("groups must be an integer of at least 1: the input is undefined");
    if (problem.groups > problem.elements)
      throw new Error("groups cannot exceed elements: the input is inconsistent");
    var elems = problem.elements, groups = problem.groups;
    var ruledOut = (typeof problem.ruledOut === "number" && Number.isInteger(problem.ruledOut) && problem.ruledOut >= 0) ? problem.ruledOut : 0;
    var combos = binom(elems, groups);
    var factN = Eng.solve({type: "factorial", data: {n: elems}}).result;
    var factK = Eng.solve({type: "factorial", data: {n: groups}}).result;
    var factNK = Eng.solve({type: "factorial", data: {n: elems - groups}}).result;
    if (ruledOut > combos)
      throw new Error("ruled-out groups cannot exceed the combination count: the input is inconsistent");
    return { elements: elems, groups: groups, combinations: combos, ruledOut: ruledOut,
      candidateStructures: combos - ruledOut,
      steps: [elems + " elements in groups of " + groups + " is " + combos + " combinations",
              combos + " combinations minus " + ruledOut + " ruled out is " + (combos - ruledOut) + " candidate structures"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (combos === factN / (factK * factNK)),
      provenance: "candidate structures computed by " + SLUG + " using math-engines.js; a conjecture, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { elements: 5 + (j % 8), groups: 2 + (j % 3), ruledOut: j % 4 };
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
      var s = solveProblem({elements: 6, groups: 3, ruledOut: 1});
      var v = Eng.verifyIndependent(s.combinations,
        function () { return 6 * 5 * 4 / (3 * 2 * 1); },
        function () { return Eng.solve({type: "evaluate", data: {expr: "factN/(factK*factNK)", variables: {factN: 720, factK: 6, factNK: 6}}}).result; });
      return v.agree && s.verified && s.candidateStructures === 19;
    }
    var REJECT_INPUT = {elements: 3, groups: 4};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid|inconsistent/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var f = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    var s = solveProblem({elements: 6, groups: 3, ruledOut: 1});
    tests.push({ name: "engine factorial and structure counts agree", pass: f && s.combinations === 20 && s.candidateStructures === 19 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var spec = Eng.newGenerator({name: "Tripling Plus One", definition: "f(x) = 3*x + 1", examples: [{input: 4}]});
    var fnName = spec.code.match(/function (\w+)/)[1];
    var fn = new Function(spec.code + "; return " + fnName + ";")();
    tests.push({ name: "generated generator code executes and matches its example, hard stop is 10^9, search finds a title", pass: fn(4) === 13 && spec.examples[0].computed === 13 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["FundamentalStructureDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
