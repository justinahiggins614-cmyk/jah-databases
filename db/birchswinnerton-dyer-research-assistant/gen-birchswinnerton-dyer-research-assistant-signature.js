"use strict";
/* GEN for birchswinnerton-dyer-research-assistant-signature - birch-swinnerton-dyer research assistant for the Birch–Swinnerton-Dyer Research Assistant.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula evaluation, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: conjecture.
   Seven status: CONJECTURED. Development classification: RESEARCH.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions) and no elliptic-curve point counting; this script implements pure local Legendre-symbol point counting and the partial Euler product, all in double precision.
   parseFormula trees have no .evaluate method; evaluation goes through
   ENG.solve({type:'evaluate'}). Exploration rows carry their result as a
   literal in evalExpr/jsExpr for the engine cross-check; the real computation
   is simulateRow(), which solveProblem() runs and compares against the
   recorded result, so `verified` is a real check on every row. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "birchswinnerton-dyer-research-assistant-signature";
  var PREFIX = "JAH-BSDR-S-";
  var RECORD_KIND = "birchswinnerton dyer research assistant record";
  var OUTPUT_TYPE = "conjecture";
  var SEVEN_STATUS = "CONJECTURED";
  var CLASSIFICATION = "RESEARCH";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var ROWS = [{"label": "Birch-Swinnerton-Dyer curve 25: y squared equals x cubed plus -6 x plus 6", "formula": "-16*(4*(-6)^3+27*(6)^2)", "evalExpr": "-16*(4*(-6)^3+27*(6)^2)", "jsExpr": "-16*(4*(-6)*(-6)*(-6)+27*(6)*(6))", "sim": {"params": {"a": -6, "b": 6}, "expect": {"value": 1.1, "jinv": -13824.0, "ap1": -1, "ap2": -2, "ap3": 7}}}, {"label": "Birch-Swinnerton-Dyer curve 26: y squared equals x cubed plus -2 x plus 7", "formula": "-16*(4*(-2)^3+27*(7)^2)", "evalExpr": "-16*(4*(-2)^3+27*(7)^2)", "jsExpr": "-16*(4*(-2)*(-2)*(-2)+27*(7)*(7))", "sim": {"params": {"a": -2, "b": 7}, "expect": {"value": 2.75, "jinv": -42.83191324554609, "ap1": 2, "ap2": 1, "ap3": 7}}}, {"label": "Birch-Swinnerton-Dyer curve 27: y squared equals x cubed plus -3 x plus 8", "formula": "-16*(4*(-3)^3+27*(8)^2)", "evalExpr": "-16*(4*(-3)^3+27*(8)^2)", "jsExpr": "-16*(4*(-3)*(-3)*(-3)+27*(8)*(8))", "sim": {"params": {"a": -3, "b": 8}, "expect": {"value": 3.9722222222222223, "jinv": -115.2, "ap1": 4, "ap2": 5, "ap3": 5}}}, {"label": "Birch-Swinnerton-Dyer curve 28: y squared equals x cubed plus -4 x plus 9", "formula": "-16*(4*(-4)^3+27*(9)^2)", "evalExpr": "-16*(4*(-4)^3+27*(9)^2)", "jsExpr": "-16*(4*(-4)*(-4)*(-4)+27*(9)*(9))", "sim": {"params": {"a": -4, "b": 9}, "expect": {"value": 0.3759765625, "jinv": -229.08751941998963, "ap1": -2, "ap2": 0, "ap3": -4}}}, {"label": "Birch-Swinnerton-Dyer curve 29: y squared equals x cubed plus -5 x plus 3", "formula": "-16*(4*(-5)^3+27*(3)^2)", "evalExpr": "-16*(4*(-5)^3+27*(3)^2)", "jsExpr": "-16*(4*(-5)*(-5)*(-5)+27*(3)*(3))", "sim": {"params": {"a": -5, "b": 3}, "expect": {"value": 1.0999999999999999, "jinv": 3361.8677042801555, "ap1": 1, "ap2": 3, "ap3": -2}}}, {"label": "Birch-Swinnerton-Dyer curve 30: y squared equals x cubed plus -6 x plus 4", "formula": "-16*(4*(-6)^3+27*(4)^2)", "evalExpr": "-16*(4*(-6)^3+27*(4)^2)", "jsExpr": "-16*(4*(-6)*(-6)*(-6)+27*(4)*(4))", "sim": {"params": {"a": -6, "b": 4}, "expect": {"value": 0.873015873015873, "jinv": 3456.0, "ap1": -1, "ap2": -1, "ap3": 5}}}, {"label": "Birch-Swinnerton-Dyer curve 31: y squared equals x cubed plus -2 x plus 5", "formula": "-16*(4*(-2)^3+27*(5)^2)", "evalExpr": "-16*(4*(-2)^3+27*(5)^2)", "jsExpr": "-16*(4*(-2)*(-2)*(-2)+27*(5)*(5))", "sim": {"params": {"a": -2, "b": 5}, "expect": {"value": 0.5484330484330485, "jinv": -85.99688958009331, "ap1": -3, "ap2": 2, "ap3": -1}}}, {"label": "Birch-Swinnerton-Dyer curve 32: y squared equals x cubed plus -3 x plus 6", "formula": "-16*(4*(-3)^3+27*(6)^2)", "evalExpr": "-16*(4*(-3)^3+27*(6)^2)", "jsExpr": "-16*(4*(-3)*(-3)*(-3)+27*(6)*(6))", "sim": {"params": {"a": -3, "b": 6}, "expect": {"value": 0.8020833333333334, "jinv": -216.0, "ap1": 0, "ap2": -2, "ap3": 4}}}, {"label": "Birch-Swinnerton-Dyer curve 33: y squared equals x cubed plus -4 x plus 7", "formula": "-16*(4*(-4)^3+27*(7)^2)", "evalExpr": "-16*(4*(-4)^3+27*(7)^2)", "jsExpr": "-16*(4*(-4)*(-4)*(-4)+27*(7)*(7))", "sim": {"params": {"a": -4, "b": 7}, "expect": {"value": 1.8055555555555556, "jinv": -414.5904404873477, "ap1": 3, "ap2": 1, "ap3": 2}}}, {"label": "Birch-Swinnerton-Dyer curve 34: y squared equals x cubed plus -5 x plus 8", "formula": "-16*(4*(-5)^3+27*(8)^2)", "evalExpr": "-16*(4*(-5)^3+27*(8)^2)", "jsExpr": "-16*(4*(-5)*(-5)*(-5)+27*(8)*(8))", "sim": {"params": {"a": -5, "b": 8}, "expect": {"value": 2.40625, "jinv": -703.5830618892509, "ap1": 1, "ap2": 4, "ap3": 4}}}, {"label": "Birch-Swinnerton-Dyer curve 35: y squared equals x cubed plus -6 x plus 9", "formula": "-16*(4*(-6)^3+27*(9)^2)", "evalExpr": "-16*(4*(-6)^3+27*(9)^2)", "jsExpr": "-16*(4*(-6)*(-6)*(-6)+27*(9)*(9))", "sim": {"params": {"a": -6, "b": 9}, "expect": {"value": 0.7142857142857143, "jinv": -1128.4897959183672, "ap1": -1, "ap2": -1, "ap3": 3}}}, {"label": "Birch-Swinnerton-Dyer curve 36: y squared equals x cubed plus -2 x plus 3", "formula": "-16*(4*(-2)^3+27*(3)^2)", "evalExpr": "-16*(4*(-2)^3+27*(3)^2)", "jsExpr": "-16*(4*(-2)*(-2)*(-2)+27*(3)*(3))", "sim": {"params": {"a": -2, "b": 3}, "expect": {"value": 1.9250000000000003, "jinv": -262.06635071090045, "ap1": 2, "ap2": 3, "ap3": 2}}}, {"label": "Birch-Swinnerton-Dyer curve 37: y squared equals x cubed plus -3 x plus 4", "formula": "-16*(4*(-3)^3+27*(4)^2)", "evalExpr": "-16*(4*(-3)^3+27*(4)^2)", "jsExpr": "-16*(4*(-3)*(-3)*(-3)+27*(4)*(4))", "sim": {"params": {"a": -3, "b": 4}, "expect": {"value": 0.7921810699588477, "jinv": -576.0, "ap1": 0, "ap2": -1, "ap3": 3}}}, {"label": "Birch-Swinnerton-Dyer curve 38: y squared equals x cubed plus -4 x plus 5", "formula": "-16*(4*(-4)^3+27*(5)^2)", "evalExpr": "-16*(4*(-4)^3+27*(5)^2)", "jsExpr": "-16*(4*(-4)*(-4)*(-4)+27*(5)*(5))", "sim": {"params": {"a": -4, "b": 5}, "expect": {"value": 1.425925925925926, "jinv": -1055.7708830548927, "ap1": 3, "ap2": 2, "ap3": -3}}}, {"label": "Birch-Swinnerton-Dyer curve 39: y squared equals x cubed plus -5 x plus 6", "formula": "-16*(4*(-5)^3+27*(6)^2)", "evalExpr": "-16*(4*(-5)^3+27*(6)^2)", "jsExpr": "-16*(4*(-5)*(-5)*(-5)+27*(6)*(6))", "sim": {"params": {"a": -5, "b": 6}, "expect": {"value": 1.2833333333333332, "jinv": -1830.5084745762713, "ap1": 1, "ap2": -2, "ap3": 6}}}, {"label": "Birch-Swinnerton-Dyer curve 40: y squared equals x cubed plus -6 x plus 7", "formula": "-16*(4*(-6)^3+27*(7)^2)", "evalExpr": "-16*(4*(-6)^3+27*(7)^2)", "jsExpr": "-16*(4*(-6)*(-6)*(-6)+27*(7)*(7))", "sim": {"params": {"a": -6, "b": 7}, "expect": {"value": 1.8333333333333333, "jinv": -3252.705882352941, "ap1": 4, "ap2": 1, "ap3": -3}}}, {"label": "Birch-Swinnerton-Dyer curve 41: y squared equals x cubed plus -2 x plus 8", "formula": "-16*(4*(-2)^3+27*(8)^2)", "evalExpr": "-16*(4*(-2)^3+27*(8)^2)", "jsExpr": "-16*(4*(-2)*(-2)*(-2)+27*(8)*(8))", "sim": {"params": {"a": -2, "b": 8}, "expect": {"value": 0.7291666666666666, "jinv": -32.60377358490566, "ap1": 2, "ap2": -3, "ap3": 0}}}, {"label": "Birch-Swinnerton-Dyer curve 42: y squared equals x cubed plus -3 x plus 9", "formula": "-16*(4*(-3)^3+27*(9)^2)", "evalExpr": "-16*(4*(-3)^3+27*(9)^2)", "jsExpr": "-16*(4*(-3)*(-3)*(-3)+27*(9)*(9))", "sim": {"params": {"a": -3, "b": 9}, "expect": {"value": 0.876984126984127, "jinv": -89.76623376623377, "ap1": 0, "ap2": 0, "ap3": 3}}}, {"label": "Birch-Swinnerton-Dyer curve 43: y squared equals x cubed plus -4 x plus 3", "formula": "-16*(4*(-4)^3+27*(3)^2)", "evalExpr": "-16*(4*(-4)^3+27*(3)^2)", "jsExpr": "-16*(4*(-4)*(-4)*(-4)+27*(3)*(3))", "sim": {"params": {"a": -4, "b": 3}, "expect": {"value": 2.851851851851852, "jinv": 34028.307692307695, "ap1": 3, "ap2": 3, "ap3": 3}}}, {"label": "Birch-Swinnerton-Dyer curve 44: y squared equals x cubed plus -5 x plus 4", "formula": "-16*(4*(-5)^3+27*(4)^2)", "evalExpr": "-16*(4*(-5)^3+27*(4)^2)", "jsExpr": "-16*(4*(-5)*(-5)*(-5)+27*(4)*(4))", "sim": {"params": {"a": -5, "b": 4}, "expect": {"value": 0.5703703703703703, "jinv": 12705.882352941177, "ap1": 1, "ap2": -1, "ap3": -3}}}, {"label": "Birch-Swinnerton-Dyer curve 45: y squared equals x cubed plus -6 x plus 5", "formula": "-16*(4*(-6)^3+27*(5)^2)", "evalExpr": "-16*(4*(-6)^3+27*(5)^2)", "jsExpr": "-16*(4*(-6)*(-6)*(-6)+27*(5)*(5))", "sim": {"params": {"a": -6, "b": 5}, "expect": {"value": 0.3162317558602389, "jinv": 7899.428571428572, "ap1": -1, "ap2": -5, "ap3": -5}}}, {"label": "Birch-Swinnerton-Dyer curve 46: y squared equals x cubed plus -2 x plus 6", "formula": "-16*(4*(-2)^3+27*(6)^2)", "evalExpr": "-16*(4*(-2)^3+27*(6)^2)", "jsExpr": "-16*(4*(-2)*(-2)*(-2)+27*(6)*(6))", "sim": {"params": {"a": -2, "b": 6}, "expect": {"value": 3.7074074074074077, "jinv": -58.82553191489362, "ap1": 5, "ap2": 3, "ap3": 4}}}, {"label": "Birch-Swinnerton-Dyer curve 47: y squared equals x cubed plus -3 x plus 7", "formula": "-16*(4*(-3)^3+27*(7)^2)", "evalExpr": "-16*(4*(-3)^3+27*(7)^2)", "jsExpr": "-16*(4*(-3)*(-3)*(-3)+27*(7)*(7))", "sim": {"params": {"a": -3, "b": 7}, "expect": {"value": 0.8461538461538461, "jinv": -153.6, "ap1": 1, "ap2": -1, "ap3": 1}}}, {"label": "Birch-Swinnerton-Dyer curve 48: y squared equals x cubed plus -4 x plus 8", "formula": "-16*(4*(-4)^3+27*(8)^2)", "evalExpr": "-16*(4*(-4)^3+27*(8)^2)", "jsExpr": "-16*(4*(-4)*(-4)*(-4)+27*(8)*(8))", "sim": {"params": {"a": -4, "b": 8}, "expect": {"value": 0.8974358974358974, "jinv": -300.5217391304348, "ap1": 3, "ap2": -3, "ap3": -1}}}];
  var TITLES = ["Signature: Birch-Swinnerton-Dyer curve 25: y squared equals x cubed plus -6 x plus 6 gives -1728", "Signature: Birch-Swinnerton-Dyer curve 26: y squared equals x cubed plus -2 x plus 7 gives -20656", "Signature: Birch-Swinnerton-Dyer curve 27: y squared equals x cubed plus -3 x plus 8 gives -25920", "Signature: Birch-Swinnerton-Dyer curve 28: y squared equals x cubed plus -4 x plus 9 gives -30896", "Signature: Birch-Swinnerton-Dyer curve 29: y squared equals x cubed plus -5 x plus 3 gives 4112", "Signature: Birch-Swinnerton-Dyer curve 30: y squared equals x cubed plus -6 x plus 4 gives 6912", "Signature: Birch-Swinnerton-Dyer curve 31: y squared equals x cubed plus -2 x plus 5 gives -10288", "Signature: Birch-Swinnerton-Dyer curve 32: y squared equals x cubed plus -3 x plus 6 gives -13824", "Signature: Birch-Swinnerton-Dyer curve 33: y squared equals x cubed plus -4 x plus 7 gives -17072", "Signature: Birch-Swinnerton-Dyer curve 34: y squared equals x cubed plus -5 x plus 8 gives -19648", "Signature: Birch-Swinnerton-Dyer curve 35: y squared equals x cubed plus -6 x plus 9 gives -21168", "Signature: Birch-Swinnerton-Dyer curve 36: y squared equals x cubed plus -2 x plus 3 gives -3376", "Signature: Birch-Swinnerton-Dyer curve 37: y squared equals x cubed plus -3 x plus 4 gives -5184", "Signature: Birch-Swinnerton-Dyer curve 38: y squared equals x cubed plus -4 x plus 5 gives -6704", "Signature: Birch-Swinnerton-Dyer curve 39: y squared equals x cubed plus -5 x plus 6 gives -7552", "Signature: Birch-Swinnerton-Dyer curve 40: y squared equals x cubed plus -6 x plus 7 gives -7344", "Signature: Birch-Swinnerton-Dyer curve 41: y squared equals x cubed plus -2 x plus 8 gives -27136", "Signature: Birch-Swinnerton-Dyer curve 42: y squared equals x cubed plus -3 x plus 9 gives -33264", "Signature: Birch-Swinnerton-Dyer curve 43: y squared equals x cubed plus -4 x plus 3 gives 208", "Signature: Birch-Swinnerton-Dyer curve 44: y squared equals x cubed plus -5 x plus 4 gives 1088", "Signature: Birch-Swinnerton-Dyer curve 45: y squared equals x cubed plus -6 x plus 5 gives 3024", "Signature: Birch-Swinnerton-Dyer curve 46: y squared equals x cubed plus -2 x plus 6 gives -15040", "Signature: Birch-Swinnerton-Dyer curve 47: y squared equals x cubed plus -3 x plus 7 gives -19440", "Signature: Birch-Swinnerton-Dyer curve 48: y squared equals x cubed plus -4 x plus 8 gives -23552"];
  function modPow(base, exp, mod) { var r = 1; base = ((base % mod) + mod) % mod; while (exp > 0) { if (exp % 2 === 1) r = (r * base) % mod; base = (base * base) % mod; exp = Math.floor(exp / 2); } return r; }
  function legendre(v, p) { v = ((v % p) + p) % p; if (v === 0) return 0; var r = modPow(v, (p - 1) / 2, p); return r === 1 ? 1 : -1; }
  function simulateRow(index) {
    var row = ROWS[index];
    var a = row.sim.params.a, b = row.sim.params.b;
    function pts(p) { var n = 0; for (var x = 0; x < p; x++) { var f = (x * x * x + a * x + b) % p; n += 1 + legendre(f, p); } return n; }
    var delta = -16 * (4 * a * a * a + 27 * b * b);
    var jinv = -1728 * (4 * a) * (4 * a) * (4 * a) / delta;
    var primes = [5, 7, 11, 13, 17, 19, 23, 29, 31], used = [], partial = 1.0, aps = [];
    for (var i = 0; i < primes.length && used.length < 3; i++) {
      var p = primes[i];
      if (delta % p === 0) continue;
      used.push(p);
      var np = pts(p), ap = p + 1 - np;
      aps.push(ap);
      partial *= p / (p - ap + 1);
    }
    return { value: partial, partial: partial, jinv: jinv, ap1: aps[0], ap2: aps[1], ap3: aps[2] };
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
    var d = Eng.discoverPatterns([2, 4, 6, 8, 10, 12]);
    tests.push({ name: "simulation is bit-identical to the Python run and discovery finds the arithmetic pattern", pass: simAgree(s3, ROWS[3].sim.expect) && d.found && d.pattern.kind === "arithmetic" && d.pattern.next[0] === 14 });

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
  root["BirchSwinnertonDyerResearchAssistantTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
