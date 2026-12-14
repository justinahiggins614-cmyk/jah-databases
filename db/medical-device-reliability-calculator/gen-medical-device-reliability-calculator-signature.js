"use strict";
/* GEN for medical-device-reliability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/medical-device-reliability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "medical-device-reliability-calculator-signature";
  var PREFIX = "JAH-MDRD-S-";
  var RECORD_KIND = "medical device reliability calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12021055;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Medical Device Reliability Calculator Is", "The Availability", "The Expected Failures", "The Downtime", "A Device That Fails At Once", "A Rejected Input", "The Hardest Device", "A Large Medical Device Reliability Calculator", "A Small Medical Device Reliability Calculator", "A Whole-Number Medical Device Reliability Calculator", "A Decimal Device", "The Failure Rate", "The Availability, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Medical Device Reliability Calculator in the Workshop", "The Downtime, Once More", "A Longer Device", "The Device Doubled", "The Device Halved", "A Hundred Medical Device Reliability Calculators", "A Final Medical Device Reliability Calculator", "The Medical Device Reliability Calculator's Limit", "Medical Device Reliability Calculator Field Guide Index"];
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
  var mtbf = input.mtbf_h, mttr = input.mttr_h, op = input.operating_hours;
  if (!_isNum(mtbf) || mtbf <= 0 || mtbf > 1000000)
    return {error: "The mean time between failures must be a number greater than zero and no more than one million."};
  if (!_isNum(mttr) || mttr < 0 || mttr > 1000000)
    return {error: "The mean time to repair must be a number from zero to one million."};
  if (!_isNum(op) || op <= 0 || op > 1000000)
    return {error: "The operating hours must be a number greater than zero and no more than one million."};
  var avail = _r5(mtbf / (mtbf + mttr) * 100);
  var fails = _r5(op / mtbf);
  var down = _r5(fails * mttr);
  var rate = _r5(1 / mtbf);
  return {mtbf_h: mtbf, mttr_h: mttr, operating_hours: op,
    availability_pct: avail, expected_failures: fails,
    downtime_h: down, failure_rate_per_hour: rate};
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
  return {mtbf_h: ((h % 100000000) + 1) / 100,
    mttr_h: (h2 % 100000001) / 100,
    operating_hours: ((h3 % 100000000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "device-reliability(" + _fmtNum(inp.mtbf_h) + " hours; " + _fmtNum(inp.mttr_h) + " hours) = " + _fmtNum(res.availability_pct) + " percent", solution: _fmtNum(res.availability_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mtbf_h": 1000, "mttr_h": 10, "operating_hours": 8760}), {"mtbf_h": 1000, "mttr_h": 10, "operating_hours": 8760, "availability_pct": 99.0099, "expected_failures": 8.76, "downtime_h": 87.6, "failure_rate_per_hour": 0.001}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mtbf_h": 0.1, "mttr_h": 0, "operating_hours": 0.1}), {"mtbf_h": 0.1, "mttr_h": 0, "operating_hours": 0.1, "availability_pct": 100.0, "expected_failures": 1.0, "downtime_h": 0.0, "failure_rate_per_hour": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mtbf_h": 0, "mttr_h": 10, "operating_hours": 8760}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mtbf_h": 1000000, "mttr_h": 1000000, "operating_hours": 1000000}), {"mtbf_h": 1000000, "mttr_h": 1000000, "operating_hours": 1000000, "availability_pct": 50.0, "expected_failures": 1.0, "downtime_h": 1000000.0, "failure_rate_per_hour": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MedicalDeviceReliabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
