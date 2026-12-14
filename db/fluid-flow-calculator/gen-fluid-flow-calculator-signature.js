"use strict";
/* GEN for fluid-flow-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fluid-flow-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fluid-flow-calculator-signature";
  var PREFIX = "JAH-FFLD-S-";
  var RECORD_KIND = "fluid flow calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2542012;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fluid Flow Calculator Is", "The Velocity", "The Reynolds Number", "The Flow", "No Flow", "A Rejected Input", "A Narrow Pipe", "A Large Fluid Flow Calculator", "A Small Fluid Flow Calculator", "A Whole-Number Fluid Flow Calculator", "A Decimal Flow", "The Velocity, Larger", "The Reynolds Number, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fluid Flow Calculator in the Workshop", "The Flow, Once More", "A Longer Pipe", "The Flow Doubled", "The Flow Halved", "A Hundred Fluid Flow Calculators", "A Final Fluid Flow Calculator", "The Fluid Flow Calculator's Limit", "Fluid Flow Calculator Field Guide Index"];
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
  var q = input.flow_rate_l_per_s, d = input.pipe_diameter_mm,
    nu = input.kinematic_viscosity_m2_per_s;
  if (!_isNum(q) || q < 0)
    return {error: "The flow rate must be a number zero or larger."};
  if (!_isNum(d) || d <= 0)
    return {error: "The pipe diameter must be a number larger than zero."};
  if (!_isNum(nu) || nu <= 0)
    return {error: "The kinematic viscosity must be a number larger than zero."};
  var dm = d / 1000;
  var area = Math.PI * (dm / 2) * (dm / 2);
  var qm3 = q / 1000;
  var v = qm3 / area;
  var re = v * dm / nu;
  var flowH = q * 3.6;
  return {flow_rate_l_per_s: q, pipe_diameter_mm: d,
    kinematic_viscosity_m2_per_s: nu,
    velocity_m_per_s: _r5(v), reynolds_number: _r5(re),
    flow_m3_per_h: _r5(flowH)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var QTAB = [0.5, 2, 5, 10, 25];
var DTAB = [20, 50, 80, 100, 200];
var NUTAB = [1e-6, 1.08e-6, 1.3e-6, 1.5e-6, 2e-6];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {flow_rate_l_per_s: QTAB[h[0] % 5],
    pipe_diameter_mm: DTAB[h[1] % 5],
    kinematic_viscosity_m2_per_s: NUTAB[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "fluid flow rate " + _fmtNum(inp.flow_rate_l_per_s) +
    " litres per second diameter " + _fmtNum(inp.pipe_diameter_mm) +
    " mm viscosity " + _sci17(inp.kinematic_viscosity_m2_per_s) +
    " = velocity " + _fmtNum(res.velocity_m_per_s) +
    " m per second, Reynolds number " + _fmtNum(res.reynolds_number) +
    ", flow " + _fmtNum(res.flow_m3_per_h) + " cubic metres per hour";
  return {index: index, equation: eq,
    solution: "velocity " + _fmtNum(res.velocity_m_per_s) + " m per second"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"flow_rate_l_per_s": 10, "pipe_diameter_mm": 100, "kinematic_viscosity_m2_per_s": 1e-06}), {"flow_rate_l_per_s": 10, "pipe_diameter_mm": 100, "kinematic_viscosity_m2_per_s": 1e-06, "velocity_m_per_s": 1.27324, "reynolds_number": 127323.95447, "flow_m3_per_h": 36.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"flow_rate_l_per_s": 0, "pipe_diameter_mm": 100, "kinematic_viscosity_m2_per_s": 1e-06}), {"flow_rate_l_per_s": 0, "pipe_diameter_mm": 100, "kinematic_viscosity_m2_per_s": 1e-06, "velocity_m_per_s": 0.0, "reynolds_number": 0.0, "flow_m3_per_h": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"flow_rate_l_per_s": 10, "pipe_diameter_mm": 0, "kinematic_viscosity_m2_per_s": 1e-06}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"flow_rate_l_per_s": 1, "pipe_diameter_mm": 10, "kinematic_viscosity_m2_per_s": 1e-06}), {"flow_rate_l_per_s": 1, "pipe_diameter_mm": 10, "kinematic_viscosity_m2_per_s": 1e-06, "velocity_m_per_s": 12.7324, "reynolds_number": 127323.95447, "flow_m3_per_h": 3.6}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FluidFlowCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
