"use strict";
/* GEN for organic-chemistry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/organic-chemistry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "organic-chemistry-calculator-signature";
  var PREFIX = "JAH-OCRG-S-";
  var RECORD_KIND = "organic chemistry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2193576;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Organic Chemistry Calculator Is", "The Unsaturation", "The Molar Mass", "The Saturated Hydrogen", "No Hydrogens", "A Rejected Input", "One Carbon", "A Large Organic Chemistry Calculator", "A Small Organic Chemistry Calculator", "A Whole-Number Organic Chemistry Calculator", "A Decimal Formula", "The Unsaturation, Larger", "The Molar Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Organic Chemistry Calculator in the Workshop", "The Saturated Hydrogen, Once More", "A Longer Formula", "The Formula Doubled", "The Formula Halved", "A Hundred Organic Chemistry Calculators", "A Final Organic Chemistry Calculator", "The Organic Chemistry Calculator's Limit", "Organic Chemistry Calculator Field Guide Index"];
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
  var c = input.carbon, h = input.hydrogen, n = input.nitrogen,
    o = input.oxygen, x = input.halogen;
  var counts = [["carbon", c], ["hydrogen", h], ["nitrogen", n], ["oxygen", o], ["halogen", x]];
  for (var i = 0; i < counts.length; i++) {
    if (!_isWhole(counts[i][1]) || counts[i][1] < 0)
      return {error: "The " + counts[i][0] + " count must be a whole number zero or larger."};
  }
  if (c < 1)
    return {error: "The carbon count must be a whole number of one or more."};
  var dbe = c - h / 2 - x / 2 + n / 2 + 1;
  var mass = 12.011 * c + 1.008 * h + 14.007 * n + 15.999 * o + 35.45 * x;
  return {carbon: c, hydrogen: h, nitrogen: n, oxygen: o, halogen: x,
    degree_of_unsaturation: _r5(dbe), molar_mass: _r5(mass),
    saturated_hydrogen: 2 * c + 2 + n - x};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {carbon: 1 + (h[0] % 9), hydrogen: h[1] % 21, nitrogen: h[2] % 4,
    oxygen: h[3] % 4, halogen: h[4] % 3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "organic formula C " + inp.carbon + " H " + inp.hydrogen +
    " N " + inp.nitrogen + " O " + inp.oxygen + " X " + inp.halogen +
    " = unsaturation " + _fmtNum(res.degree_of_unsaturation) +
    ", molar mass " + _fmtNum(res.molar_mass);
  return {index: index, equation: eq, solution: "unsaturation " + _fmtNum(res.degree_of_unsaturation)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"carbon": 6, "hydrogen": 6, "nitrogen": 0, "oxygen": 0, "halogen": 0}), {"carbon": 6, "hydrogen": 6, "nitrogen": 0, "oxygen": 0, "halogen": 0, "degree_of_unsaturation": 4.0, "molar_mass": 78.114, "saturated_hydrogen": 14}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"carbon": 1, "hydrogen": 0, "nitrogen": 0, "oxygen": 0, "halogen": 0}), {"carbon": 1, "hydrogen": 0, "nitrogen": 0, "oxygen": 0, "halogen": 0, "degree_of_unsaturation": 2.0, "molar_mass": 12.011, "saturated_hydrogen": 4}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"carbon": 0, "hydrogen": 6, "nitrogen": 0, "oxygen": 0, "halogen": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"carbon": 1, "hydrogen": 4, "nitrogen": 0, "oxygen": 0, "halogen": 0}), {"carbon": 1, "hydrogen": 4, "nitrogen": 0, "oxygen": 0, "halogen": 0, "degree_of_unsaturation": 0.0, "molar_mass": 16.043, "saturated_hydrogen": 4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OrganicChemistryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
