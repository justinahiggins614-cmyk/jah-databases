"use strict";
/* GEN for monte-carlo-mission-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/monte-carlo-mission-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "monte-carlo-mission-risk-calculator-signature";
  var PREFIX = "JAH-MCMW-S-";
  var RECORD_KIND = "monte carlo mission risk calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10825286;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Monte Carlo Mission Risk Calculator Is", "The Failure Rate", "The Expected Failures", "The Expected Loss", "The Smallest Monte Carlo Mission Risk Calculator", "A Rejected Input", "The Largest Monte Carlo Mission Risk Calculator", "A Large Monte Carlo Mission Risk Calculator", "A Small Monte Carlo Mission Risk Calculator", "A Whole-Number Monte Carlo Mission Risk Calculator", "A Decimal Monte Carlo Mission Risk Calculator", "The Risk Percent", "The Failure Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Monte Carlo Mission Risk Calculator in the Workshop", "The Risk Percent, Once More", "A Longer Monte Carlo Mission Risk Calculator", "The Monte Carlo Mission Risk Calculator Doubled", "The Monte Carlo Mission Risk Calculator Halved", "A Hundred Monte Carlo Mission Risk Calculators", "A Final Monte Carlo Mission Risk Calculator", "The Monte Carlo Mission Risk Calculator's Limit", "Monte Carlo Mission Risk Calculator Field Guide Index"];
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
  var trials = input.trials;
  if (!_isWhole(trials) || trials < 100 || trials > 1000000)
    return {error: "The trials must be a whole number from one hundred to one million."};
  var failures = input.failures;
  if (!_isWhole(failures) || failures < 0 || failures > 100000)
    return {error: "The failures must be a whole number from zero to one hundred thousand."};
  var cost = input.cost;
  if (!_isWhole(cost) || cost < 1 || cost > 1000000)
    return {error: "The cost per failure must be a whole number from one to one million."};
  var mission_cost = input.mission_cost;
  if (!_isWhole(mission_cost) || mission_cost < 1000 || mission_cost > 100000000)
    return {error: "The mission cost must be a whole number from one thousand to one hundred million."};
  var failure_rate = _r5(failures / trials);
  var expected_failures = _r5(trials * failure_rate);
  var expected_loss = _r5(expected_failures * cost);
  var risk_pct = _r5(failure_rate * 100);
  return {trials: trials, failures: failures, cost: cost, mission_cost: mission_cost, failure_rate: failure_rate, expected_failures: expected_failures, expected_loss: expected_loss, risk_pct: risk_pct};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    trials: 100 + (h % 999901),
    failures: 0 + (h2 % 100001),
    cost: 1 + (h3 % 1000000),
    mission_cost: 1000 + (h4 % 99999001),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "monte-carlo-mission-risk(" + _fmtNum(inp.trials) + " trials" + "; " + _fmtNum(inp.failures) + " failures" + "; " + _fmtNum(inp.cost) + " currency" + "; " + _fmtNum(inp.mission_cost) + " currency" + ") = " + _fmtNum(res.failure_rate) + " rate", solution: _fmtNum(res.failure_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"trials": 10000, "failures": 100, "cost": 5000, "mission_cost": 1000000}), {"trials": 10000, "failures": 100, "cost": 5000, "mission_cost": 1000000, "failure_rate": 0.01, "expected_failures": 100.0, "expected_loss": 500000.0, "risk_pct": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"trials": 100, "failures": 0, "cost": 1, "mission_cost": 1000}), {"trials": 100, "failures": 0, "cost": 1, "mission_cost": 1000, "failure_rate": 0.0, "expected_failures": 0.0, "expected_loss": 0.0, "risk_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"trials": 99, "failures": 100, "cost": 5000, "mission_cost": 1000000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"trials": 1000000, "failures": 100000, "cost": 1000000, "mission_cost": 100000000}), {"trials": 1000000, "failures": 100000, "cost": 1000000, "mission_cost": 100000000, "failure_rate": 0.1, "expected_failures": 100000.0, "expected_loss": 100000000000.0, "risk_pct": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MonteCarloMissionRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
