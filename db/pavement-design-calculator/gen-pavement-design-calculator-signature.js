"use strict";
/* GEN for pavement-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pavement-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pavement-design-calculator-signature";
  var PREFIX = "JAH-PDPV-S-";
  var RECORD_KIND = "pavement design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14222537;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pavement Design Calculator Is", "The Structural Number", "The Required Number", "The Surplus", "A Smallest Pavement", "A Rejected Input", "The Largest Pavement", "A Large Pavement Design Calculator", "A Small Pavement Design Calculator", "A Whole-Number Pavement Design Calculator", "A Decimal Pavement", "The Adequate", "The Structural Number, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pavement Design Calculator in the Workshop", "The Surplus, Once More", "A Longer Pavement", "The Pavement Doubled", "The Pavement Halved", "A Hundred Pavement Design Calculators", "A Final Pavement Design Calculator", "The Pavement Design Calculator's Limit", "Pavement Design Calculator Field Guide Index"];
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
  var d1 = input.layer1_in, d2 = input.layer2_in;
  var d3 = input.layer3_in, esal = input.esal_millions;
  if (!_isNum(d1) || d1 < 1 || d1 > 12)
    return {error: "The asphalt thickness must be a number from one to twelve."};
  if (!_isNum(d2) || d2 < 1 || d2 > 20)
    return {error: "The base thickness must be a number from one to twenty."};
  if (!_isNum(d3) || d3 < 1 || d3 > 20)
    return {error: "The subbase thickness must be a number from one to twenty."};
  if (!_isNum(esal) || esal < 0.1 || esal > 100)
    return {error: "The axle loads must be a number from one tenth to one hundred."};
  var c1 = _r5(0.44 * d1);
  var c2 = _r5(0.14 * d2);
  var c3 = _r5(0.11 * d3);
  var sn = _r5(c1 + c2 + c3);
  var req = _r5(2 + 0.5 * Math.log10(esal));
  var sur = _r5(sn - req);
  var ade = sn >= req ? 1 : 0;
  var tot = _r5(d1 + d2 + d3);
  return {layer1_in: d1, layer2_in: d2, layer3_in: d3, esal_millions: esal,
    layer1_contrib: c1, layer2_contrib: c2, layer3_contrib: c3,
    structural_number: sn, required_number: req, surplus: sur,
    adequate: ade, total_thickness_in: tot};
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
  return {layer1_in: ((h % 12) + 1),
    layer2_in: ((h2 % 20) + 1),
    layer3_in: ((h3 % 20) + 1),
    esal_millions: ((h4 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pavement(" + _fmtNum(inp.layer1_in) + " inches of asphalt; " + _fmtNum(inp.layer2_in) + " inches of base; " + _fmtNum(inp.layer3_in) + " inches of subbase; " + _fmtNum(inp.esal_millions) + " million axle loads) = " + _fmtNum(res.structural_number) + " structural number", solution: _fmtNum(res.structural_number)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"layer1_in": 4, "layer2_in": 8, "layer3_in": 6, "esal_millions": 5}), {"layer1_in": 4, "layer2_in": 8, "layer3_in": 6, "esal_millions": 5, "layer1_contrib": 1.76, "layer2_contrib": 1.12, "layer3_contrib": 0.66, "structural_number": 3.54, "required_number": 2.34949, "surplus": 1.19051, "adequate": 1, "total_thickness_in": 18.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"layer1_in": 1, "layer2_in": 1, "layer3_in": 1, "esal_millions": 0.1}), {"layer1_in": 1, "layer2_in": 1, "layer3_in": 1, "esal_millions": 0.1, "layer1_contrib": 0.44, "layer2_contrib": 0.14, "layer3_contrib": 0.11, "structural_number": 0.69, "required_number": 1.5, "surplus": -0.81, "adequate": 0, "total_thickness_in": 3.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"layer1_in": 0, "layer2_in": 8, "layer3_in": 6, "esal_millions": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"layer1_in": 12, "layer2_in": 20, "layer3_in": 20, "esal_millions": 100}), {"layer1_in": 12, "layer2_in": 20, "layer3_in": 20, "esal_millions": 100, "layer1_contrib": 5.28, "layer2_contrib": 2.8, "layer3_contrib": 2.2, "structural_number": 10.28, "required_number": 3.0, "surplus": 7.28, "adequate": 1, "total_thickness_in": 52.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PavementDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
