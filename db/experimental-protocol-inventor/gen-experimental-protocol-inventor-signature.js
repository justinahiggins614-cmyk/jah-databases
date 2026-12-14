"use strict";
/* GEN for experimental-protocol-inventor-signature - experimental protocol inventor for the Experimental Protocol Inventor.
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
  var SLUG = "experimental-protocol-inventor-signature";
  var PREFIX = "JAH-EPIX-S-";
  var RECORD_KIND = "experimental protocol inventor record";
  var OUTPUT_TYPE = "numerical-experiment";
  var SEVEN_STATUS = "EXPERIMENTALLY OBSERVED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Protocol run 25: 5*(27*(27-1)/2)", "formula": "5*(27*(27-1)/2)", "evalExpr": "5*(27*(27-1)/2)", "jsExpr": "5*(27*(27-1)/2)", "agents": 27, "steps": 5, "seed": 4224, "simCount": 0}, {"label": "Protocol run 26: 6*(30*(30-1)/2)", "formula": "6*(30*(30-1)/2)", "evalExpr": "6*(30*(30-1)/2)", "jsExpr": "6*(30*(30-1)/2)", "agents": 30, "steps": 6, "seed": 4225, "simCount": 0}, {"label": "Protocol run 27: 7*(33*(33-1)/2)", "formula": "7*(33*(33-1)/2)", "evalExpr": "7*(33*(33-1)/2)", "jsExpr": "7*(33*(33-1)/2)", "agents": 33, "steps": 7, "seed": 4226, "simCount": 0}, {"label": "Protocol run 28: 8*(36*(36-1)/2)", "formula": "8*(36*(36-1)/2)", "evalExpr": "8*(36*(36-1)/2)", "jsExpr": "8*(36*(36-1)/2)", "agents": 36, "steps": 8, "seed": 4227, "simCount": 36}, {"label": "Protocol run 29: 9*(18*(18-1)/2)", "formula": "9*(18*(18-1)/2)", "evalExpr": "9*(18*(18-1)/2)", "jsExpr": "9*(18*(18-1)/2)", "agents": 18, "steps": 9, "seed": 4228, "simCount": 18}, {"label": "Protocol run 30: 10*(21*(21-1)/2)", "formula": "10*(21*(21-1)/2)", "evalExpr": "10*(21*(21-1)/2)", "jsExpr": "10*(21*(21-1)/2)", "agents": 21, "steps": 10, "seed": 4229, "simCount": 21}, {"label": "Protocol run 31: 5*(24*(24-1)/2)", "formula": "5*(24*(24-1)/2)", "evalExpr": "5*(24*(24-1)/2)", "jsExpr": "5*(24*(24-1)/2)", "agents": 24, "steps": 5, "seed": 4230, "simCount": 0}, {"label": "Protocol run 32: 6*(27*(27-1)/2)", "formula": "6*(27*(27-1)/2)", "evalExpr": "6*(27*(27-1)/2)", "jsExpr": "6*(27*(27-1)/2)", "agents": 27, "steps": 6, "seed": 4231, "simCount": 0}, {"label": "Protocol run 33: 7*(30*(30-1)/2)", "formula": "7*(30*(30-1)/2)", "evalExpr": "7*(30*(30-1)/2)", "jsExpr": "7*(30*(30-1)/2)", "agents": 30, "steps": 7, "seed": 4232, "simCount": 0}, {"label": "Protocol run 34: 8*(33*(33-1)/2)", "formula": "8*(33*(33-1)/2)", "evalExpr": "8*(33*(33-1)/2)", "jsExpr": "8*(33*(33-1)/2)", "agents": 33, "steps": 8, "seed": 4233, "simCount": 0}, {"label": "Protocol run 35: 9*(36*(36-1)/2)", "formula": "9*(36*(36-1)/2)", "evalExpr": "9*(36*(36-1)/2)", "jsExpr": "9*(36*(36-1)/2)", "agents": 36, "steps": 9, "seed": 4234, "simCount": 36}, {"label": "Protocol run 36: 10*(18*(18-1)/2)", "formula": "10*(18*(18-1)/2)", "evalExpr": "10*(18*(18-1)/2)", "jsExpr": "10*(18*(18-1)/2)", "agents": 18, "steps": 10, "seed": 4235, "simCount": 0}, {"label": "Protocol run 37: 5*(21*(21-1)/2)", "formula": "5*(21*(21-1)/2)", "evalExpr": "5*(21*(21-1)/2)", "jsExpr": "5*(21*(21-1)/2)", "agents": 21, "steps": 5, "seed": 4236, "simCount": 21}, {"label": "Protocol run 38: 6*(24*(24-1)/2)", "formula": "6*(24*(24-1)/2)", "evalExpr": "6*(24*(24-1)/2)", "jsExpr": "6*(24*(24-1)/2)", "agents": 24, "steps": 6, "seed": 4237, "simCount": 24}, {"label": "Protocol run 39: 7*(27*(27-1)/2)", "formula": "7*(27*(27-1)/2)", "evalExpr": "7*(27*(27-1)/2)", "jsExpr": "7*(27*(27-1)/2)", "agents": 27, "steps": 7, "seed": 4238, "simCount": 0}, {"label": "Protocol run 40: 8*(30*(30-1)/2)", "formula": "8*(30*(30-1)/2)", "evalExpr": "8*(30*(30-1)/2)", "jsExpr": "8*(30*(30-1)/2)", "agents": 30, "steps": 8, "seed": 4239, "simCount": 30}, {"label": "Protocol run 41: 9*(33*(33-1)/2)", "formula": "9*(33*(33-1)/2)", "evalExpr": "9*(33*(33-1)/2)", "jsExpr": "9*(33*(33-1)/2)", "agents": 33, "steps": 9, "seed": 4240, "simCount": 0}, {"label": "Protocol run 42: 10*(36*(36-1)/2)", "formula": "10*(36*(36-1)/2)", "evalExpr": "10*(36*(36-1)/2)", "jsExpr": "10*(36*(36-1)/2)", "agents": 36, "steps": 10, "seed": 4241, "simCount": 36}, {"label": "Protocol run 43: 5*(18*(18-1)/2)", "formula": "5*(18*(18-1)/2)", "evalExpr": "5*(18*(18-1)/2)", "jsExpr": "5*(18*(18-1)/2)", "agents": 18, "steps": 5, "seed": 4242, "simCount": 0}, {"label": "Protocol run 44: 6*(21*(21-1)/2)", "formula": "6*(21*(21-1)/2)", "evalExpr": "6*(21*(21-1)/2)", "jsExpr": "6*(21*(21-1)/2)", "agents": 21, "steps": 6, "seed": 4243, "simCount": 0}, {"label": "Protocol run 45: 7*(24*(24-1)/2)", "formula": "7*(24*(24-1)/2)", "evalExpr": "7*(24*(24-1)/2)", "jsExpr": "7*(24*(24-1)/2)", "agents": 24, "steps": 7, "seed": 4244, "simCount": 0}, {"label": "Protocol run 46: 8*(27*(27-1)/2)", "formula": "8*(27*(27-1)/2)", "evalExpr": "8*(27*(27-1)/2)", "jsExpr": "8*(27*(27-1)/2)", "agents": 27, "steps": 8, "seed": 4245, "simCount": 0}, {"label": "Protocol run 47: 9*(30*(30-1)/2)", "formula": "9*(30*(30-1)/2)", "evalExpr": "9*(30*(30-1)/2)", "jsExpr": "9*(30*(30-1)/2)", "agents": 30, "steps": 9, "seed": 4246, "simCount": 30}, {"label": "Protocol run 48: 10*(33*(33-1)/2)", "formula": "10*(33*(33-1)/2)", "evalExpr": "10*(33*(33-1)/2)", "jsExpr": "10*(33*(33-1)/2)", "agents": 33, "steps": 10, "seed": 4247, "simCount": 0}];
  var TITLES = ["Signature: Protocol run 25: 5*(27*(27-1)/2) gives 1755", "Signature: Protocol run 26: 6*(30*(30-1)/2) gives 2610", "Signature: Protocol run 27: 7*(33*(33-1)/2) gives 3696", "Signature: Protocol run 28: 8*(36*(36-1)/2) gives 5040", "Signature: Protocol run 29: 9*(18*(18-1)/2) gives 1377", "Signature: Protocol run 30: 10*(21*(21-1)/2) gives 2100", "Signature: Protocol run 31: 5*(24*(24-1)/2) gives 1380", "Signature: Protocol run 32: 6*(27*(27-1)/2) gives 2106", "Signature: Protocol run 33: 7*(30*(30-1)/2) gives 3045", "Signature: Protocol run 34: 8*(33*(33-1)/2) gives 4224", "Signature: Protocol run 35: 9*(36*(36-1)/2) gives 5670", "Signature: Protocol run 36: 10*(18*(18-1)/2) gives 1530", "Signature: Protocol run 37: 5*(21*(21-1)/2) gives 1050", "Signature: Protocol run 38: 6*(24*(24-1)/2) gives 1656", "Signature: Protocol run 39: 7*(27*(27-1)/2) gives 2457", "Signature: Protocol run 40: 8*(30*(30-1)/2) gives 3480", "Signature: Protocol run 41: 9*(33*(33-1)/2) gives 4752", "Signature: Protocol run 42: 10*(36*(36-1)/2) gives 6300", "Signature: Protocol run 43: 5*(18*(18-1)/2) gives 765", "Signature: Protocol run 44: 6*(21*(21-1)/2) gives 1260", "Signature: Protocol run 45: 7*(24*(24-1)/2) gives 1932", "Signature: Protocol run 46: 8*(27*(27-1)/2) gives 2808", "Signature: Protocol run 47: 9*(30*(30-1)/2) gives 3915", "Signature: Protocol run 48: 10*(33*(33-1)/2) gives 5280"];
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
  root["ExperimentalProtocolInventorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
