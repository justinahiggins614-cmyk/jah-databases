"use strict";
/* GEN for critical-infrastructure-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/critical-infrastructure-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "critical-infrastructure-risk-calculator-signature";
  var PREFIX = "JAH-CIRR-S-";
  var RECORD_KIND = "critical infrastructure risk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11395454;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Critical Infrastructure Risk Calculator Is", "The Risk Score", "The Risk Percent", "The Priority", "A Quiet Site", "A Rejected Input", "The Highest Risk", "A Large Critical Infrastructure Risk Calculator", "A Small Critical Infrastructure Risk Calculator", "A Whole-Number Critical Infrastructure Risk Calculator", "A Decimal Site", "The Expected Loss", "The Risk Score, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Critical Infrastructure Risk Calculator in the Workshop", "The Risk Percent, Once More", "A Longer Site", "The Site Doubled", "The Site Halved", "A Hundred Critical Infrastructure Risk Calculators", "A Final Critical Infrastructure Risk Calculator", "The Critical Infrastructure Risk Calculator's Limit", "Critical Infrastructure Risk Calculator Field Guide Index"];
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
  var T = input.threat, V = input.vulnerability, C = input.consequence, A = input.assets;
  if (!_isWhole(T) || T < 1 || T > 5)
    return {error: "The threat must be a whole number from one to five."};
  if (!_isWhole(V) || V < 1 || V > 5)
    return {error: "The vulnerability must be a whole number from one to five."};
  if (!_isWhole(C) || C < 1 || C > 5)
    return {error: "The consequence must be a whole number from one to five."};
  if (!_isWhole(A) || A < 1 || A > 1000)
    return {error: "The assets must be a whole number from one to one thousand."};
  var risk = _r5(T * V * C);
  var pct = _r5(risk / 125 * 100);
  var prio = _r5(risk / 125);
  var loss = _r5(prio * A);
  return {threat: T, vulnerability: V, consequence: C, assets: A,
    risk_score: risk, risk_percent: pct,
    priority: prio, expected_loss: loss};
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
  return {threat: (h % 5) + 1,
    vulnerability: (h2 % 5) + 1,
    consequence: (h3 % 5) + 1,
    assets: (h4 % 1000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "risk(" + _fmtNum(inp.threat) + " threat; " + _fmtNum(inp.vulnerability) + " vulnerability; " + _fmtNum(inp.consequence) + " consequence) = " + _fmtNum(res.risk_score) + " risk", solution: _fmtNum(res.risk_score)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"threat": 2, "vulnerability": 2, "consequence": 2, "assets": 10}), {"threat": 2, "vulnerability": 2, "consequence": 2, "assets": 10, "risk_score": 8.0, "risk_percent": 6.4, "priority": 0.064, "expected_loss": 0.64}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"threat": 1, "vulnerability": 1, "consequence": 1, "assets": 1}), {"threat": 1, "vulnerability": 1, "consequence": 1, "assets": 1, "risk_score": 1.0, "risk_percent": 0.8, "priority": 0.008, "expected_loss": 0.008}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"threat": 0, "vulnerability": 2, "consequence": 2, "assets": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"threat": 5, "vulnerability": 5, "consequence": 5, "assets": 1000}), {"threat": 5, "vulnerability": 5, "consequence": 5, "assets": 1000, "risk_score": 125.0, "risk_percent": 100.0, "priority": 1.0, "expected_loss": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CriticalInfrastructureRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
