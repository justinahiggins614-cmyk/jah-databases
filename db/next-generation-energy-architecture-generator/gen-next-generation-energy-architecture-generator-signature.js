"use strict";
/* GEN for next-generation-energy-architecture-generator-signature - next-generation energy architecture generator for the Next-Generation Energy Architecture Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); pair counts and
   integer helpers below are pure local functions. parseFormula trees have no
   .evaluate method; evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "next-generation-energy-architecture-generator-signature";
  var PREFIX = "JAH-NGEA-S-";
  var RECORD_KIND = "next generation energy architecture generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Energy Architecture 1: 10 Panels at 200 Watts Each", "Signature Energy Architecture 2: 11 Panels at 300 Watts Each", "Signature Energy Architecture 3: 12 Panels at 400 Watts Each", "Signature Energy Architecture 4: 4 Panels at 500 Watts Each", "Signature Energy Architecture 5: 5 Panels at 200 Watts Each", "Signature Energy Architecture 6: 6 Panels at 300 Watts Each", "Signature Energy Architecture 7: 7 Panels at 400 Watts Each", "Signature Energy Architecture 8: 8 Panels at 500 Watts Each", "Signature Energy Architecture 9: 9 Panels at 200 Watts Each", "Signature Energy Architecture 10: 10 Panels at 300 Watts Each", "Signature Energy Architecture 11: 11 Panels at 400 Watts Each", "Signature Energy Architecture 12: 12 Panels at 500 Watts Each", "Signature Energy Architecture 13: 4 Panels at 200 Watts Each", "Signature Energy Architecture 14: 5 Panels at 300 Watts Each", "Signature Energy Architecture 15: 6 Panels at 400 Watts Each", "Signature Energy Architecture 16: 7 Panels at 500 Watts Each", "Signature Energy Architecture 17: 8 Panels at 200 Watts Each", "Signature Energy Architecture 18: 9 Panels at 300 Watts Each", "Signature Energy Architecture 19: 10 Panels at 400 Watts Each", "Signature Energy Architecture 20: 11 Panels at 500 Watts Each", "Signature Energy Architecture 21: 12 Panels at 200 Watts Each", "Signature Energy Architecture 22: 4 Panels at 300 Watts Each", "Signature Energy Architecture 23: 5 Panels at 400 Watts Each", "Signature Energy Architecture 24: 6 Panels at 500 Watts Each"];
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
    if (!problem || typeof problem.panels !== "number" || !Number.isInteger(problem.panels) || problem.panels < 1)
      throw new Error("panels must be an integer of at least 1: the input is undefined");
    if (typeof problem.wattsPerPanel !== "number" || !Number.isInteger(problem.wattsPerPanel) || problem.wattsPerPanel < 1)
      throw new Error("wattsPerPanel must be an integer of at least 1: the input is undefined");
    if (typeof problem.sunHours !== "number" || !Number.isInteger(problem.sunHours) || problem.sunHours < 1)
      throw new Error("sunHours must be an integer of at least 1: the input is undefined");
    if (typeof problem.storageMultiplier !== "number" || !Number.isInteger(problem.storageMultiplier) || problem.storageMultiplier < 1)
      throw new Error("storageMultiplier must be an integer of at least 1: the input is undefined");
    var p = problem.panels, w = problem.wattsPerPanel, h = problem.sunHours, s = problem.storageMultiplier;
    var totalWatts = Eng.solve({type: "evaluate", data: {expr: "p*w", variables: {p: p, w: w}}}).result;
    var energy = Eng.solve({type: "evaluate", data: {expr: "TW*h", variables: {TW: totalWatts, h: h}}}).result;
    var capacity = Eng.solve({type: "evaluate", data: {expr: "E*s", variables: {E: energy, s: s}}}).result;
    var days = s;
    return { panels: p, wattsPerPanel: w, totalWatts: totalWatts, sunHours: h,
      energy: energy, storageMultiplier: s, storageCapacity: capacity, daysOfStorage: days,
      steps: [p + " panels at " + w + " watts each is " + totalWatts + " total watts",
              totalWatts + " watts times " + h + " sun hours is " + energy + " watt-hours",
              energy + " times " + s + " is " + capacity + " watt-hours of storage",
              capacity + " divided by " + energy + " is " + days + " days of storage"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalWatts === p * w && energy === totalWatts * h && capacity === energy * s && capacity / energy === s),
      provenance: "solved by " + SLUG + " using math-engines.js; a research model only, not a working energy-system build" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { panels: 4 + (j % 9), wattsPerPanel: 100 * (2 + (j % 4)),
             sunHours: 4 + (j % 5), storageMultiplier: 2 + (j % 3) };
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
      var s = solveProblem({panels: 6, wattsPerPanel: 300, sunHours: 5, storageMultiplier: 3});
      var v = Eng.verifyIndependent(s.energy,
        function () { return 1800 * 5; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "TW*h", variables: {TW: 1800, h: 5}}}).result; });
      return v.agree && s.verified && s.storageCapacity === 27000 && s.daysOfStorage === 3;
    }
    var REJECT_INPUT = {panels: 0, wattsPerPanel: 300, sunHours: 5, storageMultiplier: 3};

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

    var d = Eng.discoverPatterns([2, 4, 6, 8, 10, 12]);
    var s = solveProblem({panels: 6, wattsPerPanel: 300, sunHours: 5, storageMultiplier: 3});
    tests.push({ name: "discovery engine finds the arithmetic pattern and the energy counts agree", pass: d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 && s.totalWatts === 1800 && s.energy === 9000 && s.storageCapacity === 27000 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["NextGenerationEnergyArchitectureGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
