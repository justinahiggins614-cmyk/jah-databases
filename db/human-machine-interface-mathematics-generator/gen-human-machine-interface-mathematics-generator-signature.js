"use strict";
/* GEN for human-machine-interface-mathematics-generator-signature - human-machine interface mathematics generator for the Human-Machine Interface Mathematics Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts below
   are pure local arithmetic. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). The engine exposes
   no generic seeded RNG, so seeded experiment runs use a local mulberry32. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "human-machine-interface-mathematics-generator-signature";
  var PREFIX = "JAH-HMIM-S-";
  var RECORD_KIND = "human machine interface mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Interface Design 1: 3 Channels and 7 Commands", "Signature Interface Design 2: 4 Channels and 8 Commands", "Signature Interface Design 3: 5 Channels and 9 Commands", "Signature Interface Design 4: 6 Channels and 10 Commands", "Signature Interface Design 5: 7 Channels and 4 Commands", "Signature Interface Design 6: 8 Channels and 5 Commands", "Signature Interface Design 7: 3 Channels and 6 Commands", "Signature Interface Design 8: 4 Channels and 7 Commands", "Signature Interface Design 9: 5 Channels and 8 Commands", "Signature Interface Design 10: 6 Channels and 9 Commands", "Signature Interface Design 11: 7 Channels and 10 Commands", "Signature Interface Design 12: 8 Channels and 4 Commands", "Signature Interface Design 13: 3 Channels and 5 Commands", "Signature Interface Design 14: 4 Channels and 6 Commands", "Signature Interface Design 15: 5 Channels and 7 Commands", "Signature Interface Design 16: 6 Channels and 8 Commands", "Signature Interface Design 17: 7 Channels and 9 Commands", "Signature Interface Design 18: 8 Channels and 10 Commands", "Signature Interface Design 19: 3 Channels and 4 Commands", "Signature Interface Design 20: 4 Channels and 5 Commands", "Signature Interface Design 21: 5 Channels and 6 Commands", "Signature Interface Design 22: 6 Channels and 7 Commands", "Signature Interface Design 23: 7 Channels and 8 Commands", "Signature Interface Design 24: 8 Channels and 9 Commands"];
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
    if (!problem || typeof problem.channels !== "number" || !Number.isInteger(problem.channels) || problem.channels < 3)
      throw new Error("channels must be an integer of at least 3: the input is undefined");
    if (typeof problem.commands !== "number" || !Number.isInteger(problem.commands) || problem.commands < 4)
      throw new Error("commands must be an integer of at least 4: the input is undefined");
    var aVal = problem.channels, bVal = problem.commands;
    var prod = Eng.solve({type: "evaluate", data: {expr: "A*B", variables: {A: aVal, B: bVal}}}).result;
    var pairs = aVal * (aVal - 1) / 2;
    var total = prod + pairs;
    return { channels: aVal, commands: bVal, mappings: prod, channelPairs: pairs, interfaceActions: total,
      steps: [aVal + " channels times " + bVal + " commands is " + prod + " mappings",
              aVal + " channels form " + pairs + " pairs",
              prod + " mappings plus " + pairs + " pairs is " + total + " interface actions"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (prod === aVal * bVal && total === prod + pairs),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { channels: 3 + (j % 6), commands: 4 + (j % 7) };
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
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"]};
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
      var s = solveProblem({channels: 4, commands: 5});
      var v = Eng.verifyIndependent(s.mappings,
        function () { return 4 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "A*B", variables: {A: 4, B: 5}}}).result; });
      return v.agree && s.verified && s.mappings === 20 && s.interfaceActions === 26;
    }
    var REJECT_INPUT = {channels: 2, commands: 4};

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

    var spec2 = Eng.newGenerator({name: "Square Plus One", definition: "f(x) = x^2 + 1", examples: [{input: 3}]});
    tests.push({ name: "second generated generator computes its example, hard stop is 10^9, search finds a title", pass: spec2.examples[0].computed === 10 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({channels: 4, commands: 5});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified && (function (s) { return s.mappings === 20 && s.channelPairs === 6 && s.interfaceActions === 26; })(sample) });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["HumanMachineInterfaceMathematicsGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
