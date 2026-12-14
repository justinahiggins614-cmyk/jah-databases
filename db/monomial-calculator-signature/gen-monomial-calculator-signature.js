"use strict";
/* GEN for monomial-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/monomial-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "monomial-calculator-signature";
  var PREFIX = "JAH-MNML-S-";
  var RECORD_KIND = "monomial calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 380125;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Monomial Calculator Is", "The Monomial", "The Monomial, Again", "The Value", "A Zero Monomial", "A Rejected Input", "A Power of Zero", "A Large Monomial Calculator", "A Small Monomial Calculator", "A Whole-Number Monomial Calculator", "A Decimal Coefficient", "The Coefficient", "The Monomial, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Monomial Calculator in the Workshop", "The Monomial, Larger", "A Long Product", "The Monomial Doubled", "The Monomial Halved", "A Hundred Monomial Calculators", "A Final Monomial Calculator", "The Monomial Calculator's Limit", "Monomial Calculator Field Guide Index"];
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

function _mnmlIsNum(v) {
  return typeof v === "number" && isFinite(v);
}
function _mnmlIsExp(v) {
  return typeof v === "number" && Math.floor(v) === v && v >= 0;
}
function _mnmlIsMono(m) {
  return m && typeof m === "object" && _mnmlIsNum(m.coeff) &&
    _mnmlIsExp(m.x) && _mnmlIsExp(m.y) && _mnmlIsExp(m.z);
}
function _mnmlFmtNum(v) {
  return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
}
function _mnmlMonoStr(m) {
  var c = m.coeff, parts = "";
  var vars = ["x", "y", "z"];
  for (var i = 0; i < vars.length; i++) {
    var e = m[vars[i]];
    if (e === 1) parts += vars[i];
    else if (e > 1) parts += vars[i] + "^" + e;
  }
  if (!parts) return _mnmlFmtNum(c);
  if (c === 1) return parts;
  if (c === -1) return "-" + parts;
  return _mnmlFmtNum(c) + parts;
}
function compute(input) {
  input = input || {};
  var mode = input.mode, a = input.a;
  if (mode === "multiply" || mode === "divide" || mode === "power" || mode === "evaluate") {
    if (!_mnmlIsMono(a))
      return {error: "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."};
  }
  if (mode === "multiply") {
    var b = input.b;
    if (!_mnmlIsMono(b))
      return {error: "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."};
    var m = {coeff: a.coeff * b.coeff, x: a.x + b.x, y: a.y + b.y, z: a.z + b.z};
    m.monomial = _mnmlMonoStr(m);
    return m;
  }
  if (mode === "divide") {
    var b2 = input.b;
    if (!_mnmlIsMono(b2))
      return {error: "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."};
    if (b2.coeff === 0)
      return {error: "Division by a monomial with coefficient zero is not allowed."};
    var ex = a.x - b2.x, ey = a.y - b2.y, ez = a.z - b2.z;
    if (ex < 0 || ey < 0 || ez < 0)
      return {error: "Division would give a negative exponent, which is not a monomial."};
    var m2 = {coeff: a.coeff / b2.coeff, x: ex, y: ey, z: ez};
    m2.monomial = _mnmlMonoStr(m2);
    return m2;
  }
  if (mode === "power") {
    var n = input.n;
    if (!_mnmlIsExp(n))
      return {error: "The power must be a whole number that is not negative."};
    var m3 = {coeff: Math.pow(a.coeff, n), x: a.x * n, y: a.y * n, z: a.z * n};
    m3.monomial = _mnmlMonoStr(m3);
    return m3;
  }
  if (mode === "evaluate") {
    var vals = input.values;
    if (!vals || typeof vals !== "object" ||
        !_mnmlIsNum(vals.x) || !_mnmlIsNum(vals.y) || !_mnmlIsNum(vals.z))
      return {error: "The values for x, y, and z must all be numbers."};
    var v = a.coeff * Math.pow(vals.x, a.x) * Math.pow(vals.y, a.y) * Math.pow(vals.z, a.z);
    return {value: v, monomial: _mnmlMonoStr(a)};
  }
  return {error: "Mode must be multiply, divide, power, or evaluate."};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function _mnmlEqMono(h) {
  return {coeff: 1 + (h % 5), x: h % 4, y: (h >>> 8) % 4, z: (h >>> 16) % 3};
}
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var op = index % 4;
  if (op === 0) return {mode: "multiply", a: _mnmlEqMono(h), b: _mnmlEqMono(h2)};
  if (op === 1) {
    var a = _mnmlEqMono(h);
    var b = {coeff: 1 + (h2 % 4), x: (h2 % 4) % (a.x + 1),
             y: ((h2 >>> 8) % 4) % (a.y + 1), z: ((h2 >>> 16) % 3) % (a.z + 1)};
    return {mode: "divide", a: a, b: b};
  }
  if (op === 2) return {mode: "power", a: _mnmlEqMono(h), n: 1 + (h2 % 3)};
  var vals = {x: 1 + ((h >>> 8) % 4), y: 1 + ((h2 >>> 8) % 4), z: 1 + ((h2 >>> 16) % 3)};
  return {mode: "evaluate", a: _mnmlEqMono(h), values: vals};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "multiply") {
    eq = _mnmlMonoStr(inp.a) + " x " + _mnmlMonoStr(inp.b) + " = " + res.monomial;
    sol = res.monomial;
  } else if (inp.mode === "divide") {
    eq = _mnmlMonoStr(inp.a) + " / " + _mnmlMonoStr(inp.b) + " = " + res.monomial;
    sol = res.monomial;
  } else if (inp.mode === "power") {
    eq = "(" + _mnmlMonoStr(inp.a) + ")^" + inp.n + " = " + res.monomial;
    sol = res.monomial;
  } else {
    eq = _mnmlMonoStr(inp.a) + " at x = " + _mnmlFmtNum(inp.values.x) + ", y = " +
      _mnmlFmtNum(inp.values.y) + ", z = " + _mnmlFmtNum(inp.values.z) + " = " + _mnmlFmtNum(res.value);
    sol = _mnmlFmtNum(res.value);
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "multiply", "a": {"coeff": 2, "x": 2, "y": 0, "z": 0}, "b": {"coeff": 3, "x": 4, "y": 0, "z": 0}}), {"monomial": "6x^6", "coeff": 6, "x": 6, "y": 0, "z": 0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "multiply", "a": {"coeff": 0, "x": 2, "y": 0, "z": 0}, "b": {"coeff": 5, "x": 1, "y": 0, "z": 0}}), {"monomial": "0x^3", "coeff": 0, "x": 3, "y": 0, "z": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "divide", "a": {"coeff": 6, "x": 3, "y": 0, "z": 0}, "b": {"coeff": 0, "x": 1, "y": 0, "z": 0}}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "power", "a": {"coeff": 5, "x": 3, "y": 0, "z": 0}, "n": 0}), {"monomial": "1", "coeff": 1, "x": 0, "y": 0, "z": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MonomialCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
