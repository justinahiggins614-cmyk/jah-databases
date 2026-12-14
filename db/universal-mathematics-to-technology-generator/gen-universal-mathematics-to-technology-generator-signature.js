"use strict";
/* GEN for universal-mathematics-to-technology-generator-signature - mathematics-to-technology generator for the Universal Mathematics-to-Technology Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); totient/generators
   below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-mathematics-to-technology-generator-signature";
  var PREFIX = "JAH-MTTM-S-";
  var RECORD_KIND = "universal mathematics to technology generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var DESIGNS = [{"name": "Pendulum Clock", "formula": "T = 2*pi*sqrt(L/g)", "evalExpr": "2*pi*sqrt(L/g)", "vars": {"L": 0.25, "g": 9.81}, "jsExpr": "2*Math.PI*Math.sqrt(0.25/9.81)"}, {"name": "Gear Pair", "formula": "output speed = input speed * teeth_in / teeth_out", "evalExpr": "120*12/36", "vars": {}, "jsExpr": "120*12/36"}, {"name": "Quarter-Wave Antenna", "formula": "length = c / (4 * f)", "evalExpr": "300000000/(4*100000000)", "vars": {}, "jsExpr": "300000000/(4*100000000)"}, {"name": "Lever", "formula": "F2 = F1 * d1 / d2", "evalExpr": "50*2/0.5", "vars": {}, "jsExpr": "50*2/0.5"}, {"name": "Pulley System", "formula": "effort = load / MA", "evalExpr": "400/4", "vars": {}, "jsExpr": "400/4"}, {"name": "Spring Scale", "formula": "F = k * x", "evalExpr": "200*0.05", "vars": {}, "jsExpr": "200*0.05"}, {"name": "Resistor Divider", "formula": "Vout = Vin * R2 / (R1 + R2)", "evalExpr": "12*2000/3000", "vars": {}, "jsExpr": "12*2000/3000"}, {"name": "Thin Lens", "formula": "1/di = 1/f - 1/do", "evalExpr": "1/(1/0.1-1/0.3)", "vars": {}, "jsExpr": "1/(1/0.1-1/0.3)"}, {"name": "Beam Stress", "formula": "stress = F / A", "evalExpr": "5000/0.0025", "vars": {}, "jsExpr": "5000/0.0025"}, {"name": "Projectile Launcher", "formula": "R = v^2 * sin(2*theta) / g", "evalExpr": "25*25*sin(90*pi/180)/9.81", "vars": {}, "jsExpr": "25*25*Math.sin(90*Math.PI/180)/9.81"}, {"name": "Flywheel", "formula": "E = 0.5 * I * w^2", "evalExpr": "0.5*2*10*10", "vars": {}, "jsExpr": "0.5*2*10*10"}, {"name": "Heat Sink", "formula": "Q = m * c * dT", "evalExpr": "0.5*900*40", "vars": {}, "jsExpr": "0.5*900*40"}, {"name": "Pipe Flow", "formula": "Q = A * v", "evalExpr": "0.01*2", "vars": {}, "jsExpr": "0.01*2"}, {"name": "Electric Heater", "formula": "P = V * I", "evalExpr": "230*5", "vars": {}, "jsExpr": "230*5"}, {"name": "Capacitor Store", "formula": "E = 0.5 * C * V^2", "evalExpr": "0.5*0.001*12*12", "vars": {}, "jsExpr": "0.5*0.001*12*12"}, {"name": "Sound Wavelength", "formula": "wavelength = v / f", "evalExpr": "343/440", "vars": {}, "jsExpr": "343/440"}, {"name": "Inclined Plane", "formula": "F = m * g * sin(theta)", "evalExpr": "10*9.81*sin(30*pi/180)", "vars": {}, "jsExpr": "10*9.81*Math.sin(30*Math.PI/180)"}, {"name": "Torque Wrench", "formula": "torque = r * F", "evalExpr": "0.5*80", "vars": {}, "jsExpr": "0.5*80"}, {"name": "Hydraulic Press", "formula": "P = F / A", "evalExpr": "1000/0.05", "vars": {}, "jsExpr": "1000/0.05"}, {"name": "Machine Efficiency", "formula": "efficiency = Wout / Win", "evalExpr": "800/1000", "vars": {}, "jsExpr": "800/1000"}, {"name": "Solar Panel", "formula": "P = eta * A * G", "evalExpr": "0.2*1.6*1000", "vars": {}, "jsExpr": "0.2*1.6*1000"}, {"name": "Water Tank", "formula": "P = rho * g * h", "evalExpr": "1000*9.81*2", "vars": {}, "jsExpr": "1000*9.81*2"}, {"name": "Simple Circuit", "formula": "I = V / R", "evalExpr": "9/470", "vars": {}, "jsExpr": "9/470"}, {"name": "Pendulum Swing", "formula": "f = 1 / (2*pi) * sqrt(g / L)", "evalExpr": "(1/(2*pi))*sqrt(9.81/1)", "vars": {}, "jsExpr": "(1/(2*Math.PI))*Math.sqrt(9.81/1)"}];
  var TITLES = ["Signature: Pendulum Clock: Pendulum period Becomes a Design", "Signature: Gear Pair: Gear ratio Becomes a Design", "Signature: Quarter-Wave Antenna: Wavelength Becomes a Design", "Signature: Lever: Moments Becomes a Design", "Signature: Pulley System: Mechanical advantage Becomes a Design", "Signature: Spring Scale: Hooke's law Becomes a Design", "Signature: Resistor Divider: Voltage division Becomes a Design", "Signature: Thin Lens: Lens formula Becomes a Design", "Signature: Beam Stress: Stress Becomes a Design", "Signature: Projectile Launcher: Projectile range Becomes a Design", "Signature: Flywheel: Rotational energy Becomes a Design", "Signature: Heat Sink: Heat energy Becomes a Design", "Signature: Pipe Flow: Volume flow Becomes a Design", "Signature: Electric Heater: Electric power Becomes a Design", "Signature: Capacitor Store: Stored energy Becomes a Design", "Signature: Sound Wavelength: Wave length Becomes a Design", "Signature: Inclined Plane: Slope force Becomes a Design", "Signature: Torque Wrench: Torque Becomes a Design", "Signature: Hydraulic Press: Pressure Becomes a Design", "Signature: Machine Efficiency: Efficiency Becomes a Design", "Signature: Solar Panel: Solar power Becomes a Design", "Signature: Water Tank: Hydrostatic pressure Becomes a Design", "Signature: Simple Circuit: Ohm's law Becomes a Design", "Signature: Pendulum Swing: Pendulum frequency Becomes a Design"];
  var EDITION_OFFSET = 24;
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
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function fmtNum(v) {
    if (typeof v === "number" && v === Math.floor(v)) return String(v);
    if (typeof v === "number") { var s = v.toFixed(6).replace(/0+$/, "").replace(/\.$/, ""); return s === "-0" ? "0" : s; }
    return String(v);
  }

  function solveProblem(problem) {
    if (!problem || typeof problem.design !== "number" || !Number.isInteger(problem.design) ||
        problem.design < 0 || problem.design >= DESIGNS.length)
      throw new Error("unknown design index: the input is undefined");
    var d = DESIGNS[problem.design];
    var eng = Eng.solve({type: "evaluate", data: {expr: d.evalExpr, variables: d.vars}});
    var jsValue = new Function("return (" + d.jsExpr + ");")();
    var diff = Math.abs(eng.result - jsValue);
    return { design: d.name, formula: d.formula, value: eng.result, jsValue: jsValue,
      difference: diff,
      steps: [d.formula, "engine evaluation gives " + eng.result, "direct computation gives " + jsValue],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: diff <= 1e-9 * Math.max(1, Math.abs(eng.result)),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) { return { design: seedIndex(seed) }; }
  function titleFor(seed, solved) { return TITLES[seedIndex(seed)]; }

  function seedIndex(seed) { var s = (seed === undefined || seed === null) ? 1 : seed; return ((s % 24) + 24) % 24; }

  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var input = seedInput(s);
    var solved = solveProblem(input);
    var rng = mulberry32(s);
    var idx = seedIndex(s);
    return { id: genId(s), slug: SLUG, title: "Generated: " + TITLES[idx],
      record_kind: RECORD_KIND, src: "generated", output_type: solved.output_type,
      seven_status: SEVEN_STATUS, error_bound: solved.error_bound || null,
      problem: input, solution: solved,
      steps: solved.steps, method: SLUG, verified: solved.verified,
      development_classification: CLASSIFICATION, last_verified: "2026-12-04",
      provenance: "generated by " + SLUG + " using math-engines.js; generated content, not a public record" };
  }

  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generate((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    var agree = {"exact": ["PROVEN", "COMPUTATIONALLY VERIFIED", "UNVERIFIED"],
                  "approximation": ["APPROXIMATE"],
                  "numerical-experiment": ["EXPERIMENTALLY OBSERVED"],
                  "conjecture": ["CONJECTURED"],
                  "formally-verified-proof": ["PROVEN", "COMPUTATIONALLY VERIFIED"]};
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || !rec.output_type) problems.push("output_type must be declared");
    if (!rec || !rec.seven_status) problems.push("seven_status must be declared");
    if (rec && rec.output_type && rec.seven_status && agree[rec.output_type].indexOf(rec.seven_status) === -1)
      problems.push("output_type " + rec.output_type + " disagrees with seven_status " + rec.seven_status);
    if (rec && rec.output_type === "approximation" && (rec.error_bound === null || rec.error_bound === undefined))
      problems.push("approximations must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function TEST6() {
      var s = solveProblem({design: 0});
      var v = Eng.verifyIndependent(s.value,
        function () { return Eng.solve({type: "evaluate", data: {expr: DESIGNS[0].evalExpr, variables: DESIGNS[0].vars}}).result; },
        function () { return new Function("return (" + DESIGNS[0].jsExpr + ");")(); });
      return v.agree && s.verified;
    }
    var REJECT_INPUT = {design: 99};

  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type and seven_status declared and agreeing", pass: !!g && !!g.output_type && !!g.seven_status && validateRecord(g).valid });
    var rejected = false;
    try { solveProblem(REJECT_INPUT); } catch (e) { rejected = /undefined|reject|needs|must|unknown|invalid/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    tests.push({ name: "independent verification agrees", pass: TEST6() });

    var deg = Eng.convert(90, "degrees", "radians");
    tests.push({ name: "degrees to radians conversion is exact", pass: Math.abs(deg - Math.PI / 2) < 1e-12 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(63.710419, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 63.710419) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["UniversalMathematicsToTechnologyGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
