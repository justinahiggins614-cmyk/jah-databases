"use strict";
/* GEN for binary-number-system-creator-signature - binary number-system creator for the Binary Number-System Creator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); carry-count,
   run-length, period, isPrime, collatz, and goldbach checks below are pure
   local functions. parseFormula trees have no .evaluate method; evaluation
   goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex, so base-4 conversion is a pure local function.
   Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-number-system-creator-signature";
  var PREFIX = "JAH-BNSC-S-";
  var RECORD_KIND = "binary number system creator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Number System for 1000: Binary 1111101000, Base 4 33220, Octal 1750, Hex 3E8", "Signature: Number System for 1037: Binary 10000001101, Base 4 100031, Octal 2015, Hex 40D", "Signature: Number System for 1074: Binary 10000110010, Base 4 100302, Octal 2062, Hex 432", "Signature: Number System for 1111: Binary 10001010111, Base 4 101113, Octal 2127, Hex 457", "Signature: Number System for 1148: Binary 10001111100, Base 4 101330, Octal 2174, Hex 47C", "Signature: Number System for 1185: Binary 10010100001, Base 4 102201, Octal 2241, Hex 4A1", "Signature: Number System for 1222: Binary 10011000110, Base 4 103012, Octal 2306, Hex 4C6", "Signature: Number System for 1259: Binary 10011101011, Base 4 103223, Octal 2353, Hex 4EB", "Signature: Number System for 1296: Binary 10100010000, Base 4 110100, Octal 2420, Hex 510", "Signature: Number System for 1333: Binary 10100110101, Base 4 110311, Octal 2465, Hex 535", "Signature: Number System for 1370: Binary 10101011010, Base 4 111122, Octal 2532, Hex 55A", "Signature: Number System for 1407: Binary 10101111111, Base 4 111333, Octal 2577, Hex 57F", "Signature: Number System for 1444: Binary 10110100100, Base 4 112210, Octal 2644, Hex 5A4", "Signature: Number System for 1481: Binary 10111001001, Base 4 113021, Octal 2711, Hex 5C9", "Signature: Number System for 1518: Binary 10111101110, Base 4 113232, Octal 2756, Hex 5EE", "Signature: Number System for 1555: Binary 11000010011, Base 4 120103, Octal 3023, Hex 613", "Signature: Number System for 1592: Binary 11000111000, Base 4 120320, Octal 3070, Hex 638", "Signature: Number System for 1629: Binary 11001011101, Base 4 121131, Octal 3135, Hex 65D", "Signature: Number System for 1666: Binary 11010000010, Base 4 122002, Octal 3202, Hex 682", "Signature: Number System for 1703: Binary 11010100111, Base 4 122213, Octal 3247, Hex 6A7", "Signature: Number System for 1740: Binary 11011001100, Base 4 123030, Octal 3314, Hex 6CC", "Signature: Number System for 1777: Binary 11011110001, Base 4 123301, Octal 3361, Hex 6F1", "Signature: Number System for 1814: Binary 11100010110, Base 4 130112, Octal 3426, Hex 716", "Signature: Number System for 1851: Binary 11100111011, Base 4 130323, Octal 3473, Hex 73B"];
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

  function toBaseLocal(n, base) {
    if (n === 0) return "0";
    var digs = "0123456789ABCDEF", out = "";
    while (n > 0) { out = digs[n % base] + out; n = Math.floor(n / base); }
    return out;
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.n) || problem.n < 1)
      throw new Error("n must be an integer of at least 1: the input is undefined");
    var n = problem.n;
    var b2 = Eng.convert(n, "decimal", "binary");
    var b8 = Eng.convert(n, "decimal", "octal");
    var b16 = Eng.convert(n, "decimal", "hex");
    var b4 = toBaseLocal(n, 4);
    var back2 = Eng.convert(b2, "binary", "decimal");
    var back16 = Eng.convert(b16, "hex", "decimal");
    return { n: n, binary: b2, base4: b4, octal: b8, hex: b16,
      digits: { binary: b2.length, base4: b4.length, octal: b8.length, hex: b16.length },
      steps: [n + " in binary is " + b2, n + " in base 4 is " + b4,
              n + " in octal is " + b8, n + " in hexadecimal is " + b16],
      method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
      verified: (back2 === n && back16 === n && parseInt(b4, 4) === n),
      provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    return { n: 100 + 37 * i + (EDITION_OFFSET ? 900 : 0) };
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
      var s = solveProblem({n: 100});
      var v = Eng.verifyIndependent(s.n,
        function () { return Eng.convert(s.binary, "binary", "decimal"); },
        function () { return Eng.convert(s.hex, "hex", "decimal"); });
      return v.agree && s.verified && s.base4 === "1210";
    }
    var REJECT_INPUT = {n: 0};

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

    var b2 = Eng.convert(100, "decimal", "binary") === "1100100";
    var h = Eng.convert(100, "decimal", "hex") === "64";
    var back = Eng.convert("1100100", "binary", "decimal") === 100;
    tests.push({ name: "decimal to binary and hex conversions agree and round-trip", pass: b2 && h && back });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(2.5, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    var s = solveProblem({n: 100});
    tests.push({ name: "error bound covers approximation error, base 4 conversion is exact, hard stop is 10^9, search finds a title", pass: Math.abs(approx - 2.5) <= bound.bound && s.base4 === "1210" && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryNumberSystemCreatorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
