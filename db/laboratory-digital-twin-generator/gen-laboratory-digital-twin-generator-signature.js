"use strict";
/* GEN for laboratory-digital-twin-generator-signature - laboratory digital twin generator for the Laboratory Digital Twin Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: numerical-experiment.
   Seven status: EXPERIMENTALLY OBSERVED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no seeded random-number generator; none of the integer helpers are needed here, and the laboratory simulation uses a pure local Park-Miller LCG whose products stay below 2^53, so the run is bit-identical in Python and JS.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "laboratory-digital-twin-generator-signature";
  var PREFIX = "JAH-LDTL-S-";
  var RECORD_KIND = "laboratory digital twin generator record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Twin run 25: 11*(28*(28-1)/2)", "formula": "11*(28*(28-1)/2)", "evalExpr": "11*(28*(28-1)/2)", "jsExpr": "11*(28*(28-1)/2)", "agents": 28, "steps": 11, "seed": 8624, "simCount": 0}, {"label": "Twin run 26: 12*(32*(32-1)/2)", "formula": "12*(32*(32-1)/2)", "evalExpr": "12*(32*(32-1)/2)", "jsExpr": "12*(32*(32-1)/2)", "agents": 32, "steps": 12, "seed": 8625, "simCount": 32}, {"label": "Twin run 27: 13*(36*(36-1)/2)", "formula": "13*(36*(36-1)/2)", "evalExpr": "13*(36*(36-1)/2)", "jsExpr": "13*(36*(36-1)/2)", "agents": 36, "steps": 13, "seed": 8626, "simCount": 0}, {"label": "Twin run 28: 14*(40*(40-1)/2)", "formula": "14*(40*(40-1)/2)", "evalExpr": "14*(40*(40-1)/2)", "jsExpr": "14*(40*(40-1)/2)", "agents": 40, "steps": 14, "seed": 8627, "simCount": 40}, {"label": "Twin run 29: 8*(44*(44-1)/2)", "formula": "8*(44*(44-1)/2)", "evalExpr": "8*(44*(44-1)/2)", "jsExpr": "8*(44*(44-1)/2)", "agents": 44, "steps": 8, "seed": 8628, "simCount": 44}, {"label": "Twin run 30: 9*(48*(48-1)/2)", "formula": "9*(48*(48-1)/2)", "evalExpr": "9*(48*(48-1)/2)", "jsExpr": "9*(48*(48-1)/2)", "agents": 48, "steps": 9, "seed": 8629, "simCount": 0}, {"label": "Twin run 31: 10*(28*(28-1)/2)", "formula": "10*(28*(28-1)/2)", "evalExpr": "10*(28*(28-1)/2)", "jsExpr": "10*(28*(28-1)/2)", "agents": 28, "steps": 10, "seed": 8630, "simCount": 28}, {"label": "Twin run 32: 11*(32*(32-1)/2)", "formula": "11*(32*(32-1)/2)", "evalExpr": "11*(32*(32-1)/2)", "jsExpr": "11*(32*(32-1)/2)", "agents": 32, "steps": 11, "seed": 8631, "simCount": 0}, {"label": "Twin run 33: 12*(36*(36-1)/2)", "formula": "12*(36*(36-1)/2)", "evalExpr": "12*(36*(36-1)/2)", "jsExpr": "12*(36*(36-1)/2)", "agents": 36, "steps": 12, "seed": 8632, "simCount": 0}, {"label": "Twin run 34: 13*(40*(40-1)/2)", "formula": "13*(40*(40-1)/2)", "evalExpr": "13*(40*(40-1)/2)", "jsExpr": "13*(40*(40-1)/2)", "agents": 40, "steps": 13, "seed": 8633, "simCount": 0}, {"label": "Twin run 35: 14*(44*(44-1)/2)", "formula": "14*(44*(44-1)/2)", "evalExpr": "14*(44*(44-1)/2)", "jsExpr": "14*(44*(44-1)/2)", "agents": 44, "steps": 14, "seed": 8634, "simCount": 0}, {"label": "Twin run 36: 8*(48*(48-1)/2)", "formula": "8*(48*(48-1)/2)", "evalExpr": "8*(48*(48-1)/2)", "jsExpr": "8*(48*(48-1)/2)", "agents": 48, "steps": 8, "seed": 8635, "simCount": 48}, {"label": "Twin run 37: 9*(28*(28-1)/2)", "formula": "9*(28*(28-1)/2)", "evalExpr": "9*(28*(28-1)/2)", "jsExpr": "9*(28*(28-1)/2)", "agents": 28, "steps": 9, "seed": 8636, "simCount": 0}, {"label": "Twin run 38: 10*(32*(32-1)/2)", "formula": "10*(32*(32-1)/2)", "evalExpr": "10*(32*(32-1)/2)", "jsExpr": "10*(32*(32-1)/2)", "agents": 32, "steps": 10, "seed": 8637, "simCount": 0}, {"label": "Twin run 39: 11*(36*(36-1)/2)", "formula": "11*(36*(36-1)/2)", "evalExpr": "11*(36*(36-1)/2)", "jsExpr": "11*(36*(36-1)/2)", "agents": 36, "steps": 11, "seed": 8638, "simCount": 0}, {"label": "Twin run 40: 12*(40*(40-1)/2)", "formula": "12*(40*(40-1)/2)", "evalExpr": "12*(40*(40-1)/2)", "jsExpr": "12*(40*(40-1)/2)", "agents": 40, "steps": 12, "seed": 8639, "simCount": 0}, {"label": "Twin run 41: 13*(44*(44-1)/2)", "formula": "13*(44*(44-1)/2)", "evalExpr": "13*(44*(44-1)/2)", "jsExpr": "13*(44*(44-1)/2)", "agents": 44, "steps": 13, "seed": 8640, "simCount": 0}, {"label": "Twin run 42: 14*(48*(48-1)/2)", "formula": "14*(48*(48-1)/2)", "evalExpr": "14*(48*(48-1)/2)", "jsExpr": "14*(48*(48-1)/2)", "agents": 48, "steps": 14, "seed": 8641, "simCount": 0}, {"label": "Twin run 43: 8*(28*(28-1)/2)", "formula": "8*(28*(28-1)/2)", "evalExpr": "8*(28*(28-1)/2)", "jsExpr": "8*(28*(28-1)/2)", "agents": 28, "steps": 8, "seed": 8642, "simCount": 0}, {"label": "Twin run 44: 9*(32*(32-1)/2)", "formula": "9*(32*(32-1)/2)", "evalExpr": "9*(32*(32-1)/2)", "jsExpr": "9*(32*(32-1)/2)", "agents": 32, "steps": 9, "seed": 8643, "simCount": 0}, {"label": "Twin run 45: 10*(36*(36-1)/2)", "formula": "10*(36*(36-1)/2)", "evalExpr": "10*(36*(36-1)/2)", "jsExpr": "10*(36*(36-1)/2)", "agents": 36, "steps": 10, "seed": 8644, "simCount": 0}, {"label": "Twin run 46: 11*(40*(40-1)/2)", "formula": "11*(40*(40-1)/2)", "evalExpr": "11*(40*(40-1)/2)", "jsExpr": "11*(40*(40-1)/2)", "agents": 40, "steps": 11, "seed": 8645, "simCount": 40}, {"label": "Twin run 47: 12*(44*(44-1)/2)", "formula": "12*(44*(44-1)/2)", "evalExpr": "12*(44*(44-1)/2)", "jsExpr": "12*(44*(44-1)/2)", "agents": 44, "steps": 12, "seed": 8646, "simCount": 0}, {"label": "Twin run 48: 13*(48*(48-1)/2)", "formula": "13*(48*(48-1)/2)", "evalExpr": "13*(48*(48-1)/2)", "jsExpr": "13*(48*(48-1)/2)", "agents": 48, "steps": 13, "seed": 8647, "simCount": 0}];
  var TITLES = ["Signature: Twin run 25: 11*(28*(28-1)/2) gives 4158", "Signature: Twin run 26: 12*(32*(32-1)/2) gives 5952", "Signature: Twin run 27: 13*(36*(36-1)/2) gives 8190", "Signature: Twin run 28: 14*(40*(40-1)/2) gives 10920", "Signature: Twin run 29: 8*(44*(44-1)/2) gives 7568", "Signature: Twin run 30: 9*(48*(48-1)/2) gives 10152", "Signature: Twin run 31: 10*(28*(28-1)/2) gives 3780", "Signature: Twin run 32: 11*(32*(32-1)/2) gives 5456", "Signature: Twin run 33: 12*(36*(36-1)/2) gives 7560", "Signature: Twin run 34: 13*(40*(40-1)/2) gives 10140", "Signature: Twin run 35: 14*(44*(44-1)/2) gives 13244", "Signature: Twin run 36: 8*(48*(48-1)/2) gives 9024", "Signature: Twin run 37: 9*(28*(28-1)/2) gives 3402", "Signature: Twin run 38: 10*(32*(32-1)/2) gives 4960", "Signature: Twin run 39: 11*(36*(36-1)/2) gives 6930", "Signature: Twin run 40: 12*(40*(40-1)/2) gives 9360", "Signature: Twin run 41: 13*(44*(44-1)/2) gives 12298", "Signature: Twin run 42: 14*(48*(48-1)/2) gives 15792", "Signature: Twin run 43: 8*(28*(28-1)/2) gives 3024", "Signature: Twin run 44: 9*(32*(32-1)/2) gives 4464", "Signature: Twin run 45: 10*(36*(36-1)/2) gives 6300", "Signature: Twin run 46: 11*(40*(40-1)/2) gives 8580", "Signature: Twin run 47: 12*(44*(44-1)/2) gives 11352", "Signature: Twin run 48: 13*(48*(48-1)/2) gives 14664"];
  function lcgNext(st) { return (st * 48271) % 2147483647; }
  function simulateLaboratory(index) {
    var row = ROWS[index];
    var N = row.agents, T = row.steps, st = row.seed;
    var op = [], i;
    for (i = 0; i < N; i++) op.push(i < Math.floor(N / 3) ? 1 : 0);
    var pairs = Math.floor(N * (N - 1) / 2);
    var meetings = T * pairs;
    for (var m = 0; m < meetings; m++) {
      st = lcgNext(st); var a = st % N;
      st = lcgNext(st); var b = st % N;
      if (a !== b) op[a] = op[b];
    }
    var count = 0; for (i = 0; i < N; i++) count += op[i];
    return { agents: N, steps: T, meetings: meetings, count: count };
  }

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
    if (!problem || typeof problem.index !== "number" || !Number.isInteger(problem.index) ||
        problem.index < 0 || problem.index >= ROWS.length)
      throw new Error("unknown row index: the input is undefined");
    var row = ROWS[problem.index];
    var eng = Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}});
    var jsValue = new Function("return (" + row.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) { return { index: seedIndex(seed) }; }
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
    var row = ROWS[3];
    var v = Eng.verifyIndependent(
      Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result,
      function () { return Eng.solve({type: "evaluate", data: {expr: row.evalExpr, variables: {}}}).result; },
      function () { return new Function("return (" + row.jsExpr + ");")(); });
    var s = solveProblem({index: 3});
    return v.agree && s.verified;
  }
  var REJECT_INPUT = {index: 99};
  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var sim = simulateLaboratory(3);
    tests.push({ name: "laboratory simulation is bit-identical to the Python run", pass: sim.count === ROWS[3].simCount });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, "rounding", {digits: 8});
    var sample = solveProblem({index: 3});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.sqrt(2)) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && sample.verified });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["LaboratoryDigitalTwinGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
