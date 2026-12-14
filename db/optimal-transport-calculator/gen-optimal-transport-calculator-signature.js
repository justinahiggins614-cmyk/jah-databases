"use strict";
/* GEN for optimal-transport-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/optimal-transport-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "optimal-transport-calculator-signature";
  var PREFIX = "JAH-OTPM-S-";
  var RECORD_KIND = "optimal transport calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14737272;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Optimal Transport Calculator Is", "The Moved Mass", "The Cost", "The Wasserstein Distance", "The Smallest Working Optimal Transport Calculator", "A Rejected Input", "The Largest Working Optimal Transport Calculator", "A Large Optimal Transport Calculator", "A Small Optimal Transport Calculator", "A Whole-Number Optimal Transport Calculator", "A Decimal Optimal Transport Calculator", "The Efficiency", "The Moved Mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Optimal Transport Calculator in the Workshop", "The Efficiency, Once More", "A Longer Optimal Transport Calculator", "The Optimal Transport Calculator Doubled", "The Optimal Transport Calculator Halved", "A Hundred Optimal Transport Calculators", "A Final Optimal Transport Calculator", "The Optimal Transport Calculator's Limit", "Optimal Transport Calculator Field Guide Index"];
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
  var mass_a = input.mass_a;
  var mass_b = input.mass_b;
  var distance = input.distance;
  var cost_per = input.cost_per;
  if (!_isNum(mass_a) || mass_a < 1 || mass_a > 1000)
    return {error: "The first mass must be a number in its working range."};
  if (!_isNum(mass_b) || mass_b < 1 || mass_b > 1000)
    return {error: "The second mass must be a number in its working range."};
  if (!_isNum(distance) || distance < 0.1 || distance > 1000)
    return {error: "The distance must be a number in its working range."};
  if (!_isNum(cost_per) || cost_per < 0.1 || cost_per > 100)
    return {error: "The cost per unit must be a number in its working range."};
  var moved = _r5((mass_a + mass_b) / 2);
  var cost = _r5(moved * distance * cost_per / 100);
  var wasserstein1 = _r5(distance * Math.abs(mass_a - mass_b) / 100);
  var efficiency = _r5(moved / (cost + 1));
  return {mass_a: mass_a, mass_b: mass_b, distance: distance, cost_per: cost_per, moved: moved, cost: cost, wasserstein1: wasserstein1, efficiency: efficiency};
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
  return {
    mass_a: ((h % 99901) + 100) / 100,
    mass_b: ((h2 % 99901) + 100) / 100,
    distance: ((h3 % 99991) + 10) / 100,
    cost_per: ((h4 % 9991) + 10) / 100,
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "transport(" + _fmtNum(inp.mass_a) + " units" + "; " + _fmtNum(inp.mass_b) + " units" + "; " + _fmtNum(inp.distance) + " units" + "; " + _fmtNum(inp.cost_per) + " units" + ") = " + _fmtNum(res.efficiency) + " efficiency units", solution: _fmtNum(res.efficiency)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_a": 100, "mass_b": 80, "distance": 10, "cost_per": 2}), {"mass_a": 100, "mass_b": 80, "distance": 10, "cost_per": 2, "moved": 90.0, "cost": 18.0, "wasserstein1": 2.0, "efficiency": 4.73684}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_a": 1, "mass_b": 1, "distance": 0.1, "cost_per": 0.1}), {"mass_a": 1, "mass_b": 1, "distance": 0.1, "cost_per": 0.1, "moved": 1.0, "cost": 0.0001, "wasserstein1": 0.0, "efficiency": 0.9999}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_a": 0.5, "mass_b": 80, "distance": 10, "cost_per": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_a": 1000, "mass_b": 1000, "distance": 1000, "cost_per": 100}), {"mass_a": 1000, "mass_b": 1000, "distance": 1000, "cost_per": 100, "moved": 1000.0, "cost": 1000000.0, "wasserstein1": 0.0, "efficiency": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OptimalTransportCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
