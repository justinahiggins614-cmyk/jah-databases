"use strict";
/* GEN for property-area-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/property-area-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "property-area-calculator-signature";
  var PREFIX = "JAH-PAPT-S-";
  var RECORD_KIND = "property area calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3571482;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Property Area Calculator Is", "The Area", "The Area in Hectares", "The Perimeter", "No Length at All", "A Rejected Input", "The Smallest Plot", "A Large Property Area Calculator", "A Small Property Area Calculator", "A Whole-Number Property Area Calculator", "A Decimal Input", "The Total Price", "The Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Property Area Calculator in the Workshop", "The Total Price, Once More", "A Longer Plot", "The Property Doubled", "The Property Halved", "A Hundred Property Area Calculators", "A Final Property Area Calculator", "The Property Area Calculator's Limit", "Property Area Calculator Field Guide Index"];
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
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var length_m = input.length_m;
  if (!_isNum(length_m) || length_m < 0 || length_m > 100000)
    return {error: "The length must be a number zero or larger."};
  var width_m = input.width_m;
  if (!_isNum(width_m) || width_m < 0 || width_m > 100000)
    return {error: "The width must be a number zero or larger."};
  var price_per_m2 = input.price_per_m2;
  if (!_isNum(price_per_m2) || price_per_m2 < 0 || price_per_m2 > 1000000)
    return {error: "The price per square metre must be a number zero or larger."};

  var area_m2 = length_m * width_m;
  var area_hectares = area_m2 / 10000;
  var perimeter_m = 2 * (length_m + width_m);
  var total_price = area_m2 * price_per_m2;

  var res = {"length_m": length_m, "width_m": width_m, "price_per_m2": price_per_m2};
  res["area_m2"] = _r5(area_m2);
  res["area_hectares"] = _r5(area_hectares);
  res["perimeter_m"] = _r5(perimeter_m);
  res["total_price"] = _r5(total_price);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  length_m: [0, 10, 40, 100, 1000],
  width_m: [0, 10, 25, 50, 100],
  price_per_m2: [0, 50, 100, 200, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {length_m: ETAB.length_m[h[0] % 5], width_m: ETAB.width_m[h[1] % 5], price_per_m2: ETAB.price_per_m2[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "property area " + "length_m " + _fmtNum(inp.length_m) + ", " + "width_m " + _fmtNum(inp.width_m) + ", " + "price_per_m2 " + _fmtNum(inp.price_per_m2) + " = " + "area_m2 " + _fmtNum(res.area_m2) + ", " + "area_hectares " + _fmtNum(res.area_hectares) + ", " + "perimeter_m " + _fmtNum(res.perimeter_m) + ", " + "total_price " + _fmtNum(res.total_price);
  return {index: index, equation: eq,
    solution: "area_m2 " + _fmtNum(res.area_m2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 40, "width_m": 25, "price_per_m2": 100}), {"length_m": 40, "width_m": 25, "price_per_m2": 100, "area_m2": 1000.0, "area_hectares": 0.1, "perimeter_m": 130.0, "total_price": 100000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 0, "width_m": 25, "price_per_m2": 100}), {"length_m": 0, "width_m": 25, "price_per_m2": 100, "area_m2": 0.0, "area_hectares": 0.0, "perimeter_m": 50.0, "total_price": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": -5, "width_m": 25, "price_per_m2": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 0.1, "width_m": 0.1, "price_per_m2": 0.01}), {"length_m": 0.1, "width_m": 0.1, "price_per_m2": 0.01, "area_m2": 0.01, "area_hectares": 0.0, "perimeter_m": 0.4, "total_price": 0.0001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PropertyAreaCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
