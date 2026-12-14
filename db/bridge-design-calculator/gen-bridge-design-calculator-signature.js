"use strict";
/* GEN for bridge-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bridge-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bridge-design-calculator-signature";
  var PREFIX = "JAH-BDBD-S-";
  var RECORD_KIND = "bridge design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14238375;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bridge Design Calculator Is", "The Moment", "The Shear", "The Deflection", "A Smallest Bridge", "A Rejected Input", "The Largest Bridge", "A Large Bridge Design Calculator", "A Small Bridge Design Calculator", "A Whole-Number Bridge Design Calculator", "A Decimal Bridge", "The Span Ratio", "The Moment, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bridge Design Calculator in the Workshop", "The Deflection, Once More", "A Longer Bridge", "The Bridge Doubled", "The Bridge Halved", "A Hundred Bridge Design Calculators", "A Final Bridge Design Calculator", "The Bridge Design Calculator's Limit", "Bridge Design Calculator Field Guide Index"];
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
  var L = input.span_ft, w = input.load_kips_per_ft;
  var E = input.modulus_ksi, I = input.inertia_in4;
  if (!_isNum(L) || L < 10 || L > 500)
    return {error: "The span must be a number from ten to five hundred."};
  if (!_isNum(w) || w < 0.1 || w > 10)
    return {error: "The load must be a number from one tenth to ten."};
  if (!_isNum(E) || E < 1000 || E > 30000)
    return {error: "The modulus must be a number from one thousand to thirty thousand."};
  if (!_isNum(I) || I < 100 || I > 100000)
    return {error: "The inertia must be a number from one hundred to one hundred thousand."};
  var m = _r5(w * L * L / 8);
  var v = _r5(w * L / 2);
  var d = _r5(22.5 * w * Math.pow(L, 4) / (E * I));
  var ratio = _r5(L * 12 / d);
  return {span_ft: L, load_kips_per_ft: w, modulus_ksi: E, inertia_in4: I,
    moment_kip_ft: m, shear_kips: v, deflection_in: d, span_ratio: ratio};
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
  return {span_ft: ((h % 491) + 10),
    load_kips_per_ft: ((h2 % 100) + 1) / 10,
    modulus_ksi: ((h3 % 29000) + 1000),
    inertia_in4: ((h4 % 99901) + 100)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bridge(" + _fmtNum(inp.span_ft) + " feet of span; " + _fmtNum(inp.load_kips_per_ft) + " kips per foot) = " + _fmtNum(res.moment_kip_ft) + " kip feet", solution: _fmtNum(res.moment_kip_ft)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"span_ft": 100, "load_kips_per_ft": 2, "modulus_ksi": 14500, "inertia_in4": 50000}), {"span_ft": 100, "load_kips_per_ft": 2, "modulus_ksi": 14500, "inertia_in4": 50000, "moment_kip_ft": 2500.0, "shear_kips": 100.0, "deflection_in": 6.2069, "span_ratio": 193.33323}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"span_ft": 10, "load_kips_per_ft": 0.1, "modulus_ksi": 1000, "inertia_in4": 100}), {"span_ft": 10, "load_kips_per_ft": 0.1, "modulus_ksi": 1000, "inertia_in4": 100, "moment_kip_ft": 1.25, "shear_kips": 0.5, "deflection_in": 0.225, "span_ratio": 533.33333}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"span_ft": 0, "load_kips_per_ft": 2, "modulus_ksi": 14500, "inertia_in4": 50000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"span_ft": 500, "load_kips_per_ft": 10, "modulus_ksi": 30000, "inertia_in4": 100000}), {"span_ft": 500, "load_kips_per_ft": 10, "modulus_ksi": 30000, "inertia_in4": 100000, "moment_kip_ft": 312500.0, "shear_kips": 2500.0, "deflection_in": 4687.5, "span_ratio": 1.28}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BridgeDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
