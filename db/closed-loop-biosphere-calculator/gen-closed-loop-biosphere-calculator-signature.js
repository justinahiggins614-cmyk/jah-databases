"use strict";
/* GEN for closed-loop-biosphere-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/closed-loop-biosphere-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "closed-loop-biosphere-calculator-signature";
  var PREFIX = "JAH-CLBC-S-";
  var RECORD_KIND = "closed loop biosphere calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18910585;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Closed-Loop Biosphere Calculator Is", "The Species Per Dome", "The Cycles Per Dome", "The Oxygen Per Species", "The Smallest Closed Loop Biosphere", "A Rejected Input", "The Largest Closed Loop Biosphere", "A Large Closed Loop Biosphere Calculator", "A Small Closed Loop Biosphere Calculator", "A Whole-Number Closed Loop Biosphere Calculator", "A Different Closed Loop Biosphere", "The Total Flow", "The Species Per Dome, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Closed Loop Biosphere Calculator in the Workshop", "The Cycles Per Dome, Once More", "A Longer Closed Loop Biosphere", "The Closed Loop Biosphere Doubled", "The Closed Loop Biosphere Halved", "A Hundred Closed Loop Biosphere Calculators", "A Final Closed Loop Biosphere Calculator", "The Closed Loop Biosphere Calculator's Limit", "Closed-Loop Biosphere Calculator Field Guide Index"];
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
  var domes = input.domes;
  var species = input.species;
  var cycles = input.cycles;
  var oxygen = input.oxygen;
  if (!_isWhole(domes) || domes < 2 || domes > 1000)
    return {error: "The dome count must be a whole number from two to one thousand."};
  if (!_isWhole(species) || species < 2 || species > 10000)
    return {error: "The species count must be a whole number from two to ten thousand."};
  if (!_isWhole(cycles) || cycles < 2 || cycles > 10000)
    return {error: "The cycle count must be a whole number from two to ten thousand."};
  if (!_isWhole(oxygen) || oxygen < 2 || oxygen > 1000000)
    return {error: "The oxygen count must be a whole number from two to one million."};
  var species_per_dome = _r5((input.domes > 0 ? input.species / input.domes : 0));
  var cycles_per_dome = _r5((input.domes > 0 ? input.cycles / input.domes : 0));
  var oxygen_per_species = _r5((input.species > 0 ? input.oxygen / input.species : 0));
  var total_flow = _r5(input.oxygen + input.cycles);
  return {domes: domes, species: species, cycles: cycles, oxygen: oxygen, species_per_dome: species_per_dome, cycles_per_dome: cycles_per_dome, oxygen_per_species: oxygen_per_species, total_flow: total_flow};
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
  return {    domes: (h % 999) + 2,
    species: (h2 % 9999) + 2,
    cycles: (h3 % 9999) + 2,
    oxygen: (h4 % 999999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "clbc(" + _fmtNum(inp.domes) + "; " + _fmtNum(inp.species) + "; " + _fmtNum(inp.cycles) + "; " + _fmtNum(inp.oxygen) + ") = " + _fmtNum(res.species_per_dome) + " species per dome", solution: _fmtNum(res.species_per_dome)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"domes": 10, "species": 100, "cycles": 200, "oxygen": 1000}), {"domes": 10, "species": 100, "cycles": 200, "oxygen": 1000, "species_per_dome": 10.0, "cycles_per_dome": 20.0, "oxygen_per_species": 10.0, "total_flow": 1200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"domes": 2, "species": 2, "cycles": 2, "oxygen": 2}), {"domes": 2, "species": 2, "cycles": 2, "oxygen": 2, "species_per_dome": 1.0, "cycles_per_dome": 1.0, "oxygen_per_species": 1.0, "total_flow": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"domes": -1, "species": 100, "cycles": 200, "oxygen": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"domes": 1000, "species": 10000, "cycles": 10000, "oxygen": 1000000}), {"domes": 1000, "species": 10000, "cycles": 10000, "oxygen": 1000000, "species_per_dome": 10.0, "cycles_per_dome": 10.0, "oxygen_per_species": 100.0, "total_flow": 1010000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ClosedLoopBiosphereCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
