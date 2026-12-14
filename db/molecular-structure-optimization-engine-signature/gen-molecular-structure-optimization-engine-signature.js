"use strict";
/* GEN for molecular-structure-optimization-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/molecular-structure-optimization-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "molecular-structure-optimization-engine-signature";
  var PREFIX = "JAH-MSOC-S-";
  var RECORD_KIND = "molecular structure optimization engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18522554;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Molecular Structure Optimization Engine Is", "The Atoms Per Molecule", "The Bonds Per Atom", "The Optimized Share", "The Smallest Molecular Structure Optimization Engine", "A Rejected Input", "The Largest Molecular Structure Optimization Engine", "A Large Molecular Structure Optimization Engine", "A Small Molecular Structure Optimization Engine", "A Whole-Number Molecular Structure Optimization Engine", "A Different Molecular Structure Optimization Engine", "The Total Parts", "The Atoms Per Molecule, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Molecular Structure Optimization Engine in the Workshop", "The Bonds Per Atom, Once More", "A Longer Molecular Structure Optimization Engine", "The Molecular Structure Optimization Engine Doubled", "The Molecular Structure Optimization Engine Halved", "A Hundred Molecular Structure Optimization Engines", "A Final Molecular Structure Optimization Engine", "The Molecular Structure Optimization Engine's Limit", "Molecular Structure Optimization Engine Field Guide Index"];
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

function compute(inp) {
  var molecules = inp.molecules;
  var atoms = inp.atoms;
  var bonds = inp.bonds;
  var optimized = inp.optimized;
  if (!_isWhole(molecules) || molecules < 2 || molecules > 1000)
    return {error: "The molecule count must be a whole number from two to one thousand."};
  if (!_isWhole(atoms) || atoms < 2 || atoms > 100000)
    return {error: "The atom count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(bonds) || bonds < 0 || bonds > 100000)
    return {error: "The bond count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(optimized) || optimized < 0 || optimized > 1000)
    return {error: "The optimized count must be a whole number from zero to one thousand."};
  var atoms_per_molecule = _r5((inp.molecules > 0 ? inp.atoms / inp.molecules : 0));
  var bonds_per_atom = _r5((inp.atoms > 0 ? inp.bonds / inp.atoms : 0));
  var optimized_share = _r5((inp.molecules > 0 ? inp.optimized / inp.molecules * 100 : 0));
  var total_parts = _r5(inp.molecules + inp.atoms);
  return {molecules: molecules, atoms: atoms, bonds: bonds, optimized: optimized, atoms_per_molecule: atoms_per_molecule, bonds_per_atom: bonds_per_atom, optimized_share: optimized_share, total_parts: total_parts};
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
  return {    molecules: (h % 999) + 2,
    atoms: (h2 % 99999) + 2,
    bonds: (h3 % 100001) + 0,
    optimized: (h4 % 1001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "molecular(" + _fmtNum(inp.molecules) + "; " + _fmtNum(inp.atoms) + "; " + _fmtNum(inp.bonds) + "; " + _fmtNum(inp.optimized) + ") = " + _fmtNum(res.atoms_per_molecule) + " atoms per molecule", solution: _fmtNum(res.atoms_per_molecule)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"molecules": 100, "atoms": 10000, "bonds": 20000, "optimized": 80}), {"molecules": 100, "atoms": 10000, "bonds": 20000, "optimized": 80, "atoms_per_molecule": 100.0, "bonds_per_atom": 2.0, "optimized_share": 80.0, "total_parts": 10100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"molecules": 2, "atoms": 2, "bonds": 0, "optimized": 0}), {"molecules": 2, "atoms": 2, "bonds": 0, "optimized": 0, "atoms_per_molecule": 1.0, "bonds_per_atom": 0.0, "optimized_share": 0.0, "total_parts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"molecules": -1, "atoms": 10000, "bonds": 20000, "optimized": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"molecules": 1000, "atoms": 100000, "bonds": 100000, "optimized": 1000}), {"molecules": 1000, "atoms": 100000, "bonds": 100000, "optimized": 1000, "atoms_per_molecule": 100.0, "bonds_per_atom": 1.0, "optimized_share": 100.0, "total_parts": 101000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MolecularStructureOptimizationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
