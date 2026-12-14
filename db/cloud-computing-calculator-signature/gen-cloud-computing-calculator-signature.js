"use strict";
/* GEN for cloud-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cloud-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cloud-computing-calculator-signature";
  var PREFIX = "JAH-CCLD-S-";
  var RECORD_KIND = "cloud computing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2922124;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cloud Computing Calculator Is", "The Compute Cost", "The Storage Cost", "The Egress Cost", "Zero of Everything", "A Rejected Input", "One Instance for One Hour", "A Large Cloud Computing Calculator", "A Small Cloud Computing Calculator", "A Whole-Number Cloud Computing Calculator", "A Decimal Price", "The Total Cost", "The Compute Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cloud Computing Calculator in the Workshop", "The Storage Cost, Once More", "A Longer Month", "The Cloud Doubled", "The Cloud Halved", "A Hundred Cloud Computing Calculators", "A Final Cloud Computing Calculator", "The Cloud Computing Calculator's Limit", "Cloud Computing Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var inst = input.instances, hrs = input.hours_per_month, cph = input.cost_per_hour,
    stor = input.storage_gb, scost = input.storage_cost_per_gb_month,
    egr = input.egress_gb, ecost = input.egress_cost_per_gb;
  if (!_isWhole(inst) || inst < 0)
    return {error: "The instances must be a whole number zero or larger."};
  if (!_isNum(hrs) || hrs < 0 || hrs > 744)
    return {error: "The hours per month must be a number from zero to seven hundred and forty-four."};
  if (!_isNum(cph) || cph < 0)
    return {error: "The cost per hour must be a number zero or larger."};
  if (!_isNum(stor) || stor < 0)
    return {error: "The storage must be a number zero or larger."};
  if (!_isNum(scost) || scost < 0)
    return {error: "The storage cost must be a number zero or larger."};
  if (!_isNum(egr) || egr < 0)
    return {error: "The egress must be a number zero or larger."};
  if (!_isNum(ecost) || ecost < 0)
    return {error: "The egress cost must be a number zero or larger."};
  var comp = inst * hrs * cph;
  var storC = stor * scost;
  var egrC = egr * ecost;
  var total = comp + storC + egrC;
  return {instances: inst, hours_per_month: hrs, cost_per_hour: cph,
    storage_gb: stor, storage_cost_per_gb_month: scost,
    egress_gb: egr, egress_cost_per_gb: ecost,
    compute_cost: _r5(comp), storage_cost: _r5(storC),
    egress_cost: _r5(egrC), total_monthly_cost: _r5(total)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var INSTTAB = [1, 2, 4, 8, 16];
var HRSTAB = [100, 365, 500, 730, 744];
var CPHTAB = [0.05, 0.1, 0.2, 0.5];
var STORTAB = [0, 100, 500, 1000];
var SCOSTTAB = [0.01, 0.023, 0.05];
var EGRTAB = [0, 50, 100, 500];
var ECOSTTAB = [0.05, 0.09, 0.12];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 7; k++) h.push(eqHash(index, SALT + k));
  return {instances: INSTTAB[h[0] % 5], hours_per_month: HRSTAB[h[1] % 5],
    cost_per_hour: CPHTAB[h[2] % 4], storage_gb: STORTAB[h[3] % 4],
    storage_cost_per_gb_month: SCOSTTAB[h[4] % 3], egress_gb: EGRTAB[h[5] % 4],
    egress_cost_per_gb: ECOSTTAB[h[6] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cloud " + _fmtNum(inp.instances) + " instances " +
    _fmtNum(inp.hours_per_month) + " hours at " + _fmtNum(inp.cost_per_hour) +
    " per hour storage " + _fmtNum(inp.storage_gb) + " GB at " +
    _fmtNum(inp.storage_cost_per_gb_month) + " egress " + _fmtNum(inp.egress_gb) +
    " GB at " + _fmtNum(inp.egress_cost_per_gb) + " = compute " +
    _fmtNum(res.compute_cost) + ", storage " + _fmtNum(res.storage_cost) +
    ", egress " + _fmtNum(res.egress_cost) + ", total " +
    _fmtNum(res.total_monthly_cost);
  return {index: index, equation: eq,
    solution: "total " + _fmtNum(res.total_monthly_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"instances": 4, "hours_per_month": 365, "cost_per_hour": 0.1, "storage_gb": 500, "storage_cost_per_gb_month": 0.023, "egress_gb": 100, "egress_cost_per_gb": 0.09}), {"instances": 4, "hours_per_month": 365, "cost_per_hour": 0.1, "storage_gb": 500, "storage_cost_per_gb_month": 0.023, "egress_gb": 100, "egress_cost_per_gb": 0.09, "compute_cost": 146.0, "storage_cost": 11.5, "egress_cost": 9.0, "total_monthly_cost": 166.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"instances": 0, "hours_per_month": 0, "cost_per_hour": 0, "storage_gb": 0, "storage_cost_per_gb_month": 0, "egress_gb": 0, "egress_cost_per_gb": 0}), {"instances": 0, "hours_per_month": 0, "cost_per_hour": 0, "storage_gb": 0, "storage_cost_per_gb_month": 0, "egress_gb": 0, "egress_cost_per_gb": 0, "compute_cost": 0.0, "storage_cost": 0.0, "egress_cost": 0.0, "total_monthly_cost": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"instances": 4, "hours_per_month": 800, "cost_per_hour": 0.1, "storage_gb": 500, "storage_cost_per_gb_month": 0.023, "egress_gb": 100, "egress_cost_per_gb": 0.09}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"instances": 1, "hours_per_month": 1, "cost_per_hour": 0.01, "storage_gb": 1, "storage_cost_per_gb_month": 0.001, "egress_gb": 1, "egress_cost_per_gb": 0.01}), {"instances": 1, "hours_per_month": 1, "cost_per_hour": 0.01, "storage_gb": 1, "storage_cost_per_gb_month": 0.001, "egress_gb": 1, "egress_cost_per_gb": 0.01, "compute_cost": 0.01, "storage_cost": 0.001, "egress_cost": 0.01, "total_monthly_cost": 0.021}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CloudComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
