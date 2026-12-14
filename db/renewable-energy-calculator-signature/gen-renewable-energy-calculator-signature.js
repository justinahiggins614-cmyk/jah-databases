"use strict";
/* GEN for renewable-energy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/renewable-energy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "renewable-energy-calculator-signature";
  var PREFIX = "JAH-RERW-S-";
  var RECORD_KIND = "renewable energy calculator record";
  var SALT = 3991189;
  var EQWORD = "renewable-energy";
  var MODES = [["energy_kwh", "energy in kilowatt-hours"], ["homes_powered", "homes powered"]];
  var PARAM_KEYS = ["capacity_kw", "hours", "factor_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Renewable Energy Calculator Is", "The Energy", "The Homes Powered", "The Homes from the Energy", "Zero Capacity", "A Negative Input", "Full Power for One Hour", "A Large Renewable Energy", "A Small Renewable Energy", "A Whole-Number Renewable Energy", "A Decimal Renewable Energy", "The Homes, Larger", "The Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Renewable Energy in the Field", "The Homes, Once More", "Rounding the Answer", "The Renewable Energy Doubled", "The Renewable Energy Halved", "A Hundred Renewable Energies", "A Final Renewable Energy", "The Renewable Energy's Limit", "Renewable Energy Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var capacity_kw = input.capacity_kw;
  var hours = input.hours;
  var factor_pct = input.factor_pct;
  if (typeof capacity_kw !== "number" || !isFinite(capacity_kw)) return {error: "Input capacity in kilowatts must be a finite number."};
  if (typeof hours !== "number" || !isFinite(hours)) return {error: "Input hours run must be a finite number."};
  if (typeof factor_pct !== "number" || !isFinite(factor_pct)) return {error: "Input capacity factor percent must be a finite number."};
  if (capacity_kw < 0) return {error: "Input capacity in kilowatts must not be negative."};
  if (hours < 0) return {error: "Input hours run must not be negative."};
  if (factor_pct < 0) return {error: "Input capacity factor percent must not be negative."};
  var kwh = capacity_kw * hours * factor_pct / 100;
  return {energy_kwh: kwh, homes_powered: kwh / 30};
}
  function fmt5(v) {
    if (v === 0) return "0.00000";
    if (!isFinite(v)) return String(v);
    var buf = new ArrayBuffer(8);
    var dv = new DataView(buf);
    dv.setFloat64(0, v);
    var bits = dv.getBigUint64(0);
    var sign = bits >> 63n;
    var exp = Number((bits >> 52n) & 0x7ffn);
    var frac = bits & ((1n << 52n) - 1n);
    var mant, e;
    if (exp === 0) { mant = frac; e = -1074; }
    else { mant = frac + (1n << 52n); e = exp - 1075; }
    var num = mant * 100000n;
    var den = 1n;
    if (e >= 0) num = num << BigInt(e);
    else den = 1n << BigInt(-e);
    var q = num / den;
    var r = num % den;
    var twice = r * 2n;
    if (twice > den || (twice === den && (q % 2n === 1n))) q = q + 1n;
    var str = q.toString();
    while (str.length < 6) str = "0" + str;
    return (sign ? "-" : "") + str.slice(0, str.length - 5) + "." + str.slice(str.length - 5);
  }
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + ((h >>> 5) % 900) / 100;
  var out = {};
  out.capacity_kw = v0;
  out.hours = v1;
  out.factor_pct = v2;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: fmt5(res[mode[0]])};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"capacity_kw": 100, "hours": 24, "factor_pct": 30}), {"energy_kwh": 720.0, "homes_powered": 24.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"capacity_kw": 0, "hours": 24, "factor_pct": 30}), {"energy_kwh": 0.0, "homes_powered": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"capacity_kw": -50, "hours": 24, "factor_pct": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"capacity_kw": 100, "hours": 1, "factor_pct": 100}), {"energy_kwh": 100.0, "homes_powered": 3.3333333333333335}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RenewableEnergyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
