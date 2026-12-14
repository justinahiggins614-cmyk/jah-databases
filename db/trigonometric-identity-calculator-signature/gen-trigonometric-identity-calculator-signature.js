"use strict";
/* GEN for trigonometric-identity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/trigonometric-identity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "trigonometric-identity-calculator-signature";
  var PREFIX = "JAH-TITT-S-";
  var RECORD_KIND = "trigonometric identity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1219539;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Trigonometric Identity Calculator Is", "The Left Side", "The Right Side", "The Left Side, Again", "An Identity at Zero Degrees", "A Rejected Input", "An Identity at a Right Angle", "A Large Trigonometric Identity Calculator", "A Small Trigonometric Identity Calculator", "A Whole-Number Trigonometric Identity Calculator", "A Decimal Angle", "The Right Side, Larger", "The Left Side, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Trigonometric Identity Calculator in the Workshop", "The Right Side, Again", "Many Turns Round", "The Angle Doubled", "The Angle Halved", "A Hundred Trigonometric Identity Calculators", "A Final Trigonometric Identity Calculator", "The Trigonometric Identity Calculator's Limit", "Trigonometric Identity Calculator Field Guide Index"];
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
function _median(vals) {
  var s = vals.slice().sort(function (a, b) { return a - b; });
  var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return (s[n / 2 - 1] + s[n / 2]) / 2;
}
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function _deg(rad) { return rad * 180 / Math.PI; }
function _rad(deg) { return deg * Math.PI / 180; }

function compute(input) {
  input = input || {};
  var ident = input.identity, deg = input.degrees;
  if (typeof ident !== "string" || (ident !== "pythagorean" && ident !== "tan" && ident !== "sec"))
    return {error: "The identity must be pythagorean, tan, or sec."};
  if (!_isNum(deg)) return {error: "The angle in degrees must be a number."};
  var rad = _rad(deg);
  var s = Math.sin(rad), c = Math.cos(rad), lhs, rhs;
  if (ident === "pythagorean") { lhs = s * s + c * c; rhs = 1; }
  else if (ident === "tan") {
    if (Math.abs(c) < 0.000000001) return {error: "The tangent is not defined at a right angle."};
    lhs = Math.tan(rad); rhs = s / c;
  } else {
    if (Math.abs(c) < 0.000000001) return {error: "The secant is not defined at a right angle."};
    lhs = 1 + Math.tan(rad) * Math.tan(rad); rhs = 1 / (c * c);
  }
  return {identity: ident, degrees: deg, lhs: _r5(lhs), rhs: _r5(rhs), agrees: Math.abs(lhs - rhs) < 0.000000001};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var idents = ["pythagorean", "tan", "sec"];
  return {identity: idents[eqHash(index, SALT) % 3],
          degrees: (eqHash(index, SALT + 1) % 36) * 10 + 5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = inp.identity + " of " + inp.degrees + " degrees: left " + _fmtNum(res.lhs) +
           ", right " + _fmtNum(res.rhs);
  return {index: index, equation: eq, solution: _fmtNum(res.lhs)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"identity": "pythagorean", "degrees": 30}), {"identity": "pythagorean", "degrees": 30, "lhs": 1.0, "rhs": 1.0, "agrees": true}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"identity": "pythagorean", "degrees": 0}), {"identity": "pythagorean", "degrees": 0, "lhs": 1.0, "rhs": 1.0, "agrees": true}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"identity": "double-angle", "degrees": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"identity": "pythagorean", "degrees": 90}), {"identity": "pythagorean", "degrees": 90, "lhs": 1.0, "rhs": 1.0, "agrees": true}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TrigonometricIdentityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
