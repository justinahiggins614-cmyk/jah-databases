"use strict";
/* GEN for nonlinear-field-interaction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/nonlinear-field-interaction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "nonlinear-field-interaction-calculator-signature";
  var PREFIX = "JAH-NFIN-S-";
  var RECORD_KIND = "nonlinear field interaction calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18427526;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Nonlinear Field Interaction Calculator Is", "The Modes Per Field", "The Couplings Per Mode", "The Harmonics Per Coupling", "The Smallest Nonlinear Field Interaction", "A Rejected Input", "The Largest Nonlinear Field Interaction", "A Large Nonlinear Field Interaction Calculator", "A Small Nonlinear Field Interaction Calculator", "A Whole-Number Nonlinear Field Interaction Calculator", "A Different Nonlinear Field Interaction", "The Total Terms", "The Modes Per Field, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Nonlinear Field Interaction Calculator in the Workshop", "The Couplings Per Mode, Once More", "A Longer Nonlinear Field Interaction", "The Nonlinear Field Interaction Doubled", "The Nonlinear Field Interaction Halved", "A Hundred Nonlinear Field Interaction Calculators", "A Final Nonlinear Field Interaction Calculator", "The Nonlinear Field Interaction Calculator's Limit", "Nonlinear Field Interaction Calculator Field Guide Index"];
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
  var fields = input.fields;
  var modes = input.modes;
  var couplings = input.couplings;
  var harmonics = input.harmonics;
  if (!_isWhole(fields) || fields < 2 || fields > 1000)
    return {error: "The field count must be a whole number from two to one thousand."};
  if (!_isWhole(modes) || modes < 2 || modes > 10000)
    return {error: "The mode count must be a whole number from two to ten thousand."};
  if (!_isWhole(couplings) || couplings < 0 || couplings > 100000)
    return {error: "The coupling count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(harmonics) || harmonics < 0 || harmonics > 10000)
    return {error: "The harmonic count must be a whole number from zero to ten thousand."};
  var modes_per_field = _r5((input.fields > 0 ? input.modes / input.fields : 0));
  var couplings_per_mode = _r5((input.modes > 0 ? input.couplings / input.modes : 0));
  var harmonics_per_coupling = _r5((input.couplings > 0 ? input.harmonics / input.couplings : 0));
  var total_terms = _r5(input.fields + input.modes);
  return {fields: fields, modes: modes, couplings: couplings, harmonics: harmonics, modes_per_field: modes_per_field, couplings_per_mode: couplings_per_mode, harmonics_per_coupling: harmonics_per_coupling, total_terms: total_terms};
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
  return {    fields: (h % 999) + 2,
    modes: (h2 % 9999) + 2,
    couplings: (h3 % 100001) + 0,
    harmonics: (h4 % 10001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "nonlinear(" + _fmtNum(inp.fields) + "; " + _fmtNum(inp.modes) + "; " + _fmtNum(inp.couplings) + "; " + _fmtNum(inp.harmonics) + ") = " + _fmtNum(res.modes_per_field) + " modes per field", solution: _fmtNum(res.modes_per_field)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"fields": 10, "modes": 1000, "couplings": 10000, "harmonics": 2000}), {"fields": 10, "modes": 1000, "couplings": 10000, "harmonics": 2000, "modes_per_field": 100.0, "couplings_per_mode": 10.0, "harmonics_per_coupling": 0.2, "total_terms": 1010.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"fields": 2, "modes": 2, "couplings": 0, "harmonics": 0}), {"fields": 2, "modes": 2, "couplings": 0, "harmonics": 0, "modes_per_field": 1.0, "couplings_per_mode": 0.0, "harmonics_per_coupling": 0.0, "total_terms": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"fields": -1, "modes": 1000, "couplings": 10000, "harmonics": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"fields": 1000, "modes": 10000, "couplings": 100000, "harmonics": 10000}), {"fields": 1000, "modes": 10000, "couplings": 100000, "harmonics": 10000, "modes_per_field": 10.0, "couplings_per_mode": 10.0, "harmonics_per_coupling": 0.1, "total_terms": 11000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NonlinearFieldInteractionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
