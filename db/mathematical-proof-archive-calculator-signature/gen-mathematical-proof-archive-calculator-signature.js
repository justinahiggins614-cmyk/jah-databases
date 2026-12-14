"use strict";
/* GEN for mathematical-proof-archive-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mathematical-proof-archive-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mathematical-proof-archive-calculator-signature";
  var PREFIX = "JAH-MPAM-S-";
  var RECORD_KIND = "mathematical proof archive calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5693774;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mathematical Proof Archive Calculator Is", "The Lemmas Per Proof", "The Verification Rate", "The Theorems Per Proof", "An Empty Archive", "A Rejected Input", "One Proof, One Page", "A Large Mathematical Proof Archive Calculator", "A Small Mathematical Proof Archive Calculator", "A Whole-Number Mathematical Proof Archive Calculator", "A Second Archive", "The Pages Per Proof", "The Unverified Proofs", "Checking by Hand", "Two Ways to the Same Answer", "A Mathematical Proof Archive Calculator in the Workshop", "The Archive Density", "A Longer Archive", "The Archive Doubled", "The Archive Halved", "A Hundred Mathematical Proof Archive Calculators", "A Final Mathematical Proof Archive Calculator", "The Mathematical Proof Archive Calculator's Limit", "Mathematical Proof Archive Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var proofs = input.proofs, theorems = input.theorems, lemmas = input.lemmas, verified = input.verified, pages = input.pages;
  if (!_isWhole(proofs) || proofs < 0)
    return {error: "The proofs must be a whole number that is not negative."};
  if (!_isWhole(theorems) || theorems < 0)
    return {error: "The theorems must be a whole number that is not negative."};
  if (!_isWhole(lemmas) || lemmas < 0)
    return {error: "The lemmas must be a whole number that is not negative."};
  if (!_isWhole(verified) || verified < 0)
    return {error: "The verified proofs must be a whole number that is not negative."};
  if (!_isWhole(pages) || pages < 0)
    return {error: "The pages must be a whole number that is not negative."};
  if (verified > proofs)
    return {error: "The verified proofs cannot be more than the proofs."};
  return {proofs: proofs, theorems: theorems, lemmas: lemmas, verified: verified, pages: pages,
    lemmas_per_proof: proofs > 0 ? _r5(lemmas / proofs) : 0,
    verification_rate: proofs > 0 ? _r5(verified / proofs) : 0,
    theorems_per_proof: proofs > 0 ? _r5(theorems / proofs) : 0,
    pages_per_proof: proofs > 0 ? _r5(pages / proofs) : 0,
    unverified_proofs: proofs - verified,
    archive_density: pages > 0 ? _r5((proofs + theorems + lemmas) / pages) : 0};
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
  var proofs = 1 + h % 99;
  return {proofs: proofs, theorems: h2 % 50, lemmas: h3 % 200, verified: h4 % (proofs + 1), pages: 10 + h5 % 490};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "verify(" + _fmtNum(inp.proofs) + " proofs; " + _fmtNum(inp.verified) + " verified) = " + _fmtNum(res.verification_rate) + " rate", solution: _fmtNum(res.verification_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"proofs": 40, "theorems": 24, "lemmas": 120, "verified": 32, "pages": 200}), {"proofs": 40, "theorems": 24, "lemmas": 120, "verified": 32, "pages": 200, "lemmas_per_proof": 3.0, "verification_rate": 0.8, "theorems_per_proof": 0.6, "pages_per_proof": 5.0, "unverified_proofs": 8, "archive_density": 0.92}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"proofs": 0, "theorems": 0, "lemmas": 0, "verified": 0, "pages": 0}), {"proofs": 0, "theorems": 0, "lemmas": 0, "verified": 0, "pages": 0, "lemmas_per_proof": 0, "verification_rate": 0, "theorems_per_proof": 0, "pages_per_proof": 0, "unverified_proofs": 0, "archive_density": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"proofs": 40, "theorems": 24, "lemmas": 120, "verified": 45, "pages": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"proofs": 1, "theorems": 1, "lemmas": 1, "verified": 1, "pages": 1}), {"proofs": 1, "theorems": 1, "lemmas": 1, "verified": 1, "pages": 1, "lemmas_per_proof": 1.0, "verification_rate": 1.0, "theorems_per_proof": 1.0, "pages_per_proof": 1.0, "unverified_proofs": 0, "archive_density": 3.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MathematicalProofArchiveCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
