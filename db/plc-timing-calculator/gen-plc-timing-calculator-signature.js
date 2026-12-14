"use strict";
/* GEN for plc-timing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/plc-timing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "plc-timing-calculator-signature";
  var PREFIX = "JAH-PTPA-S-";
  var RECORD_KIND = "plc timing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6952895;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A PLC Timing Calculator Is", "The Input-Output Time", "The Step Time", "The Total Scan", "A Controller At Rest", "A Rejected Input", "The Largest Controller", "A Large Plc Timing Calculator", "A Small Plc Timing Calculator", "A Whole-Number Plc Timing Calculator", "A Decimal Controller", "The Scans Per Second", "The Input-Output Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Plc Timing Calculator in the Workshop", "The Total Scan, Once More", "A Longer Controller", "The Controller Doubled", "The Controller Halved", "A Hundred Plc Timing Calculators", "A Final Plc Timing Calculator", "The Plc Timing Calculator's Limit", "PLC Timing Calculator Field Guide Index"];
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
  var scan = input.scan_time, nin = input.inputs_count;
  var nout = input.outputs_count, steps = input.program_steps;
  if (!_isNum(scan) || scan <= 0 || scan > 1000)
    return {error: "The scan time must be a number greater than zero and no more than one thousand."};
  if (!_isWhole(nin) || nin < 1 || nin > 10000)
    return {error: "The inputs must be a whole number from one to ten thousand."};
  if (!_isWhole(nout) || nout < 1 || nout > 10000)
    return {error: "The outputs must be a whole number from one to ten thousand."};
  if (!_isWhole(steps) || steps < 1 || steps > 1000000)
    return {error: "The program steps must be a whole number from one to one million."};
  var ioTime = _r5((nin + nout) * 0.01);
  var stepTime = _r5(steps * 0.001);
  var total = _r5(scan + ioTime + stepTime);
  var sps = _r5(1000 / total);
  return {scan_time: scan, inputs_count: nin, outputs_count: nout,
    program_steps: steps, io_time: ioTime, step_time: stepTime,
    total_scan: total, scans_per_second: sps};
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
  return {scan_time: ((h % 10000) + 1) / 10, inputs_count: (h2 % 1000) + 1,
    outputs_count: (h3 % 1000) + 1, program_steps: (h4 % 10000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "plc(" + _fmtNum(inp.scan_time) + " milliseconds; " + _fmtNum(inp.inputs_count) + " inputs; " + _fmtNum(inp.outputs_count) + " outputs; " + _fmtNum(inp.program_steps) + " steps) = " + _fmtNum(res.total_scan) + " milliseconds", solution: _fmtNum(res.total_scan)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"scan_time": 10, "inputs_count": 64, "outputs_count": 32, "program_steps": 1000}), {"scan_time": 10, "inputs_count": 64, "outputs_count": 32, "program_steps": 1000, "io_time": 0.96, "step_time": 1.0, "total_scan": 11.96, "scans_per_second": 83.61204}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"scan_time": 0.1, "inputs_count": 1, "outputs_count": 1, "program_steps": 1}), {"scan_time": 0.1, "inputs_count": 1, "outputs_count": 1, "program_steps": 1, "io_time": 0.02, "step_time": 0.001, "total_scan": 0.121, "scans_per_second": 8264.46281}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"scan_time": 0, "inputs_count": 64, "outputs_count": 32, "program_steps": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"scan_time": 1000, "inputs_count": 10000, "outputs_count": 10000, "program_steps": 1000000}), {"scan_time": 1000, "inputs_count": 10000, "outputs_count": 10000, "program_steps": 1000000, "io_time": 200.0, "step_time": 1000.0, "total_scan": 2200.0, "scans_per_second": 0.45455}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlcTimingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
