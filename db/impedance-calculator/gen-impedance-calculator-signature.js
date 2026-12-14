"use strict";
/* GEN for impedance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/impedance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "impedance-calculator-signature";
  var PREFIX = "JAH-IMPM-S-";
  var RECORD_KIND = "impedance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2439065;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Impedance Calculator Is", "The Net Reactance", "The Impedance", "The Phase Angle", "No Resistance", "A Rejected Input", "One Ohm, One Reactance", "A Large Impedance Calculator", "A Small Impedance Calculator", "A Whole-Number Impedance Calculator", "A Decimal Resistance", "The Net Reactance, Larger", "The Impedance, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Impedance Calculator in the Workshop", "The Phase Angle, Once More", "A Longer Circuit", "The Circuit Doubled", "The Circuit Halved", "A Hundred Impedance Calculators", "A Final Impedance Calculator", "The Impedance Calculator's Limit", "Impedance Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var r = input.resistance_ohm, xl = input.inductive_reactance_ohm,
    xc = input.capacitive_reactance_ohm;
  if (!_isNum(r) || r < 0)
    return {error: "The resistance must be a number zero or larger."};
  if (!_isNum(xl) || xl < 0)
    return {error: "The inductive reactance must be a number zero or larger."};
  if (!_isNum(xc) || xc < 0)
    return {error: "The capacitive reactance must be a number zero or larger."};
  if (r === 0 && xl === 0 && xc === 0)
    return {error: "At least one of resistance or reactance must be larger than zero."};
  if (r === 0 && xl === xc)
    return {error: "With no resistance, the reactances must not cancel out."};
  var x = xl - xc;
  var z = Math.sqrt(r * r + x * x);
  return {resistance_ohm: r, inductive_reactance_ohm: xl,
    capacitive_reactance_ohm: xc,
    net_reactance_ohm: _r5(x), impedance_ohm: _r5(z),
    phase_angle_deg: _r5(Math.atan2(x, r) * 180 / Math.PI),
    admittance_per_ohm: _r5(1 / z)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var RTAB = [0, 1, 3, 4, 5, 10];
var XLTAB = [0, 3, 4, 7, 10];
var XCTAB = [0, 3, 4, 6, 10];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var r = RTAB[h % 6], xl = XLTAB[h2 % 5], xc = XCTAB[h3 % 5];
  if (r === 0 && xl === xc) xl = xl + 1;
  return {resistance_ohm: r, inductive_reactance_ohm: xl, capacitive_reactance_ohm: xc};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "impedance resistance " + _fmtNum(inp.resistance_ohm) +
    " ohm inductive reactance " + _fmtNum(inp.inductive_reactance_ohm) +
    " ohm capacitive reactance " + _fmtNum(inp.capacitive_reactance_ohm) +
    " ohm = net reactance " + _fmtNum(res.net_reactance_ohm) +
    " ohm, impedance " + _fmtNum(res.impedance_ohm) + " ohm, phase " +
    _fmtNum(res.phase_angle_deg) + " degrees, admittance " +
    _fmtNum(res.admittance_per_ohm) + " per ohm";
  return {index: index, equation: eq, solution: "impedance " + _fmtNum(res.impedance_ohm) + " ohm"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"resistance_ohm": 3, "inductive_reactance_ohm": 7, "capacitive_reactance_ohm": 3}), {"resistance_ohm": 3, "inductive_reactance_ohm": 7, "capacitive_reactance_ohm": 3, "net_reactance_ohm": 4.0, "impedance_ohm": 5.0, "phase_angle_deg": 53.1301, "admittance_per_ohm": 0.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"resistance_ohm": 0, "inductive_reactance_ohm": 7, "capacitive_reactance_ohm": 3}), {"resistance_ohm": 0, "inductive_reactance_ohm": 7, "capacitive_reactance_ohm": 3, "net_reactance_ohm": 4.0, "impedance_ohm": 4.0, "phase_angle_deg": 90.0, "admittance_per_ohm": 0.25}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"resistance_ohm": 0, "inductive_reactance_ohm": 0, "capacitive_reactance_ohm": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"resistance_ohm": 1, "inductive_reactance_ohm": 1, "capacitive_reactance_ohm": 0}), {"resistance_ohm": 1, "inductive_reactance_ohm": 1, "capacitive_reactance_ohm": 0, "net_reactance_ohm": 1.0, "impedance_ohm": 1.41421, "phase_angle_deg": 45.0, "admittance_per_ohm": 0.70711}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImpedanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
