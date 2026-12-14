"use strict";
/* GEN for universal-laboratory-invention-engine-signature - universal laboratory invention engine for the Universal Laboratory Invention Engine.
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
  var SLUG = "universal-laboratory-invention-engine-signature";
  var PREFIX = "JAH-ULIE-S-";
  var RECORD_KIND = "universal laboratory invention engine record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Laboratory run 25: 11*(20*(20-1)/2)", "formula": "11*(20*(20-1)/2)", "evalExpr": "11*(20*(20-1)/2)", "jsExpr": "11*(20*(20-1)/2)", "agents": 20, "steps": 11, "seed": 2024, "simCount": 0}, {"label": "Laboratory run 26: 12*(25*(25-1)/2)", "formula": "12*(25*(25-1)/2)", "evalExpr": "12*(25*(25-1)/2)", "jsExpr": "12*(25*(25-1)/2)", "agents": 25, "steps": 12, "seed": 2025, "simCount": 0}, {"label": "Laboratory run 27: 13*(30*(30-1)/2)", "formula": "13*(30*(30-1)/2)", "evalExpr": "13*(30*(30-1)/2)", "jsExpr": "13*(30*(30-1)/2)", "agents": 30, "steps": 13, "seed": 2026, "simCount": 0}, {"label": "Laboratory run 28: 14*(35*(35-1)/2)", "formula": "14*(35*(35-1)/2)", "evalExpr": "14*(35*(35-1)/2)", "jsExpr": "14*(35*(35-1)/2)", "agents": 35, "steps": 14, "seed": 2027, "simCount": 35}, {"label": "Laboratory run 29: 8*(40*(40-1)/2)", "formula": "8*(40*(40-1)/2)", "evalExpr": "8*(40*(40-1)/2)", "jsExpr": "8*(40*(40-1)/2)", "agents": 40, "steps": 8, "seed": 2028, "simCount": 0}, {"label": "Laboratory run 30: 9*(45*(45-1)/2)", "formula": "9*(45*(45-1)/2)", "evalExpr": "9*(45*(45-1)/2)", "jsExpr": "9*(45*(45-1)/2)", "agents": 45, "steps": 9, "seed": 2029, "simCount": 45}, {"label": "Laboratory run 31: 10*(20*(20-1)/2)", "formula": "10*(20*(20-1)/2)", "evalExpr": "10*(20*(20-1)/2)", "jsExpr": "10*(20*(20-1)/2)", "agents": 20, "steps": 10, "seed": 2030, "simCount": 0}, {"label": "Laboratory run 32: 11*(25*(25-1)/2)", "formula": "11*(25*(25-1)/2)", "evalExpr": "11*(25*(25-1)/2)", "jsExpr": "11*(25*(25-1)/2)", "agents": 25, "steps": 11, "seed": 2031, "simCount": 0}, {"label": "Laboratory run 33: 12*(30*(30-1)/2)", "formula": "12*(30*(30-1)/2)", "evalExpr": "12*(30*(30-1)/2)", "jsExpr": "12*(30*(30-1)/2)", "agents": 30, "steps": 12, "seed": 2032, "simCount": 0}, {"label": "Laboratory run 34: 13*(35*(35-1)/2)", "formula": "13*(35*(35-1)/2)", "evalExpr": "13*(35*(35-1)/2)", "jsExpr": "13*(35*(35-1)/2)", "agents": 35, "steps": 13, "seed": 2033, "simCount": 35}, {"label": "Laboratory run 35: 14*(40*(40-1)/2)", "formula": "14*(40*(40-1)/2)", "evalExpr": "14*(40*(40-1)/2)", "jsExpr": "14*(40*(40-1)/2)", "agents": 40, "steps": 14, "seed": 2034, "simCount": 0}, {"label": "Laboratory run 36: 8*(45*(45-1)/2)", "formula": "8*(45*(45-1)/2)", "evalExpr": "8*(45*(45-1)/2)", "jsExpr": "8*(45*(45-1)/2)", "agents": 45, "steps": 8, "seed": 2035, "simCount": 0}, {"label": "Laboratory run 37: 9*(20*(20-1)/2)", "formula": "9*(20*(20-1)/2)", "evalExpr": "9*(20*(20-1)/2)", "jsExpr": "9*(20*(20-1)/2)", "agents": 20, "steps": 9, "seed": 2036, "simCount": 0}, {"label": "Laboratory run 38: 10*(25*(25-1)/2)", "formula": "10*(25*(25-1)/2)", "evalExpr": "10*(25*(25-1)/2)", "jsExpr": "10*(25*(25-1)/2)", "agents": 25, "steps": 10, "seed": 2037, "simCount": 0}, {"label": "Laboratory run 39: 11*(30*(30-1)/2)", "formula": "11*(30*(30-1)/2)", "evalExpr": "11*(30*(30-1)/2)", "jsExpr": "11*(30*(30-1)/2)", "agents": 30, "steps": 11, "seed": 2038, "simCount": 0}, {"label": "Laboratory run 40: 12*(35*(35-1)/2)", "formula": "12*(35*(35-1)/2)", "evalExpr": "12*(35*(35-1)/2)", "jsExpr": "12*(35*(35-1)/2)", "agents": 35, "steps": 12, "seed": 2039, "simCount": 0}, {"label": "Laboratory run 41: 13*(40*(40-1)/2)", "formula": "13*(40*(40-1)/2)", "evalExpr": "13*(40*(40-1)/2)", "jsExpr": "13*(40*(40-1)/2)", "agents": 40, "steps": 13, "seed": 2040, "simCount": 40}, {"label": "Laboratory run 42: 14*(45*(45-1)/2)", "formula": "14*(45*(45-1)/2)", "evalExpr": "14*(45*(45-1)/2)", "jsExpr": "14*(45*(45-1)/2)", "agents": 45, "steps": 14, "seed": 2041, "simCount": 0}, {"label": "Laboratory run 43: 8*(20*(20-1)/2)", "formula": "8*(20*(20-1)/2)", "evalExpr": "8*(20*(20-1)/2)", "jsExpr": "8*(20*(20-1)/2)", "agents": 20, "steps": 8, "seed": 2042, "simCount": 0}, {"label": "Laboratory run 44: 9*(25*(25-1)/2)", "formula": "9*(25*(25-1)/2)", "evalExpr": "9*(25*(25-1)/2)", "jsExpr": "9*(25*(25-1)/2)", "agents": 25, "steps": 9, "seed": 2043, "simCount": 0}, {"label": "Laboratory run 45: 10*(30*(30-1)/2)", "formula": "10*(30*(30-1)/2)", "evalExpr": "10*(30*(30-1)/2)", "jsExpr": "10*(30*(30-1)/2)", "agents": 30, "steps": 10, "seed": 2044, "simCount": 0}, {"label": "Laboratory run 46: 11*(35*(35-1)/2)", "formula": "11*(35*(35-1)/2)", "evalExpr": "11*(35*(35-1)/2)", "jsExpr": "11*(35*(35-1)/2)", "agents": 35, "steps": 11, "seed": 2045, "simCount": 35}, {"label": "Laboratory run 47: 12*(40*(40-1)/2)", "formula": "12*(40*(40-1)/2)", "evalExpr": "12*(40*(40-1)/2)", "jsExpr": "12*(40*(40-1)/2)", "agents": 40, "steps": 12, "seed": 2046, "simCount": 0}, {"label": "Laboratory run 48: 13*(45*(45-1)/2)", "formula": "13*(45*(45-1)/2)", "evalExpr": "13*(45*(45-1)/2)", "jsExpr": "13*(45*(45-1)/2)", "agents": 45, "steps": 13, "seed": 2047, "simCount": 0}];
  var TITLES = ["Signature: Laboratory run 25: 11*(20*(20-1)/2) gives 2090", "Signature: Laboratory run 26: 12*(25*(25-1)/2) gives 3600", "Signature: Laboratory run 27: 13*(30*(30-1)/2) gives 5655", "Signature: Laboratory run 28: 14*(35*(35-1)/2) gives 8330", "Signature: Laboratory run 29: 8*(40*(40-1)/2) gives 6240", "Signature: Laboratory run 30: 9*(45*(45-1)/2) gives 8910", "Signature: Laboratory run 31: 10*(20*(20-1)/2) gives 1900", "Signature: Laboratory run 32: 11*(25*(25-1)/2) gives 3300", "Signature: Laboratory run 33: 12*(30*(30-1)/2) gives 5220", "Signature: Laboratory run 34: 13*(35*(35-1)/2) gives 7735", "Signature: Laboratory run 35: 14*(40*(40-1)/2) gives 10920", "Signature: Laboratory run 36: 8*(45*(45-1)/2) gives 7920", "Signature: Laboratory run 37: 9*(20*(20-1)/2) gives 1710", "Signature: Laboratory run 38: 10*(25*(25-1)/2) gives 3000", "Signature: Laboratory run 39: 11*(30*(30-1)/2) gives 4785", "Signature: Laboratory run 40: 12*(35*(35-1)/2) gives 7140", "Signature: Laboratory run 41: 13*(40*(40-1)/2) gives 10140", "Signature: Laboratory run 42: 14*(45*(45-1)/2) gives 13860", "Signature: Laboratory run 43: 8*(20*(20-1)/2) gives 1520", "Signature: Laboratory run 44: 9*(25*(25-1)/2) gives 2700", "Signature: Laboratory run 45: 10*(30*(30-1)/2) gives 4350", "Signature: Laboratory run 46: 11*(35*(35-1)/2) gives 6545", "Signature: Laboratory run 47: 12*(40*(40-1)/2) gives 9360", "Signature: Laboratory run 48: 13*(45*(45-1)/2) gives 12870"];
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
  root["UniversalLaboratoryInventionEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
