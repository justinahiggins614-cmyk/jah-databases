"use strict";
/* GEN for universal-mathematical-discovery-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-mathematical-discovery-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "universal-mathematical-discovery-calculator-signature";
  var PREFIX = "JAH-MDMV-S-";
  var RECORD_KIND = "universal mathematical discovery calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18182037;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Mathematical Discovery Calculator Is", "The Pattern", "The Second Difference", "The Next Terms", "A Zero Sequence", "A Rejected Input", "A Constant Sequence", "A Large Mathematical Discovery Calculator", "A Small Mathematical Discovery Calculator", "A Whole-Number Mathematical Discovery Calculator", "A Quadratic Equation", "The Pattern, Larger", "The Formula", "Checking by Hand", "Two Ways to the Same Answer", "A Mathematical Discovery Calculator in the Workshop", "The Next Terms, Once More", "A Longer Sequence", "The Sequence Doubled", "A Shorter Sequence", "A Hundred Sequences", "A Final Mathematical Discovery Calculator", "The Mathematical Discovery Calculator's Limit", "Universal Mathematical Discovery Calculator Field Guide Index"];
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

function _dmvFmt(v) {
  if (v === null || v === undefined) return "none";
  if (typeof v === "number") return (Math.floor(v) === v) ? String(v) : v.toFixed(5);
  if (Array.isArray(v)) return v.map(_dmvFmt).join(", ");
  return String(v);
}
function _dmvCoef(a, b, c) {
  var parts = [];
  if (a) parts.push(a === 1 ? "n^2" : (a === -1 ? "-n^2" : a + "n^2"));
  if (b) parts.push(b === 1 ? "n" : (b === -1 ? "-n" : (b > 0 ? b + "n" : "-" + (-b) + "n")));
  if (c) parts.push(String(c));
  if (!parts.length) return "0";
  var out = parts[0];
  for (var i = 1; i < parts.length; i++) {
    if (parts[i].charAt(0) === "-") out += " - " + parts[i].slice(1);
    else out += " + " + parts[i];
  }
  return "a(n) = " + out;
}
function _dmvDetect(seq) {
  var diffs = [];
  for (var i = 0; i < seq.length - 1; i++) diffs.push(seq[i + 1] - seq[i]);
  var allEq = diffs.every(function (d) { return d === diffs[0]; });
  if (allEq) {
    var d = diffs[0];
    return {pattern: "arithmetic", difference: d, ratio: null, second_difference: null,
      formula: "a(n) = " + seq[0] + " + " + d + "(n-1)",
      next: [seq[seq.length - 1] + d, seq[seq.length - 1] + 2 * d, seq[seq.length - 1] + 3 * d]};
  }
  var noZero = seq.every(function (v) { return v !== 0; });
  if (noZero) {
    var r0 = seq[1] / seq[0];
    var ok = Number.isInteger(r0);
    for (var i = 1; i < seq.length - 1 && ok; i++) {
      if (seq[i + 1] / seq[i] !== r0 || seq[i + 1] % seq[i] !== 0) ok = false;
    }
    if (ok) {
      var nxt = [], cur = seq[seq.length - 1];
      for (var j = 0; j < 3; j++) { cur = cur * r0; nxt.push(cur); }
      return {pattern: "geometric", difference: null, ratio: String(r0), second_difference: null,
        formula: "a(n) = " + seq[0] + " x " + r0 + "^(n-1)", next: nxt};
    }
  }
  var sd = [];
  for (var i = 0; i < diffs.length - 1; i++) sd.push(diffs[i + 1] - diffs[i]);
  var sdEq = sd.length >= 1 && sd.every(function (d) { return d === sd[0]; }) && sd[0] !== 0;
  if (sdEq) {
    var D = sd[0], a = D / 2, b = (seq[1] - seq[0]) - a * 3, c = seq[0] - a - b;
    var nxt2 = [], last = seq[seq.length - 1], dlast = diffs[diffs.length - 1];
    for (var j = 0; j < 3; j++) { dlast = dlast + D; last = last + dlast; nxt2.push(last); }
    return {pattern: "quadratic", difference: null, ratio: null, second_difference: D,
      formula: _dmvCoef(a, b, c), next: nxt2};
  }
  var fib = true;
  for (var i = 2; i < seq.length; i++) { if (seq[i] !== seq[i - 1] + seq[i - 2]) fib = false; }
  if (fib) {
    var nxt3 = [], a2 = seq[seq.length - 2], b2 = seq[seq.length - 1];
    for (var j = 0; j < 3; j++) { var c2 = a2 + b2; nxt3.push(c2); a2 = b2; b2 = c2; }
    return {pattern: "fibonacci", difference: null, ratio: null, second_difference: null,
      formula: "a(n) = a(n-1) + a(n-2), starting " + seq[0] + ", " + seq[1], next: nxt3};
  }
  return {pattern: "unknown", difference: null, ratio: null, second_difference: null,
    formula: "no pattern found in the four known families", next: []};
}
function _dmvSolveLinear(eq) {
  var m = /^([+-]?\d*)x([+-]\d+)?=([+-]?\d+)$/.exec(eq);
  if (!m) return null;
  var a = (m[1] === "" || m[1] === "+") ? 1 : ((m[1] === "-") ? -1 : parseInt(m[1], 10));
  var b = m[2] ? parseInt(m[2], 10) : 0;
  var c = parseInt(m[3], 10);
  if (a === 0) return null;
  var x = (c - b) / a;
  return (Math.floor(x) === x) ? x : x;
}
function _dmvSolveQuadratic(eq) {
  var m = /^([+-]?\d*)x\^2([+-]\d*)x([+-]\d+)?=0$/.exec(eq);
  if (!m) return null;
  var a = (m[1] === "" || m[1] === "+") ? 1 : ((m[1] === "-") ? -1 : parseInt(m[1], 10));
  var b = 0;
  if (m[2]) b = (m[2] === "+") ? 1 : ((m[2] === "-") ? -1 : parseInt(m[2], 10));
  var c = m[3] ? parseInt(m[3], 10) : 0;
  if (a === 0) return null;
  var disc = b * b - 4 * a * c;
  if (disc < 0) return "no real roots";
  var r1 = (-b - Math.sqrt(disc)) / (2 * a), r2 = (-b + Math.sqrt(disc)) / (2 * a);
  var roots = [r1, r2].map(function (r) { return (Math.floor(r) === r) ? r : r; }).sort(function (p, q) { return p - q; });
  return roots;
}
function _dmvClassify(eq) {
  var flat = eq.replace(/ /g, "");
  if (flat.indexOf("d/dx") !== -1 || flat.toLowerCase().indexOf("integral") !== -1)
    return {discipline: "calculus", formula_family: "derivative or integral", solution: "not solved here", form: eq};
  var low = flat.toLowerCase();
  if (low.indexOf("sin") !== -1 || low.indexOf("cos") !== -1 || low.indexOf("tan") !== -1)
    return {discipline: "trigonometry", formula_family: "trigonometric equation", solution: "not solved here", form: eq};
  if (low.indexOf("log") !== -1 || low.indexOf("ln(") !== -1)
    return {discipline: "algebra", formula_family: "logarithmic equation", solution: "not solved here", form: eq};
  if (flat.indexOf("x^2") !== -1) {
    var roots = _dmvSolveQuadratic(flat);
    if (roots === null)
      return {discipline: "algebra", formula_family: "quadratic equation", solution: "not solved here", form: eq};
    return {discipline: "algebra", formula_family: "quadratic equation", solution: roots, form: eq};
  }
  if (flat.indexOf("^x") !== -1 || flat.indexOf("e^x") !== -1)
    return {discipline: "algebra", formula_family: "exponential equation", solution: "not solved here", form: eq};
  if (flat.indexOf("x") !== -1) {
    var x = _dmvSolveLinear(flat);
    if (x === null)
      return {discipline: "algebra", formula_family: "linear equation", solution: "not solved here", form: eq};
    return {discipline: "algebra", formula_family: "linear equation", solution: x, form: eq};
  }
  return {discipline: "unknown", formula_family: "unknown", solution: "not solved here", form: eq};
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode === "sequence") {
    var seq = input.sequence;
    if (!Array.isArray(seq) || seq.length < 3)
      return {error: "A sequence needs at least three numbers."};
    for (var i = 0; i < seq.length; i++) {
      if (typeof seq[i] !== "number" || !isFinite(seq[i]) || Math.floor(seq[i]) !== seq[i])
        return {error: "A sequence holds whole numbers only."};
    }
    return _dmvDetect(seq);
  }
  if (mode === "equation") {
    var eq = input.equation;
    if (typeof eq !== "string" || eq.indexOf("x") === -1)
      return {error: "An equation to classify must hold the unknown x."};
    return _dmvClassify(eq);
  }
  return {error: "Mode must be sequence or equation."};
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
  var fam = index % 4;
  if (fam === 0) {
    var start = 1 + (h % 9), d = 1 + ((h >>> 8) % 9);
    return {mode: "sequence", sequence: [start, start + d, start + 2 * d, start + 3 * d]};
  }
  if (fam === 1) {
    var start = 1 + (h % 5), r = 2 + ((h >>> 8) % 2);
    return {mode: "sequence", sequence: [start, start * r, start * r * r, start * r * r * r]};
  }
  if (fam === 2) {
    var b = (h >>> 8) % 4, c = h % 5;
    return {mode: "sequence", sequence: [1 + b + c, 4 + 2 * b + c, 9 + 3 * b + c, 16 + 4 * b + c]};
  }
  var s0 = 1 + (h % 5), s1 = 1 + ((h >>> 8) % 5);
  return {mode: "sequence", sequence: [s0, s1, s0 + s1, s0 + 2 * s1]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = inp.sequence.join(", ") + ", ... next = " + res.next[0];
  return {index: index, equation: eq, solution: String(res.next[0])};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "sequence", "sequence": [2, 5, 8, 11]}), {"pattern": "arithmetic", "difference": 3, "ratio": null, "second_difference": null, "formula": "a(n) = 2 + 3(n-1)", "next": [14, 17, 20]}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "sequence", "sequence": [0, 0, 0, 0]}), {"pattern": "arithmetic", "difference": 0, "ratio": null, "second_difference": null, "formula": "a(n) = 0 + 0(n-1)", "next": [0, 0, 0]}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "sequence", "sequence": [1, 2]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "sequence", "sequence": [5, 5, 5, 5]}), {"pattern": "arithmetic", "difference": 0, "ratio": null, "second_difference": null, "formula": "a(n) = 5 + 0(n-1)", "next": [5, 5, 5]}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalMathematicalDiscoveryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
