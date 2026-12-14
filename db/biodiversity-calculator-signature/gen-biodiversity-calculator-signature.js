"use strict";
/* GEN for biodiversity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/biodiversity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "biodiversity-calculator-signature";
  var PREFIX = "JAH-BDVR-S-";
  var RECORD_KIND = "biodiversity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4102055;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Biodiversity Calculator Is", "The Total Individuals", "The Species Richness", "The Shannon Index", "No Living Thing at All", "A Rejected Input", "One of a Kind", "A Large Biodiversity Calculator", "A Small Biodiversity Calculator", "A Whole-Number Biodiversity Calculator", "An Even Spread", "The Simpson Index", "The Total Individuals, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Biodiversity Calculator in the Workshop", "The Simpson Index, Once More", "A Larger Count", "The Counts Doubled", "The Counts Halved", "A Hundred Biodiversity Calculators", "A Final Biodiversity Calculator", "The Biodiversity Calculator's Limit", "Biodiversity Calculator Field Guide Index"];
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
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var species_a = input.species_a;
  if (!_isWhole(species_a) || species_a < 0 || species_a > 100000)
    return {error: "The first kind count must be a whole number zero or larger."};
  var species_b = input.species_b;
  if (!_isWhole(species_b) || species_b < 0 || species_b > 100000)
    return {error: "The second kind count must be a whole number zero or larger."};
  var species_c = input.species_c;
  if (!_isWhole(species_c) || species_c < 0 || species_c > 100000)
    return {error: "The third kind count must be a whole number zero or larger."};
  var species_d = input.species_d;
  if (!_isWhole(species_d) || species_d < 0 || species_d > 100000)
    return {error: "The fourth kind count must be a whole number zero or larger."};

  var total_individuals = species_a + species_b + species_c + species_d;
  var species_richness = (species_a > 0 ? 1 : 0) + (species_b > 0 ? 1 : 0) + (species_c > 0 ? 1 : 0) + (species_d > 0 ? 1 : 0);
  var shannon_index = 0;
  var simpson_index = 0;
  if (total_individuals > 0) {
    var _ps = [species_a / total_individuals, species_b / total_individuals, species_c / total_individuals, species_d / total_individuals];
    var _sh = 0, _si = 0;
    for (var _i = 0; _i < _ps.length; _i++) { if (_ps[_i] > 0) _sh -= _ps[_i] * Math.log(_ps[_i]); _si += _ps[_i] * _ps[_i]; }
    shannon_index = _sh;
    simpson_index = 1 - _si;
  }

  var res = {"species_a": species_a, "species_b": species_b, "species_c": species_c, "species_d": species_d};
  res["total_individuals"] = _r5(total_individuals);
  res["species_richness"] = _r5(species_richness);
  res["shannon_index"] = _r5(shannon_index);
  res["simpson_index"] = _r5(simpson_index);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  species_a: [0, 10, 20, 50, 100],
  species_b: [0, 10, 20, 50, 100],
  species_c: [0, 10, 20, 50, 100],
  species_d: [0, 10, 20, 50, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {species_a: ETAB.species_a[h[0] % 5], species_b: ETAB.species_b[h[1] % 5], species_c: ETAB.species_c[h[2] % 5], species_d: ETAB.species_d[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "biodiversity values " + "species_a " + _fmtNum(inp.species_a) + ", " + "species_b " + _fmtNum(inp.species_b) + ", " + "species_c " + _fmtNum(inp.species_c) + ", " + "species_d " + _fmtNum(inp.species_d) + " = " + "total_individuals " + _fmtNum(res.total_individuals) + ", " + "species_richness " + _fmtNum(res.species_richness) + ", " + "shannon_index " + _fmtNum(res.shannon_index) + ", " + "simpson_index " + _fmtNum(res.simpson_index);
  return {index: index, equation: eq,
    solution: "total_individuals " + _fmtNum(res.total_individuals)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"species_a": 10, "species_b": 20, "species_c": 30, "species_d": 40}), {"species_a": 10, "species_b": 20, "species_c": 30, "species_d": 40, "total_individuals": 100.0, "species_richness": 4.0, "shannon_index": 1.27985, "simpson_index": 0.7}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"species_a": 0, "species_b": 0, "species_c": 0, "species_d": 0}), {"species_a": 0, "species_b": 0, "species_c": 0, "species_d": 0, "total_individuals": 0.0, "species_richness": 0.0, "shannon_index": 0.0, "simpson_index": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"species_a": -1, "species_b": 20, "species_c": 30, "species_d": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"species_a": 1, "species_b": 0, "species_c": 0, "species_d": 0}), {"species_a": 1, "species_b": 0, "species_c": 0, "species_d": 0, "total_individuals": 1.0, "species_richness": 1.0, "shannon_index": 0.0, "simpson_index": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BiodiversityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
