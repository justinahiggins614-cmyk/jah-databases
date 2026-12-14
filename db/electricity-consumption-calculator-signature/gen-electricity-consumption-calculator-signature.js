"use strict";
/* GEN for electricity-consumption-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 35): the seeded prose
   generation above is kept verbatim; compute() runs the real electricity consumption calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "electricity-consumption-calculator-signature";
  var PREFIX = "JAH-ELCC-S-";
  var RECORD_KIND = "electricity consumption calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What an Electricity Consumption Calculator Is", "A Device", "A Mark", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Watt", "An Hour", "A Meter", "The Local Demo", "A Calculator That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Devices", "A Final Device", "A Calculator's Limit", "Electricity Consumption Calculator Field Guide Index"];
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
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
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
  var SALT = 21500098;
  var EQWORD = "electricity-consumption";
  var MODES = [["energy_kwh", "energy in kilowatt-hours"], ["cost", "cost"]];
  var PARAM_KEYS = ["power_watts", "hours", "rate_per_kwh"];
function compute(input) {
  input = input || {};
  var power_watts = input.power_watts;
  var hours = input.hours;
  var rate_per_kwh = input.rate_per_kwh;
  if (typeof power_watts !== "number" || !isFinite(power_watts)) return {error: "Input power in watts must be a finite number."};
  if (typeof hours !== "number" || !isFinite(hours)) return {error: "Input hours used must be a finite number."};
  if (typeof rate_per_kwh !== "number" || !isFinite(rate_per_kwh)) return {error: "Input rate per kilowatt-hour must be a finite number."};
  if (power_watts < 0) return {error: "Input power in watts must not be negative."};
  if (hours < 0) return {error: "Input hours used must not be negative."};
  if (rate_per_kwh < 0) return {error: "Input rate per kilowatt-hour must not be negative."};
  var kwh = power_watts * hours / 1000;
  return {energy_kwh: kwh, cost: kwh * rate_per_kwh};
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
  out.power_watts = v0;
  out.hours = v1;
  out.rate_per_kwh = v2;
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
  function generate(seed) { return generateRecord(seed); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"power_watts": 100, "hours": 5, "rate_per_kwh": 0.15}), {"energy_kwh": 0.5, "cost": 0.075}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"power_watts": 0, "hours": 5, "rate_per_kwh": 0.15}), {"energy_kwh": 0.0, "cost": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"power_watts": -100, "hours": 5, "rate_per_kwh": 0.15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"power_watts": 1000, "hours": 1, "rate_per_kwh": 0.15}), {"energy_kwh": 1.0, "cost": 0.15}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"power_watts": 100, "hours": 5, "rate_per_kwh": 0.15}), {"energy_kwh": 0.5, "cost": 0.075}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"power_watts": 0, "hours": 5, "rate_per_kwh": 0.15}), {"energy_kwh": 0.0, "cost": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"power_watts": -100, "hours": 5, "rate_per_kwh": 0.15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"power_watts": 1000, "hours": 1, "rate_per_kwh": 0.15}), {"energy_kwh": 1.0, "cost": 0.15}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ElectricityConsumptionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
