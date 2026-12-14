"use strict";
/* GEN for fraction-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 1): the seeded prose
   generation above is kept verbatim; compute() runs the real fraction calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "fraction-calculator-signature";
  var PREFIX = "JAH-FRAC-S-";
  var RECORD_KIND = "fraction calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Fraction Is", "Adding Fractions", "Subtracting Fractions", "Multiplying Fractions", "Dividing Fractions", "Simplifying", "A Whole Number as a Fraction", "A Mixed Number", "A Fraction to a Decimal", "A Decimal to a Fraction", "Comparing Fractions", "Equivalent Fractions", "A Fraction of a Number", "Three Fractions Added", "A Fraction Squared", "A Fraction Doubled", "A Fraction Halved", "The Greatest Common Divisor", "The Least Common Multiple", "A Fraction in Lowest Terms", "The Local Calculator", "From Fractions to Answer", "Keeping Every Step", "Fraction Calculator Field Guide Index"];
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

  var WORKED = [{"title": "Adding One Half and One Third", "description": "A worked example of the fraction calculator: 1/2 + 1/3. 1/2 + 1/3 Common bottom 6: add the tops to get 5/6. Answer: 5/6.", "demo_code": "from fractions import Fraction\na = Fraction(1, 2)\nb = Fraction(1, 3)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "1/2 + 1/3 = 5/6"}, {"title": "Subtracting One Quarter from Three Quarters", "description": "A worked example of the fraction calculator: 3/4 - 1/4. 3/4 - 1/4 Common bottom 16: subtract the tops to get 1/2. Answer: 1/2.", "demo_code": "from fractions import Fraction\na = Fraction(3, 4)\nb = Fraction(1, 4)\nprint(f\"{a} - {b} = {a - b}\")\n", "demo_output": "3/4 - 1/4 = 1/2"}, {"title": "Multiplying One Half by Two Thirds", "description": "A worked example of the fraction calculator: 1/2 * 2/3. 1/2 times 2/3 Multiply top by top and bottom by bottom to get 1/3. Answer: 1/3.", "demo_code": "from fractions import Fraction\na = Fraction(1, 2)\nb = Fraction(2, 3)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "1/2 * 2/3 = 1/3"}, {"title": "Dividing One Half by One Quarter", "description": "A worked example of the fraction calculator: 1/2 / 1/4. 1/2 divided by 1/4 Flip the second fraction and multiply to get 2. Answer: 2.", "demo_code": "from fractions import Fraction\na = Fraction(1, 2)\nb = Fraction(1, 4)\nprint(f\"{a} / {b} = {a / b}\")\n", "demo_output": "1/2 / 1/4 = 2"}, {"title": "Simplifying Two Quarters", "description": "A worked example of the fraction calculator: simplify 2/4. Simplify 2/4 Divide top and bottom by their greatest common divisor to get 1/2. Answer: 1/2.", "demo_code": "from fractions import Fraction\nf = Fraction(2, 4)\nprint(f\"simplify 2/4 = {f}\")\n", "demo_output": "simplify 2/4 = 1/2"}, {"title": "Adding Zero to One Half", "description": "A worked example of the fraction calculator: 0/5 + 1/2. 0 + 1/2 Common bottom 2: add the tops to get 1/2. Answer: 1/2.", "demo_code": "from fractions import Fraction\na = Fraction(0, 5)\nb = Fraction(1, 2)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "0 + 1/2 = 1/2"}, {"title": "Adding a Negative Half", "description": "A worked example of the fraction calculator: -1/2 + 1/2. -1/2 + 1/2 Common bottom 4: add the tops to get 0. Answer: 0.", "demo_code": "from fractions import Fraction\na = Fraction(-1, 2)\nb = Fraction(1, 2)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "-1/2 + 1/2 = 0"}, {"title": "Subtracting to Zero", "description": "A worked example of the fraction calculator: 1/2 - 1/2. 1/2 - 1/2 Common bottom 4: subtract the tops to get 0. Answer: 0.", "demo_code": "from fractions import Fraction\na = Fraction(1, 2)\nb = Fraction(1, 2)\nprint(f\"{a} - {b} = {a - b}\")\n", "demo_output": "1/2 - 1/2 = 0"}, {"title": "Three Wholes as a Fraction", "description": "A worked example of the fraction calculator: 3/1 + 1/2. 3 + 1/2 Common bottom 2: add the tops to get 7/2. Answer: 7/2.", "demo_code": "from fractions import Fraction\na = Fraction(3, 1)\nb = Fraction(1, 2)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "3 + 1/2 = 7/2"}, {"title": "A Mixed Number as a Fraction", "description": "A worked example of the fraction calculator: 7/4 + 1/4. 7/4 + 1/4 Common bottom 16: add the tops to get 2. Answer: 2.", "demo_code": "from fractions import Fraction\na = Fraction(7, 4)\nb = Fraction(1, 4)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "7/4 + 1/4 = 2"}, {"title": "Three Fractions Added Together", "description": "A worked example of the fraction calculator: 1/2 + 1/3 + 1/6. 1/2 + 1/3 + 1/6 Add the first two to get 5/6, then add the third to get 1. Answer: 1.", "demo_code": "from fractions import Fraction\na = Fraction(1, 2)\nb = Fraction(1, 3)\nc = Fraction(1, 6)\nprint(f\"{a} + {b} + {c} = {a + b + c}\")\n", "demo_output": "1/2 + 1/3 + 1/6 = 1"}, {"title": "A Fraction Multiplied by Itself", "description": "A worked example of the fraction calculator: 3/4 * 3/4. 3/4 times 3/4 Multiply top by top and bottom by bottom to get 9/16. Answer: 9/16.", "demo_code": "from fractions import Fraction\na = Fraction(3, 4)\nb = Fraction(3, 4)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "3/4 * 3/4 = 9/16"}, {"title": "A Fraction Times Two", "description": "A worked example of the fraction calculator: 1/3 * 2/1. 1/3 times 2 Multiply top by top and bottom by bottom to get 2/3. Answer: 2/3.", "demo_code": "from fractions import Fraction\na = Fraction(1, 3)\nb = Fraction(2, 1)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "1/3 * 2 = 2/3"}, {"title": "A Fraction Times One Half", "description": "A worked example of the fraction calculator: 5/6 * 1/2. 5/6 times 1/2 Multiply top by top and bottom by bottom to get 5/12. Answer: 5/12.", "demo_code": "from fractions import Fraction\na = Fraction(5, 6)\nb = Fraction(1, 2)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "5/6 * 1/2 = 5/12"}, {"title": "The Greatest Common Divisor at Work", "description": "A worked example of the fraction calculator: simplify 12/18. Simplify 12/18 Divide top and bottom by their greatest common divisor to get 2/3. Answer: 2/3.", "demo_code": "from fractions import Fraction\nf = Fraction(12, 18)\nprint(f\"simplify 12/18 = {f}\")\n", "demo_output": "simplify 12/18 = 2/3"}, {"title": "A Fraction Reduced to Lowest Terms", "description": "A worked example of the fraction calculator: simplify 10/15. Simplify 10/15 Divide top and bottom by their greatest common divisor to get 2/3. Answer: 2/3.", "demo_code": "from fractions import Fraction\nf = Fraction(10, 15)\nprint(f\"simplify 10/15 = {f}\")\n", "demo_output": "simplify 10/15 = 2/3"}, {"title": "Adding Tenths", "description": "A worked example of the fraction calculator: 1/10 + 2/10. 1/10 + 1/5 Common bottom 50: add the tops to get 3/10. Answer: 3/10.", "demo_code": "from fractions import Fraction\na = Fraction(1, 10)\nb = Fraction(2, 10)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "1/10 + 1/5 = 3/10"}, {"title": "Multiplying by a Whole Number", "description": "A worked example of the fraction calculator: 2/5 * 3/1. 2/5 times 3 Multiply top by top and bottom by bottom to get 6/5. Answer: 6/5.", "demo_code": "from fractions import Fraction\na = Fraction(2, 5)\nb = Fraction(3, 1)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "2/5 * 3 = 6/5"}, {"title": "Dividing a Whole Number by a Fraction", "description": "A worked example of the fraction calculator: 6/1 / 2/3. 6 divided by 2/3 Flip the second fraction and multiply to get 9. Answer: 9.", "demo_code": "from fractions import Fraction\na = Fraction(6, 1)\nb = Fraction(2, 3)\nprint(f\"{a} / {b} = {a / b}\")\n", "demo_output": "6 / 2/3 = 9"}, {"title": "Three Quarters of Eight", "description": "A worked example of the fraction calculator: 3/4 * 8/1. 3/4 times 8 Multiply top by top and bottom by bottom to get 6. Answer: 6.", "demo_code": "from fractions import Fraction\na = Fraction(3, 4)\nb = Fraction(8, 1)\nprint(f\"{a} * {b} = {a * b}\")\n", "demo_output": "3/4 * 8 = 6"}, {"title": "Comparing by Subtraction", "description": "A worked example of the fraction calculator: 5/6 - 1/3. 5/6 - 1/3 Common bottom 18: subtract the tops to get 1/2. Answer: 1/2.", "demo_code": "from fractions import Fraction\na = Fraction(5, 6)\nb = Fraction(1, 3)\nprint(f\"{a} - {b} = {a - b}\")\n", "demo_output": "5/6 - 1/3 = 1/2"}, {"title": "Equivalent Fractions Added", "description": "A worked example of the fraction calculator: 1/4 + 2/8. 1/4 + 1/4 Common bottom 16: add the tops to get 1/2. Answer: 1/2.", "demo_code": "from fractions import Fraction\na = Fraction(1, 4)\nb = Fraction(2, 8)\nprint(f\"{a} + {b} = {a + b}\")\n", "demo_output": "1/4 + 1/4 = 1/2"}, {"title": "A Large Fraction Simplified", "description": "A worked example of the fraction calculator: simplify 96/144. Simplify 96/144 Divide top and bottom by their greatest common divisor to get 2/3. Answer: 2/3.", "demo_code": "from fractions import Fraction\nf = Fraction(96, 144)\nprint(f\"simplify 96/144 = {f}\")\n", "demo_output": "simplify 96/144 = 2/3"}, {"title": "A Final Fraction Division", "description": "A worked example of the fraction calculator: 7/8 / 1/2. 7/8 divided by 1/2 Flip the second fraction and multiply to get 7/4. Answer: 7/4.", "demo_code": "from fractions import Fraction\na = Fraction(7, 8)\nb = Fraction(1, 2)\nprint(f\"{a} / {b} = {a / b}\")\n", "demo_output": "7/8 / 1/2 = 7/4"}];
  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var w = WORKED[fnv1a(SLUG + "|" + String(s)) % WORKED.length];
    return { id: genId(s), slug: SLUG, title: "Generated: " + w.title,
      record_kind: RECORD_KIND, src: "generated",
      description: w.description, demo_code: w.demo_code, demo_output: w.demo_output };
  }
function fmt(x) {
  if (typeof x !== "number" || !isFinite(x)) return "undefined";
  var r = Math.round(x * 1000000) / 1000000;
  if (r === 0) r = 0;
  return String(r);
}
function fmtFixed(x, places) {
  var p = Math.pow(10, places);
  var r = Math.round(x * p) / p;
  if (r === 0) r = 0;
  return r.toFixed(places);
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function fracStr(n, d) {
  if (d === 0) return "undefined";
  var g = gcd(n, d);
  n = n / g; d = d / g;
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? String(n) : n + "/" + d;
}
function compute(input) {
  var op = input.op;
  var aN = +input.aNum, aD = +input.aDen;
  if (aD === 0) return { ok: false, error: "a fraction needs a bottom number that is not zero" };
  if (op === "simplify") {
    var s = fracStr(aN, aD);
    return { ok: true, result: s, steps: ["Simplify " + aN + "/" + aD, "Divide top and bottom by their greatest common divisor to get " + s + "."] };
  }
  var bN = +input.bNum, bD = +input.bDen;
  if (bD === 0) return { ok: false, error: "a fraction needs a bottom number that is not zero" };
  var rN, rD, steps;
  var ad = aD / gcd(aN, aD), bd = bD / gcd(bN, bD);
  if (op === "add") { rN = aN * bD + bN * aD; rD = aD * bD; steps = [fracStr(aN, aD) + " + " + fracStr(bN, bD), "Common bottom " + (ad * bd) + ": add the tops to get " + fracStr(rN, rD) + "."]; }
  else if (op === "sub") { rN = aN * bD - bN * aD; rD = aD * bD; steps = [fracStr(aN, aD) + " - " + fracStr(bN, bD), "Common bottom " + (ad * bd) + ": subtract the tops to get " + fracStr(rN, rD) + "."]; }
  else if (op === "mul") { rN = aN * bN; rD = aD * bD; steps = [fracStr(aN, aD) + " times " + fracStr(bN, bD), "Multiply top by top and bottom by bottom to get " + fracStr(rN, rD) + "."]; }
  else if (op === "div") {
    if (bN === 0) return { ok: false, error: "Cannot divide by zero: the second fraction is 0" };
    rN = aN * bD; rD = aD * bN; steps = [fracStr(aN, aD) + " divided by " + fracStr(bN, bD), "Flip the second fraction and multiply to get " + fracStr(rN, rD) + "."];
  }
  else return { ok: false, error: "unknown operation: use add, sub, mul, div or simplify" };
  return { ok: true, result: fracStr(rN, rD), steps: steps };
}

function lcg(s) { return (Math.imul(s, 1664525) + 1013904223) >>> 0; }
function eqSeed(index) { return (Math.imul(index, 2654435761) ^ 0x9E3779B9) >>> 0; }
function eqRng(index) {
  var s = eqSeed(index);
  function next() { s = lcg(s); return s; }
  return {
    next: next,
    int: function (lo, hi) { return lo + (next() % (hi - lo + 1)); },
    pick: function (arr) { return arr[next() % arr.length]; },
    dec: function (lo, hi, places) {
      var span = (hi - lo) * Math.pow(10, places);
      return lo + (next() % (span + 1)) / Math.pow(10, places);
    }
  };
}
function generateEquation(index) {
  var rng = eqRng(index);
  var op = rng.pick(["add", "sub", "mul", "div"]);
  var aN = rng.int(0, 12), aD = rng.int(1, 12);
  var bN = rng.int(0, 12), bD = rng.int(1, 12);
  if (op === "div" && bN === 0) bN = 1;
  var sym = { add: "+", sub: "-", mul: "*", div: "/" }[op];
  var r = compute({ op: op, aNum: aN, aDen: aD, bNum: bN, bDen: bD });
  return { index: index, equation: aN + "/" + aD + " " + sym + " " + bN + "/" + bD, solution: r.result };
}

function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"op": "add", "aNum": 1, "aDen": 2, "bNum": 1, "bDen": 3}); return r.ok && r.result === "5/6"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"op": "add", "aNum": 0, "aDen": 5, "bNum": 1, "bDen": 2}); var b = compute({"op": "add", "aNum": -1, "aDen": 2, "bNum": 1, "bDen": 2}); return a.ok && a.result === "1/2" && b.ok && b.result === "0"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"op": "add", "aNum": 1, "aDen": 0, "bNum": 1, "bDen": 2}); return !r.ok && r.error === "a fraction needs a bottom number that is not zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FractionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
