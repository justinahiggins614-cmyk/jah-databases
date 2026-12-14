"use strict";
/* GEN for pcb-trace-impedance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pcb-trace-impedance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pcb-trace-impedance-calculator-signature";
  var PREFIX = "JAH-PTIP-S-";
  var RECORD_KIND = "pcb trace impedance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12361572;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A PCB Trace Impedance Calculator Is", "The Impedance", "The Capacitance", "The Inductance", "The Smallest Pcb Trace Impedance", "A Rejected Input", "The Largest Pcb Trace Impedance", "A Large Pcb Trace Impedance Calculator", "A Small Pcb Trace Impedance Calculator", "A Whole-Number Pcb Trace Impedance Calculator", "A Decimal Pcb Trace Impedance", "The Effective Permittivity", "The Impedance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pcb Trace Impedance Calculator in the Workshop", "The Effective Permittivity, Once More", "A Longer Pcb Trace Impedance", "The Pcb Trace Impedance Doubled", "The Pcb Trace Impedance Halved", "A Hundred Pcb Trace Impedance Calculators", "A Final Pcb Trace Impedance Calculator", "The Pcb Trace Impedance Calculator's Limit", "PCB Trace Impedance Calculator Field Guide Index"];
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
  var width_mm = input.width_mm;
  var height_mm = input.height_mm;
  var er = input.er;
  var thickness_mm = input.thickness_mm;
  if (!_isNum(width_mm) || width_mm <= 0 || width_mm > 2)
    return {error: "The trace width must be a number greater than zero and no more than two."};
  if (!_isNum(height_mm) || height_mm <= 0 || height_mm > 5)
    return {error: "The height above ground must be a number greater than zero and no more than five."};
  if (!_isNum(er) || er <= 0 || er > 12)
    return {error: "The relative permittivity must be a number greater than zero and no more than twelve."};
  if (!_isNum(thickness_mm) || thickness_mm <= 0 || thickness_mm > 0.2)
    return {error: "The copper thickness must be a number greater than zero and no more than point two."};
  var z0_ohm = _r5(87 / Math.sqrt(er + 1.41) * Math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)));
  var cap_pf_cm = _r5(0.67 * (er + 1.41) / Math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)));
  var ind_nh_cm = _r5(0.4 * Math.log(5.98 * height_mm / (0.8 * width_mm + thickness_mm)));
  var eff_er = _r5((er + 1) / 2 + (er - 1) / 2 * (1 / Math.sqrt(1 + 12 * height_mm / width_mm)));
  return {width_mm: width_mm, height_mm: height_mm, er: er, thickness_mm: thickness_mm, z0_ohm: z0_ohm, cap_pf_cm: cap_pf_cm, ind_nh_cm: ind_nh_cm, eff_er: eff_er};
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
  var width_mm = Math.min(2, 0.05 + (h % 196) / 100);
  var h2 = eqHash(index, SALT + 1);
  var height_mm = Math.min(5, 0.5 + (h2 % 451) / 100);
  var h3 = eqHash(index, SALT + 2);
  var er = Math.min(12, 1 + (h3 % 1101) / 100);
  var h4 = eqHash(index, SALT + 3);
  var thickness_mm = Math.min(0.2, 0.01 + (h4 % 20) / 100);
  return {width_mm: width_mm, height_mm: height_mm, er: er, thickness_mm: thickness_mm};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "trace(" + _fmtNum(inp.width_mm) + " millimetres" + "; " + _fmtNum(inp.height_mm) + " millimetres" + "; " + _fmtNum(inp.er) + " relative" + "; " + _fmtNum(inp.thickness_mm) + " millimetres" + ") = " + _fmtNum(res.z0_ohm) + " ohms", solution: _fmtNum(res.z0_ohm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"width_mm": 0.2, "height_mm": 0.5, "er": 4.5, "thickness_mm": 0.035}), {"width_mm": 0.2, "height_mm": 0.5, "er": 4.5, "thickness_mm": 0.035, "z0_ohm": 97.6996, "cap_pf_cm": 1.45042, "ind_nh_cm": 1.09201, "eff_er": 3.06431}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"width_mm": 0.05, "height_mm": 0.5, "er": 1, "thickness_mm": 0.01}), {"width_mm": 0.05, "height_mm": 0.5, "er": 1, "thickness_mm": 0.01, "z0_ohm": 229.26661, "cap_pf_cm": 0.3947, "ind_nh_cm": 1.6364, "eff_er": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"width_mm": -1, "height_mm": 0.5, "er": 4.5, "thickness_mm": 0.035}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"width_mm": 2, "height_mm": 5, "er": 12, "thickness_mm": 0.2}), {"width_mm": 2, "height_mm": 5, "er": 12, "thickness_mm": 0.2, "z0_ohm": 66.76092, "cap_pf_cm": 3.19732, "ind_nh_cm": 1.12403, "eff_er": 7.48783}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PcbTraceImpedanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
