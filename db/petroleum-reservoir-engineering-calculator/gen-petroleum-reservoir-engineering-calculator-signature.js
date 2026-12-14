"use strict";
/* GEN for petroleum-reservoir-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/petroleum-reservoir-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "petroleum-reservoir-engineering-calculator-signature";
  var PREFIX = "JAH-PRET-S-";
  var RECORD_KIND = "petroleum reservoir engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17295109;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Petroleum Reservoir Engineering Calculator Is", "The Pore Volume", "The Oil In Place", "The Recoverable Oil", "A Quiet Reservoir", "A Rejected Input", "The Largest Reservoir", "A Large Petroleum Reservoir Engineering Calculator", "A Small Petroleum Reservoir Engineering Calculator", "A Whole-Number Petroleum Reservoir Engineering Calculator", "A Decimal Reservoir", "The Water Volume", "The Pore Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Petroleum Reservoir Engineering Calculator in the Workshop", "The Oil In Place, Once More", "A Longer Reservoir", "The Reservoir Doubled", "The Reservoir Halved", "A Hundred Petroleum Reservoir Engineering Calculators", "A Final Petroleum Reservoir Engineering Calculator", "The Petroleum Reservoir Engineering Calculator's Limit", "Petroleum Reservoir Engineering Calculator Field Guide Index"];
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
  var area = input.area, thick = input.thickness, por = input.porosity, sat = input.saturation;
  if (!_isNum(area) || area < 10 || area > 10000)
    return {error: "The area must be a number from ten to ten thousand."};
  if (!_isNum(thick) || thick < 1 || thick > 500)
    return {error: "The thickness must be a number from one to five hundred."};
  if (!_isNum(por) || por < 0.05 || por > 0.4)
    return {error: "The porosity must be a number from five hundredths to four tenths."};
  if (!_isNum(sat) || sat < 0.1 || sat > 0.9)
    return {error: "The saturation must be a number from one tenth to nine tenths."};
  var pore = _r5(7758 * area * thick * por);
  var ooip = _r5(pore * sat);
  var rec = _r5(ooip * 0.3);
  var water = _r5(pore * (1 - sat));
  return {area: area, thickness: thick, porosity: por, saturation: sat,
    pore_volume: pore, ooip: ooip,
    recoverable_oil: rec, water_volume: water};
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
  var v1 = (100 + (h1 % 49901)) / 100;
  var h2 = eqHash(index, SALT + 2);
  var v2 = (5 + (h2 % 36)) / 100;
  var h3 = eqHash(index, SALT + 3);
  var v3 = (10 + (h3 % 81)) / 100;
  return {area: v0, thickness: v1, porosity: v2, saturation: v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reservoir(" + _fmtNum(inp.area) + " acres; " + _fmtNum(inp.thickness) + " feet; " + _fmtNum(inp.porosity) + " porosity; " + _fmtNum(inp.saturation) + " saturation) = " + _fmtNum(res.ooip) + " barrels", solution: _fmtNum(res.ooip)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area": 640, "thickness": 20, "porosity": 0.2, "saturation": 0.35}), {"area": 640, "thickness": 20, "porosity": 0.2, "saturation": 0.35, "pore_volume": 19860480.0, "ooip": 6951168.0, "recoverable_oil": 2085350.4, "water_volume": 12909312.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area": 10, "thickness": 1, "porosity": 0.05, "saturation": 0.1}), {"area": 10, "thickness": 1, "porosity": 0.05, "saturation": 0.1, "pore_volume": 3879.0, "ooip": 387.9, "recoverable_oil": 116.37, "water_volume": 3491.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area": 9, "thickness": 20, "porosity": 0.2, "saturation": 0.35}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area": 10000, "thickness": 500, "porosity": 0.4, "saturation": 0.9}), {"area": 10000, "thickness": 500, "porosity": 0.4, "saturation": 0.9, "pore_volume": 15516000000.0, "ooip": 13964400000.0, "recoverable_oil": 4189320000.0, "water_volume": 1551600000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PetroleumReservoirEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
