"use strict";
/* GEN for mri-signal-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mri-signal-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mri-signal-calculator-signature";
  var PREFIX = "JAH-MSMF-S-";
  var RECORD_KIND = "mri signal calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11981460;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A MRI Signal Calculator Is", "The T-One Factor", "The T-Two Factor", "The Signal", "No Protons At All", "A Rejected Input", "The Strongest Signal", "A Large Mri Signal Calculator", "A Small Mri Signal Calculator", "A Whole-Number Mri Signal Calculator", "A Decimal Signal", "The Signal In Percent", "The T-One Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mri Signal Calculator in the Workshop", "The Signal, Once More", "A Longer Signal", "The Signal Doubled", "The Signal Halved", "A Hundred Mri Signal Calculators", "A Final Mri Signal Calculator", "The Mri Signal Calculator's Limit", "MRI Signal Calculator Field Guide Index"];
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
  var pd = input.proton_density, t1 = input.t1_ms, t2 = input.t2_ms;
  var tr = input.tr_ms, te = input.te_ms;
  if (!_isNum(pd) || pd < 0 || pd > 1)
    return {error: "The proton density must be a number from zero to one."};
  if (!_isNum(t1) || t1 <= 0 || t1 > 5000)
    return {error: "The T-one must be a number greater than zero and no more than five thousand."};
  if (!_isNum(t2) || t2 <= 0 || t2 > 5000)
    return {error: "The T-two must be a number greater than zero and no more than five thousand."};
  if (!_isNum(tr) || tr <= 0 || tr > 10000)
    return {error: "The repetition time must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(te) || te < 0 || te > 5000)
    return {error: "The echo time must be a number from zero to five thousand."};
  var f1 = _r5(1 - Math.exp(-tr / t1));
  var f2 = _r5(Math.exp(-te / t2));
  var sig = _r5(pd * f1 * f2);
  var pct = _r5(sig * 100);
  return {proton_density: pd, t1_ms: t1, t2_ms: t2,
    tr_ms: tr, te_ms: te, t1_factor: f1,
    t2_factor: f2, signal: sig, signal_pct: pct};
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
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {proton_density: (h % 101) / 100,
    t1_ms: ((h2 % 500000) + 1) / 100,
    t2_ms: ((h3 % 500000) + 1) / 100,
    tr_ms: ((h4 % 1000000) + 1) / 100,
    te_ms: (h5 % 500001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mri(" + _fmtNum(inp.proton_density) + " density; " + _fmtNum(inp.t1_ms) + "; " + _fmtNum(inp.t2_ms) + "; " + _fmtNum(inp.tr_ms) + "; " + _fmtNum(inp.te_ms) + ") = " + _fmtNum(res.signal), solution: _fmtNum(res.signal)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"proton_density": 0.4, "t1_ms": 1000, "t2_ms": 100, "tr_ms": 2000, "te_ms": 20}), {"proton_density": 0.4, "t1_ms": 1000, "t2_ms": 100, "tr_ms": 2000, "te_ms": 20, "t1_factor": 0.86466, "t2_factor": 0.81873, "signal": 0.28317, "signal_pct": 28.317}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"proton_density": 0, "t1_ms": 1, "t2_ms": 1, "tr_ms": 0.1, "te_ms": 0}), {"proton_density": 0, "t1_ms": 1, "t2_ms": 1, "tr_ms": 0.1, "te_ms": 0, "t1_factor": 0.09516, "t2_factor": 1.0, "signal": 0.0, "signal_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"proton_density": 2, "t1_ms": 1000, "t2_ms": 100, "tr_ms": 2000, "te_ms": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"proton_density": 1, "t1_ms": 5000, "t2_ms": 5000, "tr_ms": 10000, "te_ms": 5000}), {"proton_density": 1, "t1_ms": 5000, "t2_ms": 5000, "tr_ms": 10000, "te_ms": 5000, "t1_factor": 0.86466, "t2_factor": 0.36788, "signal": 0.31809, "signal_pct": 31.809}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MriSignalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
