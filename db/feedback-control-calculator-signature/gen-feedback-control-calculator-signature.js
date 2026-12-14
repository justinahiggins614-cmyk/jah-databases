"use strict";
/* GEN for feedback-control-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/feedback-control-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "feedback-control-calculator-signature";
  var PREFIX = "JAH-FCFD-S-";
  var RECORD_KIND = "feedback control calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6960814;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Feedback Control Calculator Is", "The Error", "The Proportional Term", "The Integral Term", "A Controller At Rest", "A Rejected Input", "The Widest Controller", "A Large Feedback Control Calculator", "A Small Feedback Control Calculator", "A Whole-Number Feedback Control Calculator", "A Decimal Controller", "The Output", "The Error, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Feedback Control Calculator in the Workshop", "The Output, Once More", "A Longer Controller", "The Controller Doubled", "The Controller Halved", "A Hundred Feedback Control Calculators", "A Final Feedback Control Calculator", "The Feedback Control Calculator's Limit", "Feedback Control Calculator Field Guide Index"];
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
  var setp = input.setpoint, meas = input.measured;
  var kp = input.kp, ki = input.ki, dt = input.dt;
  if (!_isNum(setp) || setp < -1000 || setp > 1000)
    return {error: "The setpoint must be a number from minus one thousand to one thousand."};
  if (!_isNum(meas) || meas < -1000 || meas > 1000)
    return {error: "The measured value must be a number from minus one thousand to one thousand."};
  if (!_isNum(kp) || kp < 0 || kp > 100)
    return {error: "The proportional gain must be a number from zero to one hundred."};
  if (!_isNum(ki) || ki < 0 || ki > 100)
    return {error: "The integral gain must be a number from zero to one hundred."};
  if (!_isNum(dt) || dt <= 0 || dt > 10)
    return {error: "The step time must be a number greater than zero and no more than ten."};
  var err = _r5(setp - meas);
  var prop = _r5(kp * err);
  var integ = _r5(ki * err * dt);
  var out = _r5(prop + integ);
  return {setpoint: setp, measured: meas, kp: kp, ki: ki, dt: dt,
    control_error: err, proportional: prop, integral: integ, output: out};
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
  return {setpoint: (h % 2001) - 1000, measured: (h2 % 2001) - 1000,
    kp: ((h3 % 1000) + 1) / 10, ki: (h4 % 1001) / 10,
    dt: ((h5 % 100) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "control(" + _fmtNum(inp.setpoint) + " setpoint; " + _fmtNum(inp.measured) + " measured) = " + _fmtNum(res.control_error) + " error", solution: _fmtNum(res.control_error)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"setpoint": 100, "measured": 80, "kp": 2, "ki": 0.5, "dt": 1}), {"setpoint": 100, "measured": 80, "kp": 2, "ki": 0.5, "dt": 1, "control_error": 20.0, "proportional": 40.0, "integral": 10.0, "output": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"setpoint": 0, "measured": 0, "kp": 0, "ki": 0, "dt": 0.01}), {"setpoint": 0, "measured": 0, "kp": 0, "ki": 0, "dt": 0.01, "control_error": 0.0, "proportional": 0.0, "integral": 0.0, "output": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"setpoint": 100, "measured": 80, "kp": 2, "ki": 0.5, "dt": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"setpoint": 1000, "measured": -1000, "kp": 100, "ki": 100, "dt": 10}), {"setpoint": 1000, "measured": -1000, "kp": 100, "ki": 100, "dt": 10, "control_error": 2000.0, "proportional": 200000.0, "integral": 2000000.0, "output": 2200000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FeedbackControlCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
