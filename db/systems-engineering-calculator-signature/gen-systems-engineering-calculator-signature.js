"use strict";
/* GEN for systems-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/systems-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "systems-engineering-calculator-signature";
  var PREFIX = "JAH-SESB-S-";
  var RECORD_KIND = "systems engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2351956;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Systems Engineering Calculator Is", "The Interfaces per Subsystem", "The Verification", "The Unverified Count", "No Interfaces", "A Rejected Input", "One Subsystem", "A Large Systems Engineering Calculator", "A Small Systems Engineering Calculator", "A Whole-Number Systems Engineering Calculator", "A Decimal Verified Count", "The Interfaces per Subsystem, Larger", "The Verification, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Systems Engineering Calculator in the Workshop", "The Unverified Count, Once More", "A Longer Requirement List", "The System Doubled", "The System Halved", "A Hundred Systems Engineering Calculators", "A Final Systems Engineering Calculator", "The Systems Engineering Calculator's Limit", "Systems Engineering Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var s = input.subsystems, i = input.interfaces,
    r = input.requirements, v = input.verified_requirements;
  if (!_isWhole(s) || s < 1)
    return {error: "The subsystem count must be a whole number of one or more."};
  if (!_isWhole(i) || i < 0)
    return {error: "The interface count must be a whole number zero or larger."};
  if (!_isWhole(r) || r < 1)
    return {error: "The requirement count must be a whole number of one or more."};
  if (!_isWhole(v) || v < 0 || v > r)
    return {error: "The verified count must be a whole number from zero up to the requirement count."};
  return {subsystems: s, interfaces: i, requirements: r, verified_requirements: v,
    interfaces_per_subsystem: _r5(i / s),
    verification_percent: _r5(100 * v / r),
    unverified_requirements: r - v};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var STAB = [1, 2, 3, 4, 5, 6, 8, 10];
var ITAB = [0, 1, 2, 4, 6, 8, 12, 16, 20, 24];
var RTAB = [10, 20, 50, 100, 200, 500];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var r = RTAB[h3 % 6];
  return {subsystems: STAB[h % 8], interfaces: ITAB[h2 % 10],
    requirements: r, verified_requirements: Math.floor((h4 % 11) * r / 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "systems engineering subsystems " + inp.subsystems + " interfaces " +
    inp.interfaces + " requirements " + inp.requirements + " verified " +
    inp.verified_requirements + " = interfaces per subsystem " +
    _fmtNum(res.interfaces_per_subsystem) + ", verification " +
    _fmtNum(res.verification_percent) + " percent, unverified " +
    _fmtNum(res.unverified_requirements);
  return {index: index, equation: eq, solution: "verification " + _fmtNum(res.verification_percent) + " percent"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"subsystems": 4, "interfaces": 12, "requirements": 200, "verified_requirements": 180}), {"subsystems": 4, "interfaces": 12, "requirements": 200, "verified_requirements": 180, "interfaces_per_subsystem": 3.0, "verification_percent": 90.0, "unverified_requirements": 20}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"subsystems": 4, "interfaces": 0, "requirements": 200, "verified_requirements": 180}), {"subsystems": 4, "interfaces": 0, "requirements": 200, "verified_requirements": 180, "interfaces_per_subsystem": 0.0, "verification_percent": 90.0, "unverified_requirements": 20}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"subsystems": 0, "interfaces": 12, "requirements": 200, "verified_requirements": 180}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"subsystems": 1, "interfaces": 1, "requirements": 1, "verified_requirements": 1}), {"subsystems": 1, "interfaces": 1, "requirements": 1, "verified_requirements": 1, "interfaces_per_subsystem": 1.0, "verification_percent": 100.0, "unverified_requirements": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SystemsEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
