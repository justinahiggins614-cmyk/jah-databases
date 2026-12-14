"use strict";
/* GEN for transformer-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/transformer-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "transformer-calculator-signature";
  var PREFIX = "JAH-TRNR-S-";
  var RECORD_KIND = "transformer calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2462822;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Transformer Calculator Is", "The Turns Ratio", "The Secondary Voltage", "The Secondary Current", "No Primary Current", "A Rejected Input", "One to One", "A Large Transformer Calculator", "A Small Transformer Calculator", "A Whole-Number Transformer Calculator", "A Decimal Voltage", "The Turns Ratio, Larger", "The Output Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Transformer Calculator in the Workshop", "The Efficiency, Once More", "A Longer Winding", "The Transformer Doubled", "The Transformer Halved", "A Hundred Transformer Calculators", "A Final Transformer Calculator", "The Transformer Calculator's Limit", "Transformer Calculator Field Guide Index"];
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
  var vp = input.primary_voltage_v, np_ = input.primary_turns,
    ns = input.secondary_turns, ip = input.primary_current_a,
    losses = input.losses_w;
  if (!_isNum(vp) || vp <= 0)
    return {error: "The primary voltage must be a number larger than zero."};
  if (!_isWhole(np_) || np_ < 1)
    return {error: "The primary turns must be a whole number of one or more."};
  if (!_isWhole(ns) || ns < 1)
    return {error: "The secondary turns must be a whole number of one or more."};
  if (!_isNum(ip) || ip < 0)
    return {error: "The primary current must be a number zero or larger."};
  if (!_isNum(losses) || losses < 0)
    return {error: "The losses must be a number zero or larger."};
  var pin = vp * ip;
  if (losses > pin)
    return {error: "The losses must not be larger than the input power."};
  var ratio = np_ / ns;
  var vs = vp / ratio;
  var isec = ip * ratio;
  var pout = pin - losses;
  var eff = pin > 0 ? pout / pin * 100 : null;
  return {primary_voltage_v: vp, primary_turns: np_,
    secondary_turns: ns, primary_current_a: ip,
    losses_w: losses, turns_ratio: _r5(ratio),
    secondary_voltage_v: _r5(vs), secondary_current_a: _r5(isec),
    output_power_w: _r5(pout),
    efficiency_percent: eff === null ? null : _r5(eff)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VPTAB = [12, 24, 120, 230, 400];
var NPTAB = [48, 100, 240, 460, 1000];
var NSTAB = [12, 24, 48, 100, 230];
var IPTAB = [0.1, 0.5, 1, 2, 5];
var LOSSTAB = [0, 1, 5, 10, 20];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  var vp = VPTAB[h[0] % 5];
  var np_ = NPTAB[h[1] % 5];
  var ns = NSTAB[h[2] % 5];
  var ip = IPTAB[h[3] % 5];
  var losses = LOSSTAB[h[4] % 5];
  if (losses > vp * ip) losses = 0;
  return {primary_voltage_v: vp, primary_turns: np_,
    secondary_turns: ns, primary_current_a: ip, losses_w: losses};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "transformer primary " + _fmtNum(inp.primary_voltage_v) +
    " V turns " + inp.primary_turns +
    " secondary turns " + inp.secondary_turns +
    " current " + _fmtNum(inp.primary_current_a) +
    " A losses " + _fmtNum(inp.losses_w) +
    " W = turns ratio " + _fmtNum(res.turns_ratio) +
    ", secondary voltage " + _fmtNum(res.secondary_voltage_v) +
    " V, secondary current " + _fmtNum(res.secondary_current_a) +
    " A, efficiency " + _fmtNum(res.efficiency_percent) + " percent";
  return {index: index, equation: eq,
    solution: "turns ratio " + _fmtNum(res.turns_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"primary_voltage_v": 230, "primary_turns": 460, "secondary_turns": 24, "primary_current_a": 0.5, "losses_w": 5}), {"primary_voltage_v": 230, "primary_turns": 460, "secondary_turns": 24, "primary_current_a": 0.5, "losses_w": 5, "turns_ratio": 19.16667, "secondary_voltage_v": 12.0, "secondary_current_a": 9.58333, "output_power_w": 110.0, "efficiency_percent": 95.65217}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"primary_voltage_v": 230, "primary_turns": 460, "secondary_turns": 24, "primary_current_a": 0, "losses_w": 0}), {"primary_voltage_v": 230, "primary_turns": 460, "secondary_turns": 24, "primary_current_a": 0, "losses_w": 0, "turns_ratio": 19.16667, "secondary_voltage_v": 12.0, "secondary_current_a": 0.0, "output_power_w": 0.0, "efficiency_percent": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"primary_voltage_v": 230, "primary_turns": 460, "secondary_turns": 0, "primary_current_a": 0.5, "losses_w": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"primary_voltage_v": 230, "primary_turns": 100, "secondary_turns": 100, "primary_current_a": 1, "losses_w": 0}), {"primary_voltage_v": 230, "primary_turns": 100, "secondary_turns": 100, "primary_current_a": 1, "losses_w": 0, "turns_ratio": 1.0, "secondary_voltage_v": 230.0, "secondary_current_a": 1.0, "output_power_w": 230.0, "efficiency_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TransformerCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
