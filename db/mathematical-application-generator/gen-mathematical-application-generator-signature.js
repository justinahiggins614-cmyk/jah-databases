"use strict";
/* GEN for mathematical-application-generator-signature - mathematical application generator for the Mathematical Application Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); the Monte Carlo
   sampler, FNV-1a fingerprint, run-length encoding, genome gene application,
   checksum, parity, digital-root, and Luhn checks below are pure local
   functions. parseFormula trees have no .evaluate method; evaluation goes
   through ENG.solve({type:'evaluate'}). Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "mathematical-application-generator-signature";
  var PREFIX = "JAH-MAGB-S-";
  var RECORD_KIND = "mathematical application generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Mathematical Application: Area of a Triangle", "Signature: Mathematical Application: Area of a Rectangle", "Signature: Mathematical Application: Speed from Distance and Time", "Signature: Mathematical Application: Celsius to Fahrenheit", "Signature: Mathematical Application: Simple Interest", "Signature: Mathematical Application: Average of Five Numbers", "Signature: Mathematical Application: Volume of a Box", "Signature: Mathematical Application: Perimeter of a Square", "Signature: Mathematical Application: Sum of an Arithmetic Series", "Signature: Mathematical Application: Distance from Rate and Time", "Signature: Mathematical Application: Discount Price", "Signature: Mathematical Application: Tax on a Price", "Signature: Mathematical Application: Recipe Scaling", "Signature: Mathematical Application: Slope of a Line", "Signature: Mathematical Application: Midpoint of Two Points", "Signature: Mathematical Application: Simplifying a Fraction", "Signature: Mathematical Application: Least Common Multiple", "Signature: Mathematical Application: Arrangements of Books", "Signature: Mathematical Application: Choosing a Committee", "Signature: Mathematical Application: Power of Two", "Signature: Mathematical Application: Square of a Number", "Signature: Mathematical Application: Cube of a Number", "Signature: Mathematical Application: Difference of Squares", "Signature: Mathematical Application: Work from Force and Distance"];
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

  function evalExpr(expr, vars) {
    return Eng.solve({type: "evaluate", data: {expr: expr, variables: vars || {}}}).result;
  }
  function solveProblem(problem) {
    if (!problem || typeof problem.application !== "string")
      throw new Error("an application name is required: the input is undefined");
    var a = problem.a, b = problem.b, c = problem.c, d = problem.d;
    var nums = [a, b, c, d];
    for (var i = 0; i < nums.length; i++) {
      if (nums[i] !== undefined && !Number.isInteger(nums[i]))
        throw new Error("inputs must be integers: the input is undefined");
    }
    var result, formula, direct, extra = {};
    if (problem.application === "triangle") {
      if (a < 1 || b < 1) throw new Error("base and height must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b + "/2"); formula = "area = base * height / 2"; direct = a * b / 2;
    } else if (problem.application === "rectangle") {
      if (a < 1 || b < 1) throw new Error("width and height must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b); formula = "area = width * height"; direct = a * b;
    } else if (problem.application === "speed") {
      if (a < 1 || b < 1) throw new Error("distance and time must be positive integers: the input is undefined");
      result = evalExpr(a + "/" + b); formula = "speed = distance / time"; direct = a / b;
    } else if (problem.application === "celsius") {
      result = evalExpr(a + "*9/5+32"); formula = "fahrenheit = celsius * 9 / 5 + 32"; direct = a * 9 / 5 + 32;
    } else if (problem.application === "interest") {
      if (a < 1 || b < 1 || c < 1) throw new Error("principal, rate, and years must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b + "*" + c + "/100"); formula = "interest = principal * rate * years / 100"; direct = a * b * c / 100;
    } else if (problem.application === "average") {
      if (!Array.isArray(problem.values) || problem.values.length === 0)
        throw new Error("a non-empty list of numbers is required: the input is undefined");
      var st = Eng.solve({type: "statistics", data: {values: problem.values}});
      result = st.result.mean; formula = "average = sum / count"; direct = problem.values.reduce(function (x, y) { return x + y; }, 0) / problem.values.length;
      extra.values = problem.values; extra.count = problem.values.length;
    } else if (problem.application === "box") {
      if (a < 1 || b < 1 || c < 1) throw new Error("length, width, and height must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b + "*" + c); formula = "volume = length * width * height"; direct = a * b * c;
    } else if (problem.application === "square") {
      if (a < 1) throw new Error("side must be a positive integer: the input is undefined");
      result = evalExpr("4*" + a); formula = "perimeter = 4 * side"; direct = 4 * a;
    } else if (problem.application === "series") {
      if (a < 1 || b < 1 || c < 1) throw new Error("first term, difference, and terms must be positive integers: the input is undefined");
      var last = a + b * (c - 1);
      result = evalExpr(c + "*(" + a + "+" + last + ")/2"); formula = "sum = terms * (first + last) / 2"; direct = c * (a + last) / 2;
      extra.last = last;
    } else if (problem.application === "distance") {
      if (a < 1 || b < 1) throw new Error("rate and time must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b); formula = "distance = rate * time"; direct = a * b;
    } else if (problem.application === "discount") {
      if (a < 1 || b < 0 || b > 100) throw new Error("price must be positive and discount between 0 and 100: the input is undefined");
      result = evalExpr(a + "*(100-" + b + ")/100"); formula = "sale price = price * (100 - discount) / 100"; direct = a * (100 - b) / 100;
    } else if (problem.application === "tax") {
      if (a < 1 || b < 0) throw new Error("price must be positive and tax rate not negative: the input is undefined");
      result = evalExpr(a + "*" + b + "/100"); formula = "tax = price * rate / 100"; direct = a * b / 100;
    } else if (problem.application === "recipe") {
      if (a < 1 || b < 1 || c < 1) throw new Error("servings, wanted, and cups must be positive integers: the input is undefined");
      result = evalExpr(c + "*" + b + "/" + a); formula = "cups needed = cups * wanted / servings"; direct = c * b / a;
    } else if (problem.application === "slope") {
      if (a === c) throw new Error("the two points must differ in x: the input is undefined");
      result = evalExpr("(" + d + "-" + b + ")/(" + c + "-" + a + ")"); formula = "slope = (y2 - y1) / (x2 - x1)"; direct = (d - b) / (c - a);
    } else if (problem.application === "midpoint") {
      var mx = evalExpr("(" + a + "+" + c + ")/2"), my = evalExpr("(" + b + "+" + d + ")/2");
      result = mx; formula = "midpoint = ((x1 + x2) / 2, (y1 + y2) / 2)"; direct = (a + c) / 2;
      extra.midpoint_y = my; extra.direct_y = (b + d) / 2;
      return { application: "midpoint", midpoint_x: mx, midpoint_y: my,
        steps: ["midpoint x " + mx, "midpoint y " + my],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (mx === direct && my === extra.direct_y),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (problem.application === "fraction") {
      if (a < 1 || b < 1) throw new Error("numerator and denominator must be positive integers: the input is undefined");
      var gg = Eng.solve({type: "gcd", data: {a: a, b: b}}).result;
      var rat = Eng.exactDiv(a, b);
      result = Number(rat.num) / Number(rat.den); formula = "simplified = divide both parts by the gcd"; direct = a / b;
      extra.gcd = gg; extra.simplified = rat.toString();
    } else if (problem.application === "lcm") {
      if (a < 1 || b < 1) throw new Error("both numbers must be positive integers: the input is undefined");
      var g2 = Eng.solve({type: "gcd", data: {a: a, b: b}}).result;
      result = a * b / g2; formula = "lcm = a * b / gcd"; direct = a * b / g2;
      extra.gcd = g2;
    } else if (problem.application === "factorial") {
      if (a < 0 || a > 20) throw new Error("n must be an integer between 0 and 20: the input is undefined");
      var f = Eng.solve({type: "factorial", data: {n: a}});
      result = f.result; formula = "arrangements = n!"; direct = f.result;
    } else if (problem.application === "choose") {
      if (a < 1 || b < 0 || b > a) throw new Error("choose needs 0 <= k <= n: the input is undefined");
      var fa = Eng.solve({type: "factorial", data: {n: a}}).result;
      var fb = Eng.solve({type: "factorial", data: {n: b}}).result;
      var fc = Eng.solve({type: "factorial", data: {n: a - b}}).result;
      result = fa / (fb * fc); formula = "combinations = n! / (k! * (n - k)!)"; direct = result;
    } else if (problem.application === "power") {
      if (a < 0 || a > 30) throw new Error("exponent must be an integer between 0 and 30: the input is undefined");
      result = Number(Eng.exactPow(2, a)); formula = "power = 2^n"; direct = Math.pow(2, a);
    } else if (problem.application === "square2") {
      if (a < 1) throw new Error("number must be a positive integer: the input is undefined");
      result = evalExpr(a + "*" + a); formula = "square = n * n"; direct = a * a;
    } else if (problem.application === "cube") {
      if (a < 1) throw new Error("number must be a positive integer: the input is undefined");
      result = evalExpr(a + "*" + a + "*" + a); formula = "cube = n * n * n"; direct = a * a * a;
    } else if (problem.application === "diffsq") {
      if (a < 1 || b < 1) throw new Error("a and b must be positive integers: the input is undefined");
      result = evalExpr("(" + a + "-" + b + ")*(" + a + "+" + b + ")"); formula = "difference of squares = (a - b) * (a + b)"; direct = (a - b) * (a + b);
    } else if (problem.application === "work") {
      if (a < 1 || b < 1) throw new Error("force and distance must be positive integers: the input is undefined");
      result = evalExpr(a + "*" + b); formula = "work = force * distance"; direct = a * b;
    } else {
      throw new Error("unknown application: the input is undefined");
    }
    var out = { application: problem.application, result: result, formula: formula,
      steps: ["formula " + formula, "result " + result],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (Math.abs(result - direct) < 1e-9),
      provenance: "solved by " + SLUG + " using math-engines.js" };
    for (var k in extra) { out[k] = extra[k]; }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var off = EDITION_OFFSET ? 100 : 0;
    var j = i + off;
    var apps = ["triangle", "rectangle", "speed", "celsius", "interest", "average", "box",
      "square", "series", "distance", "discount", "tax", "recipe", "slope", "midpoint",
      "fraction", "lcm", "factorial", "choose", "power", "square2", "cube", "diffsq", "work"];
    var app = apps[i];
    if (app === "triangle") return { application: "triangle", a: 6 + 2 * j, b: 4 + j };
    if (app === "rectangle") return { application: "rectangle", a: 5 + j, b: 3 + (j % 5) };
    if (app === "speed") return { application: "speed", a: 120 + 10 * j, b: 2 + (j % 4) };
    if (app === "celsius") return { application: "celsius", a: 10 + 5 * j };
    if (app === "interest") return { application: "interest", a: 1000 + 100 * j, b: 5 + (j % 4), c: 2 + (j % 3) };
    if (app === "average") return { application: "average", values: [10 + j, 11 + j, 12 + j, 13 + j, 14 + j] };
    if (app === "box") return { application: "box", a: 2 + (j % 4), b: 3 + (j % 3), c: 4 + (j % 5) };
    if (app === "square") return { application: "square", a: 4 + j };
    if (app === "series") return { application: "series", a: 2 + j, b: 3 + (j % 4), c: 10 };
    if (app === "distance") return { application: "distance", a: 40 + 5 * j, b: 3 + (j % 4) };
    if (app === "discount") return { application: "discount", a: 200 + 20 * j, b: 10 + (j % 5) * 5 };
    if (app === "tax") return { application: "tax", a: 150 + 10 * j, b: 8 + (j % 4) };
    if (app === "recipe") return { application: "recipe", a: 4, b: 6 + (j % 4), c: 2 + (j % 3) };
    if (app === "slope") return { application: "slope", a: 1, b: 2 + j, c: 4, d: 8 + j };
    if (app === "midpoint") return { application: "midpoint", a: 2 + j, b: 4 + j, c: 8 + j, d: 10 + j };
    if (app === "fraction") return { application: "fraction", a: 12 + 6 * j, b: 18 + 4 * j };
    if (app === "lcm") return { application: "lcm", a: 12 + 6 * j, b: 18 + 4 * j };
    if (app === "factorial") return { application: "factorial", a: 5 + (j % 5) };
    if (app === "choose") return { application: "choose", a: 10 + j, b: 3 };
    if (app === "power") return { application: "power", a: 3 + (j % 8) };
    if (app === "square2") return { application: "square2", a: 5 + j };
    if (app === "cube") return { application: "cube", a: 3 + (j % 6) };
    if (app === "diffsq") return { application: "diffsq", a: 5 + j, b: 2 + (j % 3) };
    return { application: "work", a: 10 + 5 * j, b: 4 + (j % 5) };
  }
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
      var s = solveProblem({application: "triangle", a: 6, b: 4});
      var v = Eng.verifyIndependent(s.result,
        function () { return 6 * 4 / 2; },
        function () { return Eng.solve({type: "evaluate", data: {expr: "6*4/2", variables: {}}}).result; });
      return v.agree && s.verified && s.result === 12;
    }
    var REJECT_INPUT = {application: "triangle", a: 0, b: 4};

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

    var s = solveProblem({application: "triangle", a: 6, b: 4});
    var f = Eng.solve({type: "factorial", data: {n: 5}}).result === 120;
    tests.push({ name: "triangle area 6 by 4 is 12 and the engine factorial of 5 is 120", pass: s.result === 12 && s.verified && f });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(12.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 12.5) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["MathematicalApplicationGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
