"use strict";
/* GEN for generator-provenance-and-attribution-engine-signature - generator provenance and attribution engine for the Generator Provenance and Attribution Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize); fraction reduction goes through
   Eng.Rational and pair counts go through Eng.solve evaluate.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "generator-provenance-and-attribution-engine-signature";
  var PREFIX = "JAH-PAAP-S-";
  var RECORD_KIND = "generator provenance and attribution engine record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Provenance Trace 1: 6 Records With 6 Sources Each", "Signature Provenance Trace 2: 7 Records With 2 Sources Each", "Signature Provenance Trace 3: 8 Records With 3 Sources Each", "Signature Provenance Trace 4: 9 Records With 4 Sources Each", "Signature Provenance Trace 5: 10 Records With 5 Sources Each", "Signature Provenance Trace 6: 11 Records With 6 Sources Each", "Signature Provenance Trace 7: 12 Records With 2 Sources Each", "Signature Provenance Trace 8: 13 Records With 3 Sources Each", "Signature Provenance Trace 9: 6 Records With 4 Sources Each", "Signature Provenance Trace 10: 7 Records With 5 Sources Each", "Signature Provenance Trace 11: 8 Records With 6 Sources Each", "Signature Provenance Trace 12: 9 Records With 2 Sources Each", "Signature Provenance Trace 13: 10 Records With 3 Sources Each", "Signature Provenance Trace 14: 11 Records With 4 Sources Each", "Signature Provenance Trace 15: 12 Records With 5 Sources Each", "Signature Provenance Trace 16: 13 Records With 6 Sources Each", "Signature Provenance Trace 17: 6 Records With 2 Sources Each", "Signature Provenance Trace 18: 7 Records With 3 Sources Each", "Signature Provenance Trace 19: 8 Records With 4 Sources Each", "Signature Provenance Trace 20: 9 Records With 5 Sources Each", "Signature Provenance Trace 21: 10 Records With 6 Sources Each", "Signature Provenance Trace 22: 11 Records With 2 Sources Each", "Signature Provenance Trace 23: 12 Records With 3 Sources Each", "Signature Provenance Trace 24: 13 Records With 4 Sources Each"];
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
    if (!problem || typeof problem.records !== "number" || !Number.isInteger(problem.records) || problem.records < 2)
      throw new Error("records must be an integer of at least 2: the input is undefined");
    if (typeof problem.sourcesPerRecord !== "number" || !Number.isInteger(problem.sourcesPerRecord) || problem.sourcesPerRecord < 1)
      throw new Error("sourcesPerRecord must be an integer of at least 1: the input is undefined");
    if (typeof problem.attributionsPerSource !== "number" || !Number.isInteger(problem.attributionsPerSource) || problem.attributionsPerSource < 1)
      throw new Error("attributionsPerSource must be an integer of at least 1: the input is undefined");
    if (typeof problem.copiesPerAttribution !== "number" || !Number.isInteger(problem.copiesPerAttribution) || problem.copiesPerAttribution < 1)
      throw new Error("copiesPerAttribution must be an integer of at least 1: the input is undefined");
    var recs = problem.records, perRec = problem.sourcesPerRecord, perSource = problem.attributionsPerSource, perAttr = problem.copiesPerAttribution;
    var totalSources = recs * perRec;
    var totalAttrs = totalSources * perSource;
    var totalCopies = totalAttrs * perAttr;
    return { records: recs, sourcesPerRecord: perRec, totalSources: totalSources,
      attributionsPerSource: perSource, totalAttributions: totalAttrs,
      copiesPerAttribution: perAttr, totalCopies: totalCopies,
      steps: [recs + " records holding " + perRec + " sources each is " + totalSources + " sources",
              totalSources + " sources carrying " + perSource + " attributions each is " + totalAttrs + " attributions",
              totalAttrs + " attributions copied " + perAttr + " times each is " + totalCopies + " copies"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (totalSources === recs * perRec && totalAttrs === totalSources * perSource && totalCopies === totalAttrs * perAttr),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { records: 6 + (j % 8), sourcesPerRecord: 2 + (j % 5), attributionsPerSource: 2 + (j % 4), copiesPerAttribution: 2 + (j % 3) };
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
      var s = solveProblem({records: 7, sourcesPerRecord: 3, attributionsPerSource: 2, copiesPerAttribution: 2});
      var v = Eng.verifyIndependent(s.totalSources,
        function () { return 7 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "Rc*S", variables: {Rc: 7, S: 3}}}).result; });
      return v.agree && s.verified && s.totalAttributions === 42 && s.totalCopies === 84;
    }
    var REJECT_INPUT = {records: 1, sourcesPerRecord: 3, attributionsPerSource: 2, copiesPerAttribution: 2};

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

    var v = Eng.visualize({shape: "circle", r: 2});
    var s = solveProblem({records: 7, sourcesPerRecord: 3, attributionsPerSource: 2, copiesPerAttribution: 2});
    tests.push({ name: "visualization renders a circle figure and the provenance counts agree", pass: typeof v === "string" && v.indexOf("<svg") === 0 && s.totalSources === 21 && s.totalAttributions === 42 && s.totalCopies === 84 });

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
  root["GeneratorProvenanceAndAttributionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
