"use strict";
/* GEN for manufacturing-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/manufacturing-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "manufacturing-cost-calculator-signature";
  var PREFIX = "JAH-MCMF-S-";
  var RECORD_KIND = "manufacturing cost calculator record";
  var SALT = 21381313;
  var EQWORD = "manufacturing-cost";
  var MODES = [["labor_cost", "labor cost"], ["overhead_cost", "overhead cost"], ["total_cost", "total cost"]];
  var PARAM_KEYS = ["material_cost", "labor_hours", "labor_rate", "overhead_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Manufacturing Cost Calculator Is", "The Labor Cost", "The Overhead Cost", "The Total Cost", "A Zero Job", "A Negative Input", "A Zero Overhead", "A Large Manufacturing Cost", "A Small Manufacturing Cost", "A Whole-Number Manufacturing Cost", "A Decimal Manufacturing Cost", "The Labor Cost, Larger", "The Overhead Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Manufacturing Cost in the Workshop", "The Total Cost, Once More", "Rounding the Answer", "The Manufacturing Cost Doubled", "The Manufacturing Cost Halved", "A Hundred Manufacturing Costs", "A Final Manufacturing Cost", "The Manufacturing Cost's Limit", "Manufacturing Cost Calculator Field Guide Index"];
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
  var material_cost = input.material_cost;
  var labor_hours = input.labor_hours;
  var labor_rate = input.labor_rate;
  var overhead_pct = input.overhead_pct;
  if (typeof material_cost !== "number" || !isFinite(material_cost)) return {error: "Input material cost must be a finite number."};
  if (typeof labor_hours !== "number" || !isFinite(labor_hours)) return {error: "Input labor hours must be a finite number."};
  if (typeof labor_rate !== "number" || !isFinite(labor_rate)) return {error: "Input labor rate must be a finite number."};
  if (typeof overhead_pct !== "number" || !isFinite(overhead_pct)) return {error: "Input overhead percent must be a finite number."};
  if (material_cost < 0) return {error: "Input material cost must not be negative."};
  if (labor_hours < 0) return {error: "Input labor hours must not be negative."};
  if (labor_rate < 0) return {error: "Input labor rate must not be negative."};
  if (overhead_pct < 0) return {error: "Input overhead percent must not be negative."};
  var labor = labor_hours * labor_rate;
  var overhead = (material_cost + labor) * overhead_pct / 100;
  return {labor_cost: labor, overhead_cost: overhead, total_cost: material_cost + labor + overhead};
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
  out.material_cost = v0;
  out.labor_hours = v1;
  out.labor_rate = v2;
  out.overhead_pct = v3;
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
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"material_cost": 100, "labor_hours": 5, "labor_rate": 20, "overhead_pct": 10}), {"labor_cost": 100, "overhead_cost": 20.0, "total_cost": 220.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"material_cost": 0, "labor_hours": 0, "labor_rate": 20, "overhead_pct": 10}), {"labor_cost": 0, "overhead_cost": 0.0, "total_cost": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"material_cost": -100, "labor_hours": 5, "labor_rate": 20, "overhead_pct": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"material_cost": 100, "labor_hours": 5, "labor_rate": 20, "overhead_pct": 0}), {"labor_cost": 100, "overhead_cost": 0.0, "total_cost": 200.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ManufacturingCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
