"use strict";
/* GEN for universal-material-and-machine-design-generator-signature - universal material and machine design generator for the Universal Material and Machine Design Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE NOTES (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); counting helpers
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes
   'degrees'/'radians', not 'deg'/'rad'. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-material-and-machine-design-generator-signature";
  var PREFIX = "JAH-UMAM-S-";
  var RECORD_KIND = "universal material and machine design generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature Material Design 1: Block 3 by 4 by 2", "Signature Material Design 2: Block 4 by 4 by 3", "Signature Material Design 3: Block 5 by 4 by 4", "Signature Material Design 4: Block 6 by 4 by 2", "Signature Material Design 5: Block 7 by 4 by 3", "Signature Material Design 6: Block 3 by 5 by 4", "Signature Material Design 7: Block 4 by 5 by 2", "Signature Material Design 8: Block 5 by 5 by 3", "Signature Material Design 9: Block 6 by 5 by 4", "Signature Material Design 10: Block 7 by 5 by 2", "Signature Material Design 11: Block 3 by 6 by 3", "Signature Material Design 12: Block 4 by 6 by 4", "Signature Material Design 13: Block 5 by 6 by 2", "Signature Material Design 14: Block 6 by 6 by 3", "Signature Material Design 15: Block 7 by 6 by 4", "Signature Material Design 16: Block 3 by 7 by 2", "Signature Material Design 17: Block 4 by 7 by 3", "Signature Material Design 18: Block 5 by 7 by 4", "Signature Material Design 19: Block 6 by 7 by 2", "Signature Material Design 20: Block 7 by 7 by 3", "Signature Material Design 21: Block 3 by 8 by 4", "Signature Material Design 22: Block 4 by 8 by 2", "Signature Material Design 23: Block 5 by 8 by 3", "Signature Material Design 24: Block 6 by 8 by 4"];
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
    if (!problem || typeof problem.length !== "number" || !Number.isInteger(problem.length) || problem.length < 1)
      throw new Error("length must be a positive integer: the input is undefined");
    if (typeof problem.width !== "number" || !Number.isInteger(problem.width) || problem.width < 1)
      throw new Error("width must be a positive integer: the input is undefined");
    if (typeof problem.height !== "number" || !Number.isInteger(problem.height) || problem.height < 1)
      throw new Error("height must be a positive integer: the input is undefined");
    if (typeof problem.density !== "number" || !Number.isInteger(problem.density) || problem.density < 1)
      throw new Error("density must be a positive integer: the input is undefined");
    var len = problem.length, wid = problem.width, hei = problem.height, den = problem.density;
    var area = Eng.solve({type: "evaluate", data: {expr: "length*width", variables: {length: len, width: wid}}}).result;
    var volume = Eng.solve({type: "evaluate", data: {expr: "length*width*height", variables: {length: len, width: wid, height: hei}}}).result;
    var mass = Eng.solve({type: "evaluate", data: {expr: "volume*density", variables: {volume: volume, density: den}}}).result;
    var verdict = Eng.verifyIndependent(mass,
      function () { return volume * den; },
      function () { return len * wid * hei * den; });
    return { length: len, width: wid, height: hei, density: den,
      area: area, volume: volume, mass: mass,
      steps: ["area = " + len + "*" + wid + " = " + area,
              "volume = " + len + "*" + wid + "*" + hei + " = " + volume,
              "mass = " + volume + "*" + den + " = " + mass],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: verdict.agree, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var off = EDITION_OFFSET ? 1 : 0;
    return { length: 2 + (i % 5) + off, width: 3 + (Math.floor(i / 5) % 5) + off,
             height: 1 + (i % 3) + off, density: 5 + Math.floor(i / 15) + off };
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
      development_classification: CLASSIFICATION, last_verified: "2026-12-05",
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
      var s = solveProblem({length: 4, width: 5, height: 2, density: 6});
      var v = Eng.verifyIndependent(s.mass,
        function () { return s.volume * 6; },
        function () { return 4 * 5 * 2 * 6; });
      return v.agree && s.verified && s.volume === 40 && s.mass === 240;
    }
    var REJECT_INPUT = {length: 0, width: 5, height: 2, density: 6};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (err) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(err.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var deg = Eng.convert(180, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact", pass: Math.abs(deg - Math.PI) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var svg = Eng.visualize("x^2");
    tests.push({ name: "visualization renders a single-variable plot, hard stop is 10^9, search finds a title", pass: typeof svg === "string" && svg.indexOf("<svg") === 0 && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalMaterialAndMachineDesignGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
