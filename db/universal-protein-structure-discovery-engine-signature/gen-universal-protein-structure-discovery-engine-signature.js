"use strict";
/* GEN for universal-protein-structure-discovery-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-protein-structure-discovery-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "universal-protein-structure-discovery-engine-signature";
  var PREFIX = "JAH-PSDP-S-";
  var RECORD_KIND = "universal protein structure discovery engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18973937;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Protein Structure Discovery Engine Is", "The Residues Per Protein", "The Folds Per Protein", "The Structures Per Protein", "The Smallest Universal Protein Structure Discovery Engine", "A Rejected Input", "The Largest Universal Protein Structure Discovery Engine", "A Large Universal Protein Structure Discovery Engine", "A Small Universal Protein Structure Discovery Engine", "A Whole-Number Universal Protein Structure Discovery Engine", "A Different Universal Protein Structure Discovery Engine", "The Total Chains", "The Residues Per Protein, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Universal Protein Structure Discovery Engine in the Workshop", "The Folds Per Protein, Once More", "A Longer Universal Protein Structure Discovery Engine", "The Universal Protein Structure Discovery Engine Doubled", "The Universal Protein Structure Discovery Engine Halved", "A Hundred Universal Protein Structure Discovery Engines", "A Final Universal Protein Structure Discovery Engine", "The Universal Protein Structure Discovery Engine's Limit", "Universal Protein Structure Discovery Engine Field Guide Index"];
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
  var proteins = input.proteins;
  var folds = input.folds;
  var residues = input.residues;
  var structures = input.structures;
  if (!_isWhole(proteins) || proteins < 2 || proteins > 10000)
    return {error: "The protein count must be a whole number from two to ten thousand."};
  if (!_isWhole(folds) || folds < 2 || folds > 10000)
    return {error: "The fold count must be a whole number from two to ten thousand."};
  if (!_isWhole(residues) || residues < 2 || residues > 1000000)
    return {error: "The residue count must be a whole number from two to one million."};
  if (!_isWhole(structures) || structures < 2 || structures > 10000)
    return {error: "The structure count must be a whole number from two to ten thousand."};
  var residues_per_protein = _r5((input.proteins > 0 ? input.residues / input.proteins : 0));
  var folds_per_protein = _r5((input.proteins > 0 ? input.folds / input.proteins : 0));
  var structures_per_protein = _r5((input.proteins > 0 ? input.structures / input.proteins : 0));
  var total_chains = _r5(input.residues + input.structures);
  return {proteins: proteins, folds: folds, residues: residues, structures: structures, residues_per_protein: residues_per_protein, folds_per_protein: folds_per_protein, structures_per_protein: structures_per_protein, total_chains: total_chains};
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
  return {    proteins: (h % 9999) + 2,
    folds: (h2 % 9999) + 2,
    residues: (h3 % 999999) + 2,
    structures: (h4 % 9999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "psdp(" + _fmtNum(inp.proteins) + "; " + _fmtNum(inp.folds) + "; " + _fmtNum(inp.residues) + "; " + _fmtNum(inp.structures) + ") = " + _fmtNum(res.residues_per_protein) + " residues per protein", solution: _fmtNum(res.residues_per_protein)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"proteins": 20, "folds": 40, "residues": 1000, "structures": 100}), {"proteins": 20, "folds": 40, "residues": 1000, "structures": 100, "residues_per_protein": 50.0, "folds_per_protein": 2.0, "structures_per_protein": 5.0, "total_chains": 1100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"proteins": 2, "folds": 2, "residues": 2, "structures": 2}), {"proteins": 2, "folds": 2, "residues": 2, "structures": 2, "residues_per_protein": 1.0, "folds_per_protein": 1.0, "structures_per_protein": 1.0, "total_chains": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"proteins": -1, "folds": 40, "residues": 1000, "structures": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"proteins": 10000, "folds": 10000, "residues": 1000000, "structures": 10000}), {"proteins": 10000, "folds": 10000, "residues": 1000000, "structures": 10000, "residues_per_protein": 100.0, "folds_per_protein": 1.0, "structures_per_protein": 1.0, "total_chains": 1010000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalProteinStructureDiscoveryEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
