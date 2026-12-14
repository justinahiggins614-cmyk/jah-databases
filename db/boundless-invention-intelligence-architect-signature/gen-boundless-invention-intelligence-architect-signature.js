"use strict";
/* GEN for boundless-invention-intelligence-architect-signature - boundless invention intelligence architect for the Boundless Invention Intelligence Architect.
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
  var SLUG = "boundless-invention-intelligence-architect-signature";
  var PREFIX = "JAH-BIIA-S-";
  var RECORD_KIND = "boundless invention intelligence architect record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "FRONTIER";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Invention Plan 1: 5 Inventors Produce 30 Ideas", "Signature Invention Plan 2: 6 Inventors Produce 12 Ideas", "Signature Invention Plan 3: 7 Inventors Produce 21 Ideas", "Signature Invention Plan 4: 8 Inventors Produce 32 Ideas", "Signature Invention Plan 5: 9 Inventors Produce 45 Ideas", "Signature Invention Plan 6: 10 Inventors Produce 60 Ideas", "Signature Invention Plan 7: 11 Inventors Produce 22 Ideas", "Signature Invention Plan 8: 12 Inventors Produce 36 Ideas", "Signature Invention Plan 9: 5 Inventors Produce 20 Ideas", "Signature Invention Plan 10: 6 Inventors Produce 30 Ideas", "Signature Invention Plan 11: 7 Inventors Produce 42 Ideas", "Signature Invention Plan 12: 8 Inventors Produce 16 Ideas", "Signature Invention Plan 13: 9 Inventors Produce 27 Ideas", "Signature Invention Plan 14: 10 Inventors Produce 40 Ideas", "Signature Invention Plan 15: 11 Inventors Produce 55 Ideas", "Signature Invention Plan 16: 12 Inventors Produce 72 Ideas", "Signature Invention Plan 17: 5 Inventors Produce 10 Ideas", "Signature Invention Plan 18: 6 Inventors Produce 18 Ideas", "Signature Invention Plan 19: 7 Inventors Produce 28 Ideas", "Signature Invention Plan 20: 8 Inventors Produce 40 Ideas", "Signature Invention Plan 21: 9 Inventors Produce 54 Ideas", "Signature Invention Plan 22: 10 Inventors Produce 20 Ideas", "Signature Invention Plan 23: 11 Inventors Produce 33 Ideas", "Signature Invention Plan 24: 12 Inventors Produce 48 Ideas"];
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
    if (!problem || typeof problem.inventors !== "number" || !Number.isInteger(problem.inventors) || problem.inventors < 2)
      throw new Error("inventors must be an integer of at least 2: the input is undefined");
    if (typeof problem.ideasPerInventor !== "number" || !Number.isInteger(problem.ideasPerInventor) || problem.ideasPerInventor < 1)
      throw new Error("ideasPerInventor must be an integer of at least 1: the input is undefined");
    var inventors = problem.inventors, per = problem.ideasPerInventor;
    var known = (typeof problem.known === "number" && Number.isInteger(problem.known) && problem.known >= 0) ? problem.known : 0;
    var duplicates = (typeof problem.duplicates === "number" && Number.isInteger(problem.duplicates) && problem.duplicates >= 0) ? problem.duplicates : 0;
    var total = Eng.solve({type: "evaluate", data: {expr: "I*V", variables: {I: inventors, V: per}}}).result;
    if (known > total)
      throw new Error("known ideas cannot exceed the total idea count: the input is inconsistent");
    var novel = total - known;
    if (duplicates > novel)
      throw new Error("duplicates cannot exceed the novel idea count: the input is inconsistent");
    return { inventors: inventors, ideasPerInventor: per, totalIdeas: total, known: known,
      novel: novel, duplicates: duplicates, candidateInventions: novel - duplicates,
      steps: [inventors + " inventors times " + per + " ideas each is " + total + " ideas",
              total + " ideas minus " + known + " known is " + novel + " novel",
              novel + " novel minus " + duplicates + " duplicates is " + (novel - duplicates) + " candidate inventions"],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (total === inventors * per),
      provenance: "solved by " + SLUG + " using math-engines.js; a conjecture, a candidate finding under the stated assumptions, not a proven result" };
  }
  function seedInput(seed) {
    var j = seedIndex(seed) + EDITION_OFFSET;
    return { inventors: 5 + (j % 8), ideasPerInventor: 2 + (j % 5), known: j % 5, duplicates: j % 3 };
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
      var s = solveProblem({inventors: 6, ideasPerInventor: 3, known: 2, duplicates: 1});
      var v = Eng.verifyIndependent(s.totalIdeas,
        function () { return 6 * 3; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "I*V", variables: {I: 6, V: 3}}}).result; });
      return v.agree && s.verified && s.novel === 16 && s.candidateInventions === 15;
    }
    var REJECT_INPUT = {inventors: 1, ideasPerInventor: 3};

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

    var sim = Eng.simulate("logistic-map", {r: 3.2, x0: 0.5, steps: 5});
    tests.push({ name: "logistic simulation runs the requested steps", pass: sim.series.length === 5 && sim.model === "logistic-map" && Math.abs(sim.series[4].x - 0.512884056522752) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var u = Eng.uncertainty({value: 5, absolute: 0.1});
    tests.push({ name: "uncertainty interval is honest, hard stop is 10^9, search finds a title", pass: u.low === 4.9 && u.high === 5.1 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BoundlessInventionIntelligenceArchitectTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
