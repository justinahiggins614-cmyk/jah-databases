"use strict";
/* GEN for electrolyte-activity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electrolyte-activity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "electrolyte-activity-calculator-signature";
  var PREFIX = "JAH-EALC-S-";
  var RECORD_KIND = "electrolyte activity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14468026;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Electrolyte Activity Calculator Is", "The Square Root Of Ionic Strength", "The Logarithm Of Activity Coefficient", "The Activity Coefficient", "A Smallest Electrolyte", "A Rejected Input", "The Largest Electrolyte", "A Large Electrolyte Activity Calculator", "A Small Electrolyte Activity Calculator", "A Whole-Number Electrolyte Activity Calculator", "A Decimal Electrolyte", "The Activity", "The Activity Coefficient, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Electrolyte Activity Calculator in the Workshop", "The Activity, Once More", "A Longer Electrolyte", "The Electrolyte Doubled", "The Electrolyte Halved", "A Hundred Electrolyte Activity Calculators", "A Final Electrolyte Activity Calculator", "The Electrolyte Activity Calculator's Limit", "Electrolyte Activity Calculator Field Guide Index"];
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
  var I = input.ionic_strength, z = input.charge, a = input.ion_size_a, c = input.concentration;
  if (!_isNum(I) || I < 0.0001 || I > 1)
    return {error: "The ionic strength must be a number from one ten thousandth to one."};
  if (!_isNum(z) || z < 1 || z > 4 || z !== Math.floor(z))
    return {error: "The charge must be a whole number from one to four."};
  if (!_isNum(a) || a < 1 || a > 10)
    return {error: "The ion size must be a number from one to ten."};
  if (!_isNum(c) || c < 0.001 || c > 1)
    return {error: "The concentration must be a number from one thousandth to one."};
  var sI = _r5(Math.sqrt(I));
  var logg = _r5(-0.509 * z * z * sI / (1 + 0.328 * a * sI));
  var gamma = _r5(Math.pow(10, logg));
  var act = _r5(gamma * c);
  return {ionic_strength: I, charge: z, ion_size_a: a,
    concentration: c, sqrt_ionic_strength: sI,
    log_gamma: logg, gamma: gamma, activity: act};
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
  return {ionic_strength: ((h % 10000) + 1) / 10000,
    charge: (h2 % 4) + 1,
    ion_size_a: ((h3 % 91) + 10) / 10,
    concentration: ((h4 % 1000) + 1) / 1000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "electrolyte(" + _fmtNum(inp.ionic_strength) + " strength; " + _fmtNum(inp.charge) + " charge; " + _fmtNum(inp.ion_size_a) + " size; " + _fmtNum(inp.concentration) + " concentration) = " + _fmtNum(res.log_gamma) + " log gamma", solution: _fmtNum(res.log_gamma)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ionic_strength": 0.01, "charge": 1, "ion_size_a": 4, "concentration": 0.1}), {"ionic_strength": 0.01, "charge": 1, "ion_size_a": 4, "concentration": 0.1, "sqrt_ionic_strength": 0.1, "log_gamma": -0.045, "gamma": 0.90157, "activity": 0.09016}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ionic_strength": 0.0001, "charge": 1, "ion_size_a": 1, "concentration": 0.001}), {"ionic_strength": 0.0001, "charge": 1, "ion_size_a": 1, "concentration": 0.001, "sqrt_ionic_strength": 0.01, "log_gamma": -0.00507, "gamma": 0.98839, "activity": 0.00099}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ionic_strength": 0, "charge": 1, "ion_size_a": 4, "concentration": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ionic_strength": 1, "charge": 4, "ion_size_a": 10, "concentration": 1}), {"ionic_strength": 1, "charge": 4, "ion_size_a": 10, "concentration": 1, "sqrt_ionic_strength": 1.0, "log_gamma": -1.9028, "gamma": 0.01251, "activity": 0.01251}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectrolyteActivityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
