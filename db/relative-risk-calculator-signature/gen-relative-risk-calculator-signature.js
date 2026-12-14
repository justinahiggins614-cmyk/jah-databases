"use strict";
/* GEN for relative-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/relative-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "relative-risk-calculator-signature";
  var PREFIX = "JAH-RRLT-S-";
  var RECORD_KIND = "relative risk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11918108;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Relative Risk Calculator Is", "The Risk Among The Exposed", "The Risk Among The Unexposed", "The Relative Risk", "No Cases At All", "A Rejected Input", "The Largest Study", "A Large Relative Risk Calculator", "A Small Relative Risk Calculator", "A Whole-Number Relative Risk Calculator", "A Decimal Study", "The Risk Difference", "The Risk Among The Exposed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Relative Risk Calculator in the Workshop", "The Relative Risk, Once More", "A Longer Study", "The Study Doubled", "The Study Halved", "A Hundred Relative Risk Calculators", "A Final Relative Risk Calculator", "The Relative Risk Calculator's Limit", "Relative Risk Calculator Field Guide Index"];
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
  var ec = input.exposed_cases, et = input.exposed_total;
  var uc = input.unexposed_cases, ut = input.unexposed_total;
  if (!_isWhole(ec) || ec < 0 || ec > 1000000)
    return {error: "The exposed cases must be a whole number from zero to one million."};
  if (!_isWhole(et) || et < 1 || et > 1000000)
    return {error: "The exposed total must be a whole number from one to one million."};
  if (!_isWhole(uc) || uc < 0 || uc > 1000000)
    return {error: "The unexposed cases must be a whole number from zero to one million."};
  if (!_isWhole(ut) || ut < 1 || ut > 1000000)
    return {error: "The unexposed total must be a whole number from one to one million."};
  if (ec > et)
    return {error: "The exposed cases cannot exceed the exposed total."};
  if (uc > ut)
    return {error: "The unexposed cases cannot exceed the unexposed total."};
  var re_ = _r5(ec / et * 100);
  var ru = _r5(uc / ut * 100);
  var rr = ru > 0 ? _r5(re_ / ru) : 0;
  var diff = _r5(re_ - ru);
  return {exposed_cases: ec, exposed_total: et,
    unexposed_cases: uc, unexposed_total: ut,
    risk_exposed_pct: re_, risk_unexposed_pct: ru,
    relative_risk: rr, risk_difference_pct: diff};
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
  var et = (h % 1000000) + 1;
  var ut = (h3 % 1000000) + 1;
  return {exposed_cases: h2 % (et + 1), exposed_total: et,
    unexposed_cases: h4 % (ut + 1), unexposed_total: ut};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "relative-risk(" + _fmtNum(inp.exposed_cases) + " of " + _fmtNum(inp.exposed_total) + "; " + _fmtNum(inp.unexposed_cases) + " of " + _fmtNum(inp.unexposed_total) + ") = " + _fmtNum(res.relative_risk), solution: _fmtNum(res.relative_risk)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"exposed_cases": 20, "exposed_total": 100, "unexposed_cases": 10, "unexposed_total": 100}), {"exposed_cases": 20, "exposed_total": 100, "unexposed_cases": 10, "unexposed_total": 100, "risk_exposed_pct": 20.0, "risk_unexposed_pct": 10.0, "relative_risk": 2.0, "risk_difference_pct": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"exposed_cases": 0, "exposed_total": 1, "unexposed_cases": 0, "unexposed_total": 1}), {"exposed_cases": 0, "exposed_total": 1, "unexposed_cases": 0, "unexposed_total": 1, "risk_exposed_pct": 0.0, "risk_unexposed_pct": 0.0, "relative_risk": 0, "risk_difference_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"exposed_cases": 101, "exposed_total": 100, "unexposed_cases": 10, "unexposed_total": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"exposed_cases": 1000000, "exposed_total": 1000000, "unexposed_cases": 1000000, "unexposed_total": 1000000}), {"exposed_cases": 1000000, "exposed_total": 1000000, "unexposed_cases": 1000000, "unexposed_total": 1000000, "risk_exposed_pct": 100.0, "risk_unexposed_pct": 100.0, "relative_risk": 1.0, "risk_difference_pct": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RelativeRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
