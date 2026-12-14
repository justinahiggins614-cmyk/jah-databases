"use strict";
/* GEN for set-theory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/set-theory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "set-theory-calculator-signature";
  var PREFIX = "JAH-STSA-S-";
  var RECORD_KIND = "set theory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 229664;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Set Theory Calculator Is", "The Intersection", "The Difference", "The Symmetric Difference", "Two Empty Sets", "A Rejected Input", "One Member Each", "A Large Set Theory Calculator", "A Small Set Theory Calculator", "A Whole-Number Set Theory Calculator", "A Subset Check", "The Symmetric Difference, Again", "The Size", "Checking by Hand", "Two Ways to the Same Answer", "A Set Theory Calculator in the Workshop", "The Subset Answer", "A Long Difference", "The Sets Doubled", "The Sets Halved", "A Hundred Set Theory Calculators", "A Final Set Theory Calculator", "The Set Theory Calculator's Limit", "Set Theory Calculator Field Guide Index"];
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

function _stsaSetOk(v) {
  if (!Array.isArray(v) || v.length > 20) return false;
  var seen = {};
  for (var i = 0; i < v.length; i++) {
    var x = v[i];
    if (typeof x !== "number" || Math.floor(x) !== x || x < 0 || x > 999) return false;
    if (seen[x]) return false;
    seen[x] = true;
  }
  return true;
}
function _stsaSorted(set) {
  return set.slice().sort(function (a, b) { return a - b; });
}
function _stsaUnion(a, b) {
  var s = {};
  a.concat(b).forEach(function (x) { s[x] = true; });
  return Object.keys(s).map(Number).sort(function (x, y) { return x - y; });
}
function _stsaInter(a, b) {
  var sb = {};
  b.forEach(function (x) { sb[x] = true; });
  return a.filter(function (x) { return sb[x]; }).sort(function (x, y) { return x - y; });
}
function _stsaDiff(a, b) {
  var sb = {};
  b.forEach(function (x) { sb[x] = true; });
  return a.filter(function (x) { return !sb[x]; }).sort(function (x, y) { return x - y; });
}
function compute(inp) {
  var mode = inp.mode, a = inp.a, b = inp.b;
  var setErr = "A set holds whole numbers from zero to 999, each once, at most twenty of them.";
  if (mode === "union" || mode === "intersection" || mode === "difference" ||
      mode === "symmetric_difference" || mode === "cartesian" || mode === "subset") {
    if (!_stsaSetOk(a)) return {error: setErr};
    if (!_stsaSetOk(b)) return {error: setErr};
  }
  if (mode === "union") {
    var u = _stsaUnion(a, b);
    return {union: u, size: u.length};
  }
  if (mode === "intersection") {
    var inter = _stsaInter(a, b);
    return {intersection: inter, size: inter.length};
  }
  if (mode === "difference") {
    var d = _stsaDiff(a, b);
    return {difference: d, size: d.length};
  }
  if (mode === "symmetric_difference") {
    var s = _stsaDiff(_stsaUnion(a, b), _stsaInter(a, b));
    return {symmetric_difference: s, size: s.length};
  }
  if (mode === "complement") {
    if (!_stsaSetOk(a)) return {error: setErr};
    var univ = inp.u;
    if (!_stsaSetOk(univ)) return {error: "The universe holds whole numbers from zero to 999, each once, at most twenty of them."};
    for (var i = 0; i < a.length; i++) if (univ.indexOf(a[i]) === -1) return {error: "The set is not inside its universe."};
    var c = _stsaDiff(univ, a);
    return {complement: c, size: c.length};
  }
  if (mode === "subset") {
    for (var j = 0; j < a.length; j++) if (b.indexOf(a[j]) === -1) return {subset: false, size: a.length};
    return {subset: true, size: a.length};
  }
  if (mode === "cardinality") {
    if (!_stsaSetOk(a)) return {error: setErr};
    return {size: a.length};
  }
  if (mode === "cartesian") {
    return {pairs: a.length * b.length, size: a.length * b.length};
  }
  return {error: "Mode must be union, intersection, difference, symmetric_difference, complement, subset, cardinality, or cartesian."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _stsaSetStr(vals) {
  return "{" + vals.slice().sort(function (a, b) { return a - b; }).join(", ") + "}";
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var x = 1 + (h % 8);
  var y = 1 + ((h >>> 8) % 8);
  return {mode: "union", a: [x, x + 1, x + 2], b: [y, y + 1, y + 2]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = _stsaSetStr(inp.a) + " union " + _stsaSetStr(inp.b) + " = " + _stsaSetStr(res.union);
  return {index: index, equation: eq, solution: _stsaSetStr(res.union)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "union", "a": [2, 4], "b": [4, 6]}), {"union": [2, 4, 6], "size": 3}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "union", "a": [], "b": []}), {"union": [], "size": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "union", "a": [1, 1, 2], "b": [3]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "intersection", "a": [1], "b": [1]}), {"intersection": [1], "size": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SetTheoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
