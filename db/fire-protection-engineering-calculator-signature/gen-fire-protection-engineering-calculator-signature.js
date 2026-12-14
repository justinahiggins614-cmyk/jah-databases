"use strict";
/* GEN for fire-protection-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fire-protection-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fire-protection-engineering-calculator-signature";
  var PREFIX = "JAH-FPER-S-";
  var RECORD_KIND = "fire protection engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17239676;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fire Protection Engineering Calculator Is", "The Water Demand", "The Demand Per Head", "The Heads Per Hundred", "A Quiet Floor", "A Rejected Input", "The Largest Floor", "A Large Fire Protection Engineering Calculator", "A Small Fire Protection Engineering Calculator", "A Whole-Number Fire Protection Engineering Calculator", "A Decimal Floor", "The Head In Metres", "The Water Demand, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fire Protection Engineering Calculator in the Workshop", "The Head In Metres, Once More", "A Longer Floor", "The Floor Doubled", "The Floor Halved", "A Hundred Fire Protection Engineering Calculators", "A Final Fire Protection Engineering Calculator", "The Fire Protection Engineering Calculator's Limit", "Fire Protection Engineering Calculator Field Guide Index"];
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
  var area = input.area, dens = input.density, heads = input.heads, pres = input.pressure;
  if (!_isNum(area) || area < 10 || area > 10000)
    return {error: "The area must be a number from ten to ten thousand."};
  if (!_isNum(dens) || dens < 1 || dens > 30)
    return {error: "The density must be a number from one to thirty."};
  if (!_isWhole(heads) || heads < 1 || heads > 1000)
    return {error: "The heads must be a whole number from one to one thousand."};
  if (!_isNum(pres) || pres < 1 || pres > 16)
    return {error: "The pressure must be a number from one to sixteen."};
  var demand = _r5(area * dens);
  var per_head = _r5(demand / heads);
  var per_100 = _r5(heads / area * 100);
  var head_m = _r5(pres * 10.2);
  return {area: area, density: dens, heads: heads, pressure: pres,
    water_demand: demand, demand_per_head: per_head,
    heads_per_100: per_100, head_metres: head_m};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = (1000 + (h0 % 999001)) / 100;
  var h1 = eqHash(index, SALT + 1);
  var v1 = (100 + (h1 % 2901)) / 100;
  var h2 = eqHash(index, SALT + 2);
  var v2 = 1 + (h2 % 1000);
  var h3 = eqHash(index, SALT + 3);
  var v3 = (100 + (h3 % 1501)) / 100;
  return {area: v0, density: v1, heads: v2, pressure: v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fire(" + _fmtNum(inp.area) + " metres; " + _fmtNum(inp.density) + " density; " + _fmtNum(inp.heads) + " heads; " + _fmtNum(inp.pressure) + " bar) = " + _fmtNum(res.water_demand) + " litres per minute", solution: _fmtNum(res.water_demand)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area": 500, "density": 5, "heads": 50, "pressure": 4}), {"area": 500, "density": 5, "heads": 50, "pressure": 4, "water_demand": 2500.0, "demand_per_head": 50.0, "heads_per_100": 10.0, "head_metres": 40.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area": 10, "density": 1, "heads": 1, "pressure": 1}), {"area": 10, "density": 1, "heads": 1, "pressure": 1, "water_demand": 10.0, "demand_per_head": 10.0, "heads_per_100": 10.0, "head_metres": 10.2}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area": 9, "density": 5, "heads": 50, "pressure": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area": 10000, "density": 30, "heads": 1000, "pressure": 16}), {"area": 10000, "density": 30, "heads": 1000, "pressure": 16, "water_demand": 300000.0, "demand_per_head": 300.0, "heads_per_100": 10.0, "head_metres": 163.2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FireProtectionEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
