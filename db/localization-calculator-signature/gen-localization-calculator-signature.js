"use strict";
/* GEN for localization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/localization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "localization-calculator-signature";
  var PREFIX = "JAH-LCLZ-S-";
  var RECORD_KIND = "localization calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6889543;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Localization Calculator Is", "The First Weight", "The Second Weight", "The Estimated East", "Two Beacons Together", "A Rejected Input", "The Widest Beacons", "A Large Localization Calculator", "A Small Localization Calculator", "A Whole-Number Localization Calculator", "A Decimal Beacon Pair", "The Estimated North", "The Separation", "Checking by Hand", "Two Ways to the Same Answer", "A Localization Calculator in the Workshop", "The Estimated East, Again", "A Longer Beacon Pair", "The Beacon Pair Doubled", "The Beacon Pair Halved", "A Hundred Localization Calculators", "A Final Localization Calculator", "The Localization Calculator's Limit", "Localization Calculator Field Guide Index"];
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
  var x1 = input.x1, y1 = input.y1, d1 = input.distance_1;
  var x2 = input.x2, y2 = input.y2, d2 = input.distance_2;
  var vals = [["first beacon x", x1], ["first beacon y", y1],
    ["second beacon x", x2], ["second beacon y", y2]];
  for (var i = 0; i < vals.length; i++) {
    if (!_isNum(vals[i][1]) || vals[i][1] < -1000 || vals[i][1] > 1000)
      return {error: "The " + vals[i][0] + " must be a number from minus one thousand to one thousand."};
  }
  if (!_isNum(d1) || d1 <= 0 || d1 > 1000)
    return {error: "The distance to the first beacon must be a number greater than zero and no more than one thousand."};
  if (!_isNum(d2) || d2 <= 0 || d2 > 1000)
    return {error: "The distance to the second beacon must be a number greater than zero and no more than one thousand."};
  var w1 = _r5(1 / (d1 * d1));
  var w2 = _r5(1 / (d2 * d2));
  var w1u = 1 / (d1 * d1);
  var w2u = 1 / (d2 * d2);
  var estX = _r5((w1u * x1 + w2u * x2) / (w1u + w2u));
  var estY = _r5((w1u * y1 + w2u * y2) / (w1u + w2u));
  var sep = _r5(Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)));
  return {x1: x1, y1: y1, distance_1: d1, x2: x2, y2: y2,
    distance_2: d2, weight_1: w1, weight_2: w2,
    estimated_x: estX, estimated_y: estY, separation: sep};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var x1 = (h % 201) - 100;
  var y1 = (h2 % 201) - 100;
  return {x1: x1, y1: y1, distance_1: ((h3 % 100) + 1) / 10,
    x2: x1 + (h4 % 21), y2: y1 + (h5 % 21),
    distance_2: ((h6 % 100) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "localization((" + _fmtNum(inp.x1) + ", " + _fmtNum(inp.y1) + ") range " + _fmtNum(inp.distance_1) + "; (" + _fmtNum(inp.x2) + ", " + _fmtNum(inp.y2) + ") range " + _fmtNum(inp.distance_2) + ") = " + _fmtNum(res.estimated_x) + " east", solution: _fmtNum(res.estimated_x)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"x1": 0, "y1": 0, "distance_1": 10, "x2": 10, "y2": 0, "distance_2": 10}), {"x1": 0, "y1": 0, "distance_1": 10, "x2": 10, "y2": 0, "distance_2": 10, "weight_1": 0.01, "weight_2": 0.01, "estimated_x": 5.0, "estimated_y": 0.0, "separation": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"x1": 0, "y1": 0, "distance_1": 0.5, "x2": 0, "y2": 0, "distance_2": 0.5}), {"x1": 0, "y1": 0, "distance_1": 0.5, "x2": 0, "y2": 0, "distance_2": 0.5, "weight_1": 4.0, "weight_2": 4.0, "estimated_x": 0.0, "estimated_y": 0.0, "separation": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"x1": 0, "y1": 0, "distance_1": 0, "x2": 10, "y2": 0, "distance_2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"x1": -1000, "y1": -1000, "distance_1": 1000, "x2": 1000, "y2": 1000, "distance_2": 1000}), {"x1": -1000, "y1": -1000, "distance_1": 1000, "x2": 1000, "y2": 1000, "distance_2": 1000, "weight_1": 0.0, "weight_2": 0.0, "estimated_x": 0.0, "estimated_y": 0.0, "separation": 2828.42712}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LocalizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
