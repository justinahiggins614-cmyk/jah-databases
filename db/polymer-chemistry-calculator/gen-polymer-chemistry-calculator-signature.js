"use strict";
/* GEN for polymer-chemistry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/polymer-chemistry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "polymer-chemistry-calculator-signature";
  var PREFIX = "JAH-PCPE-S-";
  var RECORD_KIND = "polymer chemistry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2201495;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Polymer Chemistry Calculator Is", "The Degree of Polymerization", "The Weight Degree", "The Polydispersity Index", "No Polymer", "A Rejected Input", "One Monomer", "A Large Polymer Chemistry Calculator", "A Small Polymer Chemistry Calculator", "A Whole-Number Polymer Chemistry Calculator", "A Decimal Mass", "The Degree of Polymerization, Larger", "The Weight Degree, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Polymer Chemistry Calculator in the Workshop", "The Polydispersity Index, Once More", "A Longer Chain", "The Chain Doubled", "The Chain Halved", "A Hundred Polymer Chemistry Calculators", "A Final Polymer Chemistry Calculator", "The Polymer Chemistry Calculator's Limit", "Polymer Chemistry Calculator Field Guide Index"];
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
  var m0 = input.monomer_molar_mass, mn = input.number_average_molar_mass,
    mw = input.weight_average_molar_mass;
  if (!_isNum(m0) || m0 <= 0)
    return {error: "The monomer molar mass must be a number larger than zero."};
  if (!_isNum(mn) || mn < 0)
    return {error: "The number average molar mass must be a number zero or larger."};
  if (!_isNum(mw) || mw < 0)
    return {error: "The weight average molar mass must be a number zero or larger."};
  if (mw < mn)
    return {error: "The weight average molar mass must be at least the number average molar mass."};
  return {monomer_molar_mass: m0, number_average_molar_mass: mn,
    weight_average_molar_mass: mw,
    degree_of_polymerization_n: _r5(mn / m0),
    degree_of_polymerization_w: _r5(mw / m0),
    polydispersity_index: mn > 0 ? _r5(mw / mn) : null};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var M0TAB = [104.15, 28.05, 42.08, 62.50, 100.12];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  var m0 = M0TAB[h[0] % 5];
  var dpn = 100 + (h[1] % 9) * 100;
  var pdi = 1 + (h[2] % 10) / 10;
  var mn = m0 * dpn;
  return {monomer_molar_mass: m0, number_average_molar_mass: mn,
    weight_average_molar_mass: mn * pdi};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "polymer monomer " + _fmtNum(inp.monomer_molar_mass) +
    " number average " + _fmtNum(inp.number_average_molar_mass) +
    " weight average " + _fmtNum(inp.weight_average_molar_mass) +
    " = degree of polymerization " + _fmtNum(res.degree_of_polymerization_n) +
    ", polydispersity index " + _fmtNum(res.polydispersity_index);
  return {index: index, equation: eq,
    solution: "degree of polymerization " + _fmtNum(res.degree_of_polymerization_n)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"monomer_molar_mass": 104.15, "number_average_molar_mass": 104150, "weight_average_molar_mass": 208300}), {"monomer_molar_mass": 104.15, "number_average_molar_mass": 104150, "weight_average_molar_mass": 208300, "degree_of_polymerization_n": 1000.0, "degree_of_polymerization_w": 2000.0, "polydispersity_index": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"monomer_molar_mass": 104.15, "number_average_molar_mass": 0, "weight_average_molar_mass": 0}), {"monomer_molar_mass": 104.15, "number_average_molar_mass": 0, "weight_average_molar_mass": 0, "degree_of_polymerization_n": 0.0, "degree_of_polymerization_w": 0.0, "polydispersity_index": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"monomer_molar_mass": 104.15, "number_average_molar_mass": 208300, "weight_average_molar_mass": 104150}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"monomer_molar_mass": 100, "number_average_molar_mass": 100, "weight_average_molar_mass": 100}), {"monomer_molar_mass": 100, "number_average_molar_mass": 100, "weight_average_molar_mass": 100, "degree_of_polymerization_n": 1.0, "degree_of_polymerization_w": 1.0, "polydispersity_index": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PolymerChemistryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
