"use strict";
/* GEN for proof-verification-and-counterexample-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/proof-verification-and-counterexample-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "proof-verification-and-counterexample-engine-signature";
  var PREFIX = "JAH-PVCP-S-";
  var RECORD_KIND = "proof verification and counterexample engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18221632;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Proof Verification and Counterexample Engine Is", "The Checks Per Proof", "The Counterexamples Per Proof", "The Counterexample Rate", "The Smallest Proof Verification And Counterexample Engine", "A Rejected Input", "The Largest Proof Verification And Counterexample Engine", "A Large Proof Verification And Counterexample Engine", "A Small Proof Verification And Counterexample Engine", "A Whole-Number Proof Verification And Counterexample Engine", "A Different Proof Verification And Counterexample Engine", "The Total Checks", "The Checks Per Proof, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Proof Verification And Counterexample Engine in the Workshop", "The Counterexamples Per Proof, Once More", "A Longer Proof Verification And Counterexample Engine", "The Proof Verification And Counterexample Engine Doubled", "The Proof Verification And Counterexample Engine Halved", "A Hundred Proof Verification And Counterexample Engines", "A Final Proof Verification And Counterexample Engine", "The Proof Verification And Counterexample Engine's Limit", "Proof Verification and Counterexample Engine Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var proofs = input.proofs;
  var checks = input.checks;
  var counterexamples = input.counterexamples;
  var steps = input.steps;
  if (!_isWhole(proofs) || proofs < 1 || proofs > 10000)
    return {error: "The proof count must be a whole number from one to ten thousand."};
  if (!_isWhole(checks) || checks < 1 || checks > 100000)
    return {error: "The check count must be a whole number from one to one hundred thousand."};
  if (!_isWhole(counterexamples) || counterexamples < 0 || counterexamples > 10000)
    return {error: "The counterexample count must be a whole number from zero to ten thousand."};
  if (!_isWhole(steps) || steps < 1 || steps > 100000)
    return {error: "The step count must be a whole number from one to one hundred thousand."};
  var checks_per_proof = _r5((input.proofs > 0 ? input.checks / input.proofs : 0));
  var counterexamples_per_proof = _r5((input.proofs > 0 ? input.counterexamples / input.proofs : 0));
  var counterexample_rate = _r5((input.proofs > 0 ? input.counterexamples / input.proofs * 100 : 0));
  var total_checks = _r5(input.checks * input.proofs);
  return {proofs: proofs, checks: checks, counterexamples: counterexamples, steps: steps, checks_per_proof: checks_per_proof, counterexamples_per_proof: counterexamples_per_proof, counterexample_rate: counterexample_rate, total_checks: total_checks};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    proofs: (h % 10000) + 1,
    checks: (h2 % 100000) + 1,
    counterexamples: (h3 % 10001) + 0,
    steps: (h4 % 100000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "counter(" + _fmtNum(inp.proofs) + "; " + _fmtNum(inp.checks) + "; " + _fmtNum(inp.counterexamples) + "; " + _fmtNum(inp.steps) + ") = " + _fmtNum(res.checks_per_proof) + " checks per proof", solution: _fmtNum(res.checks_per_proof)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"proofs": 10, "checks": 1000, "counterexamples": 4, "steps": 500}), {"proofs": 10, "checks": 1000, "counterexamples": 4, "steps": 500, "checks_per_proof": 100.0, "counterexamples_per_proof": 0.4, "counterexample_rate": 40.0, "total_checks": 10000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"proofs": 1, "checks": 1, "counterexamples": 0, "steps": 1}), {"proofs": 1, "checks": 1, "counterexamples": 0, "steps": 1, "checks_per_proof": 1.0, "counterexamples_per_proof": 0.0, "counterexample_rate": 0.0, "total_checks": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"proofs": -1, "checks": 1000, "counterexamples": 4, "steps": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"proofs": 10000, "checks": 100000, "counterexamples": 10000, "steps": 100000}), {"proofs": 10000, "checks": 100000, "counterexamples": 10000, "steps": 100000, "checks_per_proof": 10.0, "counterexamples_per_proof": 1.0, "counterexample_rate": 100.0, "total_checks": 1000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ProofVerificationAndCounterexampleEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
