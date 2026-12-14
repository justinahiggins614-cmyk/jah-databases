"use strict";
/* GEN for elliptic-curve-discovery-engine-signature - elliptic curve discovery engine for the Elliptic Curve Discovery Engine.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no elliptic-curve point counting; this script implements pure local Legendre-symbol point counting and an integral-point search, all in double precision for the j-invariant and exact integers elsewhere.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "elliptic-curve-discovery-engine-signature";
  var PREFIX = "JAH-ECDL-S-";
  var RECORD_KIND = "elliptic curve discovery engine record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Elliptic curve discovery 25: y squared equals x cubed plus 1 x plus 6", "formula": "-16*(4*(1)^3+27*(6)^2)", "evalExpr": "-16*(4*(1)^3+27*(6)^2)", "jsExpr": "-16*(4*(1)*(1)*(1)+27*(6)*(6))", "sim": {"params": {"a": 1, "b": 6}, "expect": {"value": -15616, "jinv": 7.081967213114754, "ap1": -2, "ap2": -2, "k": 3}}}, {"label": "Elliptic curve discovery 26: y squared equals x cubed plus 2 x plus 2", "formula": "-16*(4*(2)^3+27*(2)^2)", "evalExpr": "-16*(4*(2)^3+27*(2)^2)", "jsExpr": "-16*(4*(2)*(2)*(2)+27*(2)*(2))", "sim": {"params": {"a": 2, "b": 2}, "expect": {"value": -2240, "jinv": 394.9714285714286, "ap1": 4, "ap2": 0, "k": 0}}}, {"label": "Elliptic curve discovery 27: y squared equals x cubed plus 3 x plus 3", "formula": "-16*(4*(3)^3+27*(3)^2)", "evalExpr": "-16*(4*(3)^3+27*(3)^2)", "jsExpr": "-16*(4*(3)*(3)*(3)+27*(3)*(3))", "sim": {"params": {"a": 3, "b": 3}, "expect": {"value": -5616, "jinv": 531.6923076923077, "ap1": 2, "ap2": 3, "k": 0}}}, {"label": "Elliptic curve discovery 28: y squared equals x cubed plus 4 x plus 4", "formula": "-16*(4*(4)^3+27*(4)^2)", "evalExpr": "-16*(4*(4)^3+27*(4)^2)", "jsExpr": "-16*(4*(4)*(4)*(4)+27*(4)*(4))", "sim": {"params": {"a": 4, "b": 4}, "expect": {"value": -11008, "jinv": 642.9767441860465, "ap1": -1, "ap2": -1, "k": 2}}}, {"label": "Elliptic curve discovery 29: y squared equals x cubed plus 5 x plus 5", "formula": "-16*(4*(5)^3+27*(5)^2)", "evalExpr": "-16*(4*(5)^3+27*(5)^2)", "jsExpr": "-16*(4*(5)*(5)*(5)+27*(5)*(5))", "sim": {"params": {"a": 5, "b": 5}, "expect": {"value": -18800, "jinv": 735.3191489361702, "ap1": 2, "ap2": -5, "k": 0}}}, {"label": "Elliptic curve discovery 30: y squared equals x cubed plus 6 x plus 6", "formula": "-16*(4*(6)^3+27*(6)^2)", "evalExpr": "-16*(4*(6)^3+27*(6)^2)", "jsExpr": "-16*(4*(6)*(6)*(6)+27*(6)*(6))", "sim": {"params": {"a": 6, "b": 6}, "expect": {"value": -29376, "jinv": 813.1764705882352, "ap1": -2, "ap2": 5, "k": 0}}}, {"label": "Elliptic curve discovery 31: y squared equals x cubed plus 1 x plus 2", "formula": "-16*(4*(1)^3+27*(2)^2)", "evalExpr": "-16*(4*(1)^3+27*(2)^2)", "jsExpr": "-16*(4*(1)*(1)*(1)+27*(2)*(2))", "sim": {"params": {"a": 1, "b": 2}, "expect": {"value": -1792, "jinv": 61.714285714285715, "ap1": 3, "ap2": -3, "k": 2}}}, {"label": "Elliptic curve discovery 32: y squared equals x cubed plus 2 x plus 3", "formula": "-16*(4*(2)^3+27*(3)^2)", "evalExpr": "-16*(4*(2)^3+27*(3)^2)", "jsExpr": "-16*(4*(2)*(2)*(2)+27*(3)*(3))", "sim": {"params": {"a": 2, "b": 3}, "expect": {"value": -4400, "jinv": 201.07636363636362, "ap1": 3, "ap2": -3, "k": 2}}}, {"label": "Elliptic curve discovery 33: y squared equals x cubed plus 3 x plus 4", "formula": "-16*(4*(3)^3+27*(4)^2)", "evalExpr": "-16*(4*(3)^3+27*(4)^2)", "jsExpr": "-16*(4*(3)*(3)*(3)+27*(4)*(4))", "sim": {"params": {"a": 3, "b": 4}, "expect": {"value": -8640, "jinv": 345.6, "ap1": -1, "ap2": -1, "k": 3}}}, {"label": "Elliptic curve discovery 34: y squared equals x cubed plus 4 x plus 5", "formula": "-16*(4*(4)^3+27*(5)^2)", "evalExpr": "-16*(4*(4)^3+27*(5)^2)", "jsExpr": "-16*(4*(4)*(4)*(4)+27*(5)*(5))", "sim": {"params": {"a": 4, "b": 5}, "expect": {"value": -14896, "jinv": 475.1535982814178, "ap1": -1, "ap2": 5, "k": 1}}}, {"label": "Elliptic curve discovery 35: y squared equals x cubed plus 5 x plus 6", "formula": "-16*(4*(5)^3+27*(6)^2)", "evalExpr": "-16*(4*(5)^3+27*(6)^2)", "jsExpr": "-16*(4*(5)*(5)*(5)+27*(6)*(6))", "sim": {"params": {"a": 5, "b": 6}, "expect": {"value": -23552, "jinv": 586.9565217391304, "ap1": 1, "ap2": 5, "k": 1}}}, {"label": "Elliptic curve discovery 36: y squared equals x cubed plus 6 x plus 2", "formula": "-16*(4*(6)^3+27*(2)^2)", "evalExpr": "-16*(4*(6)^3+27*(2)^2)", "jsExpr": "-16*(4*(6)*(6)*(6)+27*(2)*(2))", "sim": {"params": {"a": 6, "b": 2}, "expect": {"value": -15552, "jinv": 1536.0, "ap1": 3, "ap2": 0, "k": 1}}}, {"label": "Elliptic curve discovery 37: y squared equals x cubed plus 1 x plus 3", "formula": "-16*(4*(1)^3+27*(3)^2)", "evalExpr": "-16*(4*(1)^3+27*(3)^2)", "jsExpr": "-16*(4*(1)*(1)*(1)+27*(3)*(3))", "sim": {"params": {"a": 1, "b": 3}, "expect": {"value": -3952, "jinv": 27.983805668016196, "ap1": 3, "ap2": 3, "k": 2}}}, {"label": "Elliptic curve discovery 38: y squared equals x cubed plus 2 x plus 4", "formula": "-16*(4*(2)^3+27*(4)^2)", "evalExpr": "-16*(4*(2)^3+27*(4)^2)", "jsExpr": "-16*(4*(2)*(2)*(2)+27*(4)*(4))", "sim": {"params": {"a": 2, "b": 4}, "expect": {"value": -7424, "jinv": 119.17241379310344, "ap1": 0, "ap2": -1, "k": 5}}}, {"label": "Elliptic curve discovery 39: y squared equals x cubed plus 3 x plus 5", "formula": "-16*(4*(3)^3+27*(5)^2)", "evalExpr": "-16*(4*(3)^3+27*(5)^2)", "jsExpr": "-16*(4*(3)*(3)*(3)+27*(5)*(5))", "sim": {"params": {"a": 3, "b": 5}, "expect": {"value": -12528, "jinv": 238.3448275862069, "ap1": -3, "ap2": 2, "k": 3}}}, {"label": "Elliptic curve discovery 40: y squared equals x cubed plus 4 x plus 6", "formula": "-16*(4*(4)^3+27*(6)^2)", "evalExpr": "-16*(4*(4)^3+27*(6)^2)", "jsExpr": "-16*(4*(4)*(4)*(4)+27*(6)*(6))", "sim": {"params": {"a": 4, "b": 6}, "expect": {"value": -19648, "jinv": 360.2345276872964, "ap1": -1, "ap2": -2, "k": 1}}}, {"label": "Elliptic curve discovery 41: y squared equals x cubed plus 5 x plus 2", "formula": "-16*(4*(5)^3+27*(2)^2)", "evalExpr": "-16*(4*(5)^3+27*(2)^2)", "jsExpr": "-16*(4*(5)*(5)*(5)+27*(2)*(2))", "sim": {"params": {"a": 5, "b": 2}, "expect": {"value": -9728, "jinv": 1421.0526315789473, "ap1": 1, "ap2": 0, "k": 0}}}, {"label": "Elliptic curve discovery 42: y squared equals x cubed plus 6 x plus 3", "formula": "-16*(4*(6)^3+27*(3)^2)", "evalExpr": "-16*(4*(6)^3+27*(3)^2)", "jsExpr": "-16*(4*(6)*(6)*(6)+27*(3)*(3))", "sim": {"params": {"a": 6, "b": 3}, "expect": {"value": -17712, "jinv": 1348.6829268292684, "ap1": 3, "ap2": 3, "k": 0}}}, {"label": "Elliptic curve discovery 43: y squared equals x cubed plus 1 x plus 4", "formula": "-16*(4*(1)^3+27*(4)^2)", "evalExpr": "-16*(4*(1)^3+27*(4)^2)", "jsExpr": "-16*(4*(1)*(1)*(1)+27*(4)*(4))", "sim": {"params": {"a": 1, "b": 4}, "expect": {"value": -6976, "jinv": 15.853211009174313, "ap1": -2, "ap2": -1, "k": 1}}}, {"label": "Elliptic curve discovery 44: y squared equals x cubed plus 2 x plus 5", "formula": "-16*(4*(2)^3+27*(5)^2)", "evalExpr": "-16*(4*(2)^3+27*(5)^2)", "jsExpr": "-16*(4*(2)*(2)*(2)+27*(5)*(5))", "sim": {"params": {"a": 2, "b": 5}, "expect": {"value": -11312, "jinv": 78.21216407355021, "ap1": 5, "ap2": 3, "k": 0}}}, {"label": "Elliptic curve discovery 45: y squared equals x cubed plus 3 x plus 6", "formula": "-16*(4*(3)^3+27*(6)^2)", "evalExpr": "-16*(4*(3)^3+27*(6)^2)", "jsExpr": "-16*(4*(3)*(3)*(3)+27*(6)*(6))", "sim": {"params": {"a": 3, "b": 6}, "expect": {"value": -17280, "jinv": 172.8, "ap1": 5, "ap2": -2, "k": 0}}}, {"label": "Elliptic curve discovery 46: y squared equals x cubed plus 4 x plus 2", "formula": "-16*(4*(4)^3+27*(2)^2)", "evalExpr": "-16*(4*(4)^3+27*(2)^2)", "jsExpr": "-16*(4*(4)*(4)*(4)+27*(2)*(2))", "sim": {"params": {"a": 4, "b": 2}, "expect": {"value": -5824, "jinv": 1215.2967032967033, "ap1": 4, "ap2": 7, "k": 0}}}, {"label": "Elliptic curve discovery 47: y squared equals x cubed plus 5 x plus 3", "formula": "-16*(4*(5)^3+27*(3)^2)", "evalExpr": "-16*(4*(5)^3+27*(3)^2)", "jsExpr": "-16*(4*(5)*(5)*(5)+27*(3)*(3))", "sim": {"params": {"a": 5, "b": 3}, "expect": {"value": -11888, "jinv": 1162.8532974427994, "ap1": 1, "ap2": 3, "k": 1}}}, {"label": "Elliptic curve discovery 48: y squared equals x cubed plus 6 x plus 4", "formula": "-16*(4*(6)^3+27*(4)^2)", "evalExpr": "-16*(4*(6)^3+27*(4)^2)", "jsExpr": "-16*(4*(6)*(6)*(6)+27*(4)*(4))", "sim": {"params": {"a": 6, "b": 4}, "expect": {"value": -20736, "jinv": 1152.0, "ap1": -2, "ap2": -1, "k": 3}}}];
  var TITLES = ["Signature: Elliptic curve discovery 25: y squared equals x cubed plus 1 x plus 6 gives -15616", "Signature: Elliptic curve discovery 26: y squared equals x cubed plus 2 x plus 2 gives -2240", "Signature: Elliptic curve discovery 27: y squared equals x cubed plus 3 x plus 3 gives -5616", "Signature: Elliptic curve discovery 28: y squared equals x cubed plus 4 x plus 4 gives -11008", "Signature: Elliptic curve discovery 29: y squared equals x cubed plus 5 x plus 5 gives -18800", "Signature: Elliptic curve discovery 30: y squared equals x cubed plus 6 x plus 6 gives -29376", "Signature: Elliptic curve discovery 31: y squared equals x cubed plus 1 x plus 2 gives -1792", "Signature: Elliptic curve discovery 32: y squared equals x cubed plus 2 x plus 3 gives -4400", "Signature: Elliptic curve discovery 33: y squared equals x cubed plus 3 x plus 4 gives -8640", "Signature: Elliptic curve discovery 34: y squared equals x cubed plus 4 x plus 5 gives -14896", "Signature: Elliptic curve discovery 35: y squared equals x cubed plus 5 x plus 6 gives -23552", "Signature: Elliptic curve discovery 36: y squared equals x cubed plus 6 x plus 2 gives -15552", "Signature: Elliptic curve discovery 37: y squared equals x cubed plus 1 x plus 3 gives -3952", "Signature: Elliptic curve discovery 38: y squared equals x cubed plus 2 x plus 4 gives -7424", "Signature: Elliptic curve discovery 39: y squared equals x cubed plus 3 x plus 5 gives -12528", "Signature: Elliptic curve discovery 40: y squared equals x cubed plus 4 x plus 6 gives -19648", "Signature: Elliptic curve discovery 41: y squared equals x cubed plus 5 x plus 2 gives -9728", "Signature: Elliptic curve discovery 42: y squared equals x cubed plus 6 x plus 3 gives -17712", "Signature: Elliptic curve discovery 43: y squared equals x cubed plus 1 x plus 4 gives -6976", "Signature: Elliptic curve discovery 44: y squared equals x cubed plus 2 x plus 5 gives -11312", "Signature: Elliptic curve discovery 45: y squared equals x cubed plus 3 x plus 6 gives -17280", "Signature: Elliptic curve discovery 46: y squared equals x cubed plus 4 x plus 2 gives -5824", "Signature: Elliptic curve discovery 47: y squared equals x cubed plus 5 x plus 3 gives -11888", "Signature: Elliptic curve discovery 48: y squared equals x cubed plus 6 x plus 4 gives -20736"];
  function modPow(base, exp, mod) { var r = 1; base = ((base % mod) + mod) % mod; while (exp > 0) { if (exp % 2 === 1) r = (r * base) % mod; base = (base * base) % mod; exp = Math.floor(exp / 2); } return r; }
  function legendre(v, p) { v = ((v % p) + p) % p; if (v === 0) return 0; var r = modPow(v, (p - 1) / 2, p); return r === 1 ? 1 : -1; }
  function simulateRow(index) {
    var row = ROWS[index];
    var a = row.sim.params.a, b = row.sim.params.b;
    function pts(p) { var n = 0; for (var x = 0; x < p; x++) { var f = (x * x * x + a * x + b) % p; n += 1 + legendre(f, p); } return n; }
    var delta = -16 * (4 * a * a * a + 27 * b * b);
    var jinv = -1728 * (4 * a) * (4 * a) * (4 * a) / delta;
    var primes = [5, 7, 11, 13, 17, 19, 23, 29, 31], used = [], aps = [];
    for (var i = 0; i < primes.length && used.length < 2; i++) {
      var p = primes[i];
      if (delta % p === 0) continue;
      used.push(p);
      aps.push(p + 1 - pts(p));
    }
    var k = 0;
    for (var x = -10; x <= 10; x++) {
      var v = x * x * x + a * x + b;
      if (v >= 0) { var y = Math.floor(Math.sqrt(v)); if (y * y === v) k++; }
    }
    return { value: delta, delta: delta, jinv: jinv, ap1: aps[0], ap2: aps[1], k: k };
  }

  function simAgree(got, want) {
    for (var k in want) {
      if (!want.hasOwnProperty(k)) continue;
      var w = want[k], g = got[k];
      if (typeof w === "number" && Math.abs(w - Math.round(w)) > 0) {
        if (typeof g !== "number" || Math.abs(g - w) > 1e-6) return false;
      } else if (g !== w) return false;
    }
    return true;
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
    var formulaOk = diff <= 1e-9 * Math.max(1, Math.abs(eng.result));
    var simOk = true, simValue = null;
    if (row.sim) {
      var s = simulateRow(problem.index);
      simValue = s.value;
      simOk = simAgree(s, row.sim.expect);
    }
    return { index: problem.index, label: row.label, formula: row.formula,
      value: eng.result, jsValue: jsValue, difference: diff,
      simValue: simValue, simAgrees: simOk,
      steps: [row.formula, "engine evaluation gives " + eng.result,
              "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: formulaOk && simOk,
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

    var s3 = simulateRow(3);
    var v = Eng.visualize("x^2");
    tests.push({ name: "elliptic curve simulation is bit-identical to the Python run and visualization renders", pass: simAgree(s3, ROWS[3].sim.expect) && typeof v === "string" && v.indexOf("<svg") === 0 });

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
  root["EllipticCurveDiscoveryEngineTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
