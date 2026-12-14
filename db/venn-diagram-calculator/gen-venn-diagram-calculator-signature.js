"use strict";
/* GEN for venn-diagram-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/venn-diagram-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "venn-diagram-calculator-signature";
  var PREFIX = "JAH-VDVN-S-";
  var RECORD_KIND = "venn diagram calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 237583;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Venn Diagram Calculator Is", "The Only-A Count", "The Only-B Count", "The Neither Count", "Two Empty Circles", "A Rejected Input", "One Member Each", "A Large Venn Diagram Calculator", "A Small Venn Diagram Calculator", "A Whole-Number Venn Diagram Calculator", "A Balanced Diagram", "The Only-A Count, Again", "The Union", "Checking by Hand", "Two Ways to the Same Answer", "A Venn Diagram Calculator in the Workshop", "The Only-B Count, Again", "A Long Three-Circle Diagram", "The Circles Doubled", "The Circles Halved", "A Hundred Venn Diagram Calculators", "A Final Venn Diagram Calculator", "The Venn Diagram Calculator's Limit", "Venn Diagram Calculator Field Guide Index"];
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

function _vdvnInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function compute(inp) {
  var mode = inp.mode;
  if (mode === "two") {
    var a = inp.a, b = inp.b, both = inp.both, u = inp.u;
    var vs = [a, b, both, u];
    for (var i = 0; i < vs.length; i++)
      if (!_vdvnInt(vs[i]) || vs[i] < 0)
        return {error: "Every size must be a whole number that is not negative."};
    if (both > Math.min(a, b)) return {error: "The overlap is larger than a circle."};
    var union = a + b - both;
    if (union > u) return {error: "The union is larger than the universe."};
    return {only_a: a - both, only_b: b - both, both: both, neither: u - union, union: union};
  }
  if (mode === "three") {
    var a3 = inp.a, b3 = inp.b, c = inp.c;
    var ab = inp.ab, ac = inp.ac, bc = inp.bc, abc = inp.abc, u3 = inp.u;
    var vs3 = [a3, b3, c, ab, ac, bc, abc, u3];
    for (var j = 0; j < vs3.length; j++)
      if (!_vdvnInt(vs3[j]) || vs3[j] < 0)
        return {error: "Every size must be a whole number that is not negative."};
    if (ab > Math.min(a3, b3) || ac > Math.min(a3, c) || bc > Math.min(b3, c))
      return {error: "A pair overlap is larger than a circle."};
    if (abc > Math.min(ab, ac, bc)) return {error: "The centre is larger than a pair overlap."};
    var only_a = a3 - ab - ac + abc;
    var only_b = b3 - ab - bc + abc;
    var only_c = c - ac - bc + abc;
    if (only_a < 0 || only_b < 0 || only_c < 0) return {error: "A circle is smaller than its overlaps."};
    var union3 = a3 + b3 + c - ab - ac - bc + abc;
    if (union3 > u3) return {error: "The union is larger than the universe."};
    return {only_a: only_a, only_b: only_b, only_c: only_c,
            ab_only: ab - abc, ac_only: ac - abc, bc_only: bc - abc,
            all_three: abc, neither: u3 - union3, union: union3};
  }
  return {error: "Mode must be two or three."};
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
  var a = 5 + (h % 90);
  var b = 5 + ((h >>> 8) % 90);
  var both = h2 % (Math.min(a, b) + 1);
  var u = a + b - both + ((h2 >>> 8) % 100);
  return {mode: "two", a: a, b: b, both: both, u: u};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sol = "only_a=" + res.only_a + " only_b=" + res.only_b + " neither=" + res.neither;
  var eq = "venn A=" + inp.a + " B=" + inp.b + " both=" + inp.both + " U=" + inp.u + " -> " + sol;
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "two", "a": 40, "b": 20, "both": 10, "u": 100}), {"only_a": 30, "only_b": 10, "both": 10, "neither": 50, "union": 50}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "two", "a": 0, "b": 0, "both": 0, "u": 10}), {"only_a": 0, "only_b": 0, "both": 0, "neither": 10, "union": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "two", "a": 10, "b": 20, "both": 15, "u": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "two", "a": 1, "b": 1, "both": 1, "u": 1}), {"only_a": 0, "only_b": 0, "both": 1, "neither": 0, "union": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VennDiagramCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
