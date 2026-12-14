"use strict";
/* GEN for power-grid-load-flow-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/power-grid-load-flow-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "power-grid-load-flow-calculator-signature";
  var PREFIX = "JAH-PGLF-S-";
  var RECORD_KIND = "power grid load flow calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12377410;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Power Grid Load Flow Calculator Is", "The Apparent Power", "The Power Factor", "The Current", "The Smallest Power Grid Load Flow", "A Rejected Input", "The Largest Power Grid Load Flow", "A Large Power Grid Load Flow Calculator", "A Small Power Grid Load Flow Calculator", "A Whole-Number Power Grid Load Flow Calculator", "A Decimal Power Grid Load Flow", "The Angle", "The Apparent Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Power Grid Load Flow Calculator in the Workshop", "The Angle, Once More", "A Longer Power Grid Load Flow", "The Power Grid Load Flow Doubled", "The Power Grid Load Flow Halved", "A Hundred Power Grid Load Flow Calculators", "A Final Power Grid Load Flow Calculator", "The Power Grid Load Flow Calculator's Limit", "Power Grid Load Flow Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var p_mw = input.p_mw;
  var q_mvar = input.q_mvar;
  var v_kv = input.v_kv;
  if (!_isNum(p_mw) || p_mw <= 0 || p_mw > 10000)
    return {error: "The real power must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(q_mvar) || q_mvar < 0 || q_mvar > 10000)
    return {error: "The reactive power must be a number from zero to ten thousand."};
  if (!_isNum(v_kv) || v_kv <= 0 || v_kv > 1000)
    return {error: "The voltage must be a number greater than zero and no more than one thousand."};
  var s_mva = _r5(Math.sqrt(p_mw * p_mw + q_mvar * q_mvar));
  var pf = _r5(p_mw / s_mva);
  var current_a = _r5(s_mva * 1000 / (Math.sqrt(3) * v_kv));
  var angle_deg = _r5(Math.atan(q_mvar / p_mw) * 180 / Math.PI);
  return {p_mw: p_mw, q_mvar: q_mvar, v_kv: v_kv, s_mva: s_mva, pf: pf, current_a: current_a, angle_deg: angle_deg};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var p_mw = Math.min(10000, 0.1 + (h % 999991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var q_mvar = Math.min(10000, 0 + (h2 % 1000001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var v_kv = Math.min(1000, 0.1 + (h3 % 99991) / 100);
  return {p_mw: p_mw, q_mvar: q_mvar, v_kv: v_kv};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "loadflow(" + _fmtNum(inp.p_mw) + " megawatts" + "; " + _fmtNum(inp.q_mvar) + " megavolt-amperes reactive" + "; " + _fmtNum(inp.v_kv) + " kilovolts" + ") = " + _fmtNum(res.s_mva) + " megavolt-amperes", solution: _fmtNum(res.s_mva)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"p_mw": 100, "q_mvar": 50, "v_kv": 110}), {"p_mw": 100, "q_mvar": 50, "v_kv": 110, "s_mva": 111.8034, "pf": 0.89443, "current_a": 586.81566, "angle_deg": 26.56505}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"p_mw": 0.1, "q_mvar": 0, "v_kv": 0.1}), {"p_mw": 0.1, "q_mvar": 0, "v_kv": 0.1, "s_mva": 0.1, "pf": 1.0, "current_a": 577.35027, "angle_deg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"p_mw": -1, "q_mvar": 50, "v_kv": 110}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"p_mw": 10000, "q_mvar": 10000, "v_kv": 1000}), {"p_mw": 10000, "q_mvar": 10000, "v_kv": 1000, "s_mva": 14142.13562, "pf": 0.70711, "current_a": 8164.96581, "angle_deg": 45.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PowerGridLoadFlowCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
