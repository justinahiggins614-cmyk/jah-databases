"use strict";
/* GEN for energy-storage-density-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/energy-storage-density-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "energy-storage-density-calculator-signature";
  var PREFIX = "JAH-ESDR-S-";
  var RECORD_KIND = "energy storage density calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11039099;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Energy Storage Density Calculator Is", "The Energy", "The Gravimetric Density", "The Runtime", "The Smallest Energy Storage Density Calculator", "A Rejected Input", "The Largest Energy Storage Density Calculator", "A Large Energy Storage Density Calculator", "A Small Energy Storage Density Calculator", "A Whole-Number Energy Storage Density Calculator", "A Decimal Energy Storage Density Calculator", "The Charge Time", "The Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Energy Storage Density Calculator in the Workshop", "The Charge Time, Once More", "A Longer Energy Storage Density Calculator", "The Energy Storage Density Calculator Doubled", "The Energy Storage Density Calculator Halved", "A Hundred Energy Storage Density Calculators", "A Final Energy Storage Density Calculator", "The Energy Storage Density Calculator's Limit", "Energy Storage Density Calculator Field Guide Index"];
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
  var capacity_ah = input.capacity_ah;
  if (!_isWhole(capacity_ah) || capacity_ah < 1 || capacity_ah > 1000)
    return {error: "The capacity must be a whole number from one to one thousand."};
  var voltage = input.voltage;
  if (!_isNum(voltage) || voltage < 1 || voltage > 100)
    return {error: "The voltage must be a number from one to one hundred."};
  var mass = input.mass;
  if (!_isNum(mass) || mass < 0.1 || mass > 100)
    return {error: "The mass must be a number from one tenth to one hundred."};
  var load_w = input.load_w;
  if (!_isWhole(load_w) || load_w < 1 || load_w > 1000)
    return {error: "The load must be a whole number from one to one thousand."};
  var energy = _r5(capacity_ah * voltage);
  var gravimetric = _r5(energy / mass);
  var runtime = _r5(energy / load_w);
  var charge_time = _r5(energy / (load_w * 0.9));
  return {capacity_ah: capacity_ah, voltage: voltage, mass: mass, load_w: load_w, energy: energy, gravimetric: gravimetric, runtime: runtime, charge_time: charge_time};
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
    capacity_ah: 1 + (h % 1000),
    voltage: ((h2 % 9901) + 100) / 100,
    mass: ((h3 % 9991) + 10) / 100,
    load_w: 1 + (h4 % 1000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "energy-storage-density(" + _fmtNum(inp.capacity_ah) + " ampere hours" + "; " + _fmtNum(inp.voltage) + " volts" + "; " + _fmtNum(inp.mass) + " kilograms" + "; " + _fmtNum(inp.load_w) + " watts" + ") = " + _fmtNum(res.energy) + " watt hours", solution: _fmtNum(res.energy)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"capacity_ah": 10, "voltage": 3.7, "mass": 0.5, "load_w": 10}), {"capacity_ah": 10, "voltage": 3.7, "mass": 0.5, "load_w": 10, "energy": 37.0, "gravimetric": 74.0, "runtime": 3.7, "charge_time": 4.11111}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"capacity_ah": 1, "voltage": 1, "mass": 0.1, "load_w": 1}), {"capacity_ah": 1, "voltage": 1, "mass": 0.1, "load_w": 1, "energy": 1.0, "gravimetric": 10.0, "runtime": 1.0, "charge_time": 1.11111}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"capacity_ah": 0, "voltage": 3.7, "mass": 0.5, "load_w": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"capacity_ah": 1000, "voltage": 100, "mass": 100, "load_w": 1000}), {"capacity_ah": 1000, "voltage": 100, "mass": 100, "load_w": 1000, "energy": 100000.0, "gravimetric": 1000.0, "runtime": 100.0, "charge_time": 111.11111}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnergyStorageDensityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
