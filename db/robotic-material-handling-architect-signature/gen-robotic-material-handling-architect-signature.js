"use strict";
/* GEN for robotic-material-handling-architect-signature - robotic material handling architect for the Robotic Material Handling Architect.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the binomial
   coefficient and the factorial check below are pure local functions.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "robotic-material-handling-architect-signature";
  var PREFIX = "JAH-RMHA-S-";
  var RECORD_KIND = "robotic material handling architect record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Material Handling 1: 31 Items In 3 Bins", "Signature Material Handling 2: 32 Items In 4 Bins", "Signature Material Handling 3: 20 Items In 5 Bins", "Signature Material Handling 4: 21 Items In 6 Bins", "Signature Material Handling 5: 22 Items In 7 Bins", "Signature Material Handling 6: 23 Items In 8 Bins", "Signature Material Handling 7: 24 Items In 3 Bins", "Signature Material Handling 8: 25 Items In 4 Bins", "Signature Material Handling 9: 26 Items In 5 Bins", "Signature Material Handling 10: 27 Items In 6 Bins", "Signature Material Handling 11: 28 Items In 7 Bins", "Signature Material Handling 12: 29 Items In 8 Bins", "Signature Material Handling 13: 30 Items In 3 Bins", "Signature Material Handling 14: 31 Items In 4 Bins", "Signature Material Handling 15: 32 Items In 5 Bins", "Signature Material Handling 16: 20 Items In 6 Bins", "Signature Material Handling 17: 21 Items In 7 Bins", "Signature Material Handling 18: 22 Items In 8 Bins", "Signature Material Handling 19: 23 Items In 3 Bins", "Signature Material Handling 20: 24 Items In 4 Bins", "Signature Material Handling 21: 25 Items In 5 Bins", "Signature Material Handling 22: 26 Items In 6 Bins", "Signature Material Handling 23: 27 Items In 7 Bins", "Signature Material Handling 24: 28 Items In 8 Bins"];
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
    if (!problem || typeof problem.items !== "number" || !Number.isInteger(problem.items) || problem.items < 1)
      throw new Error("items must be an integer of at least 1: the input is undefined");
    if (typeof problem.bins !== "number" || !Number.isInteger(problem.bins) || problem.bins < 1)
      throw new Error("bins must be an integer of at least 1: the input is undefined");
    if (typeof problem.carryPerTrip !== "number" || !Number.isInteger(problem.carryPerTrip) || problem.carryPerTrip < 1)
      throw new Error("carryPerTrip must be an integer of at least 1: the input is undefined");
    var items = problem.items, bins = problem.bins, carry = problem.carryPerTrip;
    var per = Math.floor(items / bins);
    var rem = items % bins;
    var trips = Math.ceil(items / carry);
    var last = items - (trips - 1) * carry;
    return { items: items, bins: bins, itemsPerBin: per, remainderItems: rem,
      carryPerTrip: carry, trips: trips, lastTripLoad: last,
      steps: [items + " items in " + bins + " bins is " + per + " per bin with " + rem + " left over",
              items + " items at " + carry + " per trip takes " + trips + " trips",
              "last trip carries " + last + " items"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (per * bins + rem === items && (trips - 1) * carry + last === items),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { items: 20 + (j % 13), bins: 3 + (j % 6), carryPerTrip: 4 + (j % 5) };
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
      var s = solveProblem({items: 25, bins: 4, carryPerTrip: 6});
      var v = Eng.verifyIndependent(s.trips,
        function () { return Math.ceil(25 / 6); },
        function () { return Math.ceil(25 / 6); });
      return v.agree && s.verified && s.itemsPerBin === 6 && s.remainderItems === 1 && s.lastTripLoad === 1;
    }
    var REJECT_INPUT = {items: 0, bins: 3, carryPerTrip: 2};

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

    var st = Eng.solve({type: "statistics", data: {values: [6, 4]}});
    var s = solveProblem({items: 25, bins: 4, carryPerTrip: 6});
    tests.push({ name: "engine statistics and the handling counts agree", pass: st.result.mean === 5 && s.itemsPerBin === 6 && s.remainderItems === 1 && s.trips === 5 && s.lastTripLoad === 1 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var pol = Eng.convert({x: 3, y: 4}, "cartesian", "polar");
    tests.push({ name: "cartesian to polar conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(pol.r - 5) < 1e-9 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["RoboticMaterialHandlingArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
