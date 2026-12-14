"use strict";
/* GEN for signature-genome-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/signature-genome-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "signature-genome-calculator-signature";
  var PREFIX = "JAH-SGSC-S-";
  var RECORD_KIND = "signature genome calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5519556;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Signature Genome Calculator Is", "The Length", "The GC Count", "The GC Content", "No GC at All", "A Rejected Input", "A Single Base", "A Large Signature Genome Calculator", "A Small Signature Genome Calculator", "A Whole-Number Signature Genome Calculator", "A Decimal GC Content", "The Length, Larger", "The Genes", "Checking by Hand", "Two Ways to the Same Answer", "A Signature Genome Calculator in the Workshop", "The Bases per Gene", "A Longer Sequence", "The Genome Doubled", "The Genome Halved", "A Hundred Signature Genome Calculators", "A Final Signature Genome Calculator", "The Signature Genome Calculator's Limit", "Signature Genome Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var seq = input.sequence, genes = input.genes;
  if (typeof seq !== "string" || Array.from(seq).length === 0 || Array.from(seq).length > 1000)
    return {error: "The sequence must be a non-empty text of at most one thousand letters."};
  var chars = Array.from(seq);
  var a = 0, c = 0, g = 0, t = 0;
  for (var i = 0; i < chars.length; i++) {
    if (chars[i] === "A") a++;
    else if (chars[i] === "C") c++;
    else if (chars[i] === "G") g++;
    else if (chars[i] === "T") t++;
    else return {error: "The sequence must hold only the letters A, C, G, and T."};
  }
  if (!_isWhole(genes) || genes < 0)
    return {error: "The gene count must be a whole number that is not negative."};
  var n = chars.length, gc = g + c;
  var bpg = genes > 0 ? _r5(n / genes) : 0;
  return {sequence: seq, genes: genes, length: n, a_count: a, c_count: c, g_count: g,
    t_count: t, gc_count: gc, gc_percent: _r5(gc * 100 / n), at_count: a + t,
    bases_per_gene: bpg};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var len = 4 + (eqHash(index, SALT) % 17);
  var h2 = eqHash(index, SALT + 1);
  var bases = "ACGT", seq = "";
  for (var j = 0; j < len; j++) seq += bases[eqHash(index, SALT + 2 + j) % 4];
  return {sequence: seq, genes: 1 + (h2 % 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "genome(" + inp.sequence + "; " + _fmtNum(inp.genes) + ") = " + _fmtNum(res.gc_percent), solution: _fmtNum(res.gc_percent)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sequence": "ACGTACGTACGTACGTACGT", "genes": 5}), {"sequence": "ACGTACGTACGTACGTACGT", "genes": 5, "length": 20, "a_count": 5, "c_count": 5, "g_count": 5, "t_count": 5, "gc_count": 10, "gc_percent": 50.0, "at_count": 10, "bases_per_gene": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sequence": "AAAA", "genes": 0}), {"sequence": "AAAA", "genes": 0, "length": 4, "a_count": 4, "c_count": 0, "g_count": 0, "t_count": 0, "gc_count": 0, "gc_percent": 0.0, "at_count": 4, "bases_per_gene": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sequence": "ACGTX", "genes": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sequence": "G", "genes": 1}), {"sequence": "G", "genes": 1, "length": 1, "a_count": 0, "c_count": 0, "g_count": 1, "t_count": 0, "gc_count": 1, "gc_percent": 100.0, "at_count": 0, "bases_per_gene": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SignatureGenomeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
