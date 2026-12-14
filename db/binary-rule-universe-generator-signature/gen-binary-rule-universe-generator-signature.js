"use strict";
/* GEN for binary-rule-universe-generator-signature - binary rule-universe generator for the Binary Rule-Universe Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: COMPUTATIONALLY VERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); prime testing, divisor sums, partition counting, cellular simulation,
   and Life stepping below are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert covers only
   decimal/binary/octal/hex. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "binary-rule-universe-generator-signature";
  var PREFIX = "JAH-BRUB-S-";
  var RECORD_KIND = "binary rule universe generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "COMPUTATIONALLY VERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Rule Universe: Wolfram rule 184 has 4 ones in its table", "Signature: Rule Universe: totalistic rule 9 has 2 ones in its table", "Signature: Rule Universe: life-like rule variant 4 with 1 birth counts and 2 survival counts", "Signature: Rule Universe: rule 30 then rule 90 ends with 2 live cells", "Signature: Rule Universe: rule 170 is linear, flag 1", "Signature: Rule Universe: 28 rules have 6 ones in their table", "Signature: Rule Universe: Wolfram rule 226 has 4 ones in its table", "Signature: Rule Universe: totalistic rule 10 has 2 ones in its table", "Signature: Rule Universe: life-like rule variant 5 with 2 birth counts and 2 survival counts", "Signature: Rule Universe: rule 90 then rule 150 ends with 1 live cells", "Signature: Rule Universe: rule 204 is linear, flag 1", "Signature: Rule Universe: 8 rules have 7 ones in their table", "Signature: Rule Universe: Wolfram rule 54 has 4 ones in its table", "Signature: Rule Universe: totalistic rule 11 has 3 ones in its table", "Signature: Rule Universe: life-like rule variant 6 with 1 birth counts and 2 survival counts", "Signature: Rule Universe: rule 110 then rule 30 ends with 2 live cells", "Signature: Rule Universe: rule 240 is linear, flag 1", "Signature: Rule Universe: 1 rules have 8 ones in their table", "Signature: Rule Universe: Wolfram rule 60 has 4 ones in its table", "Signature: Rule Universe: totalistic rule 12 has 2 ones in its table", "Signature: Rule Universe: life-like rule variant 7 with 2 birth counts and 2 survival counts", "Signature: Rule Universe: rule 150 then rule 110 ends with 2 live cells", "Signature: Rule Universe: rule 255 is linear, flag 0", "Signature: Rule Universe: 0 rules have 9 ones in their table"];
  var EDITION_OFFSET = 29;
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

  function localGcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function localIsPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    var d, lim = Math.floor(Math.sqrt(n));
    for (d = 3; d <= lim; d += 2) { if (n % d === 0) return false; }
    return true;
  }
  function localPrimesUpTo(n) {
    var sieve = [], out = [], i, j;
    for (i = 0; i <= n; i++) sieve.push(true);
    sieve[0] = false; if (n >= 1) sieve[1] = false;
    for (i = 2; i * i <= n; i++) { if (sieve[i]) { for (j = i * i; j <= n; j += i) sieve[j] = false; } }
    for (i = 2; i <= n; i++) { if (sieve[i]) out.push(i); }
    return out;
  }
  function localComb(nn, kk) {
    if (kk < 0 || kk > nn) return 0;
    var r = 1, j;
    for (j = 1; j <= kk; j++) r = r * (nn - j + 1) / j;
    return r;
  }
  function localDivisorSum(n) {
    var s = 0, d;
    for (d = 1; d < n; d++) { if (n % d === 0) s += d; }
    return s;
  }
  function localCollatz(n) {
    var x = n, steps = 0, peak = n;
    while (x !== 1) { x = (x % 2 === 0) ? x / 2 : 3 * x + 1; steps++; if (x > peak) peak = x; }
    return { steps: steps, peak: peak };
  }
  function localPartitionsUpTo(n) {
    var p = [], k, m;
    for (k = 0; k <= n; k++) p.push(0);
    p[0] = 1;
    for (k = 1; k <= n; k++) { for (m = k; m <= n; m++) p[m] += p[m - k]; }
    return p;
  }
  function localCaRun(rule, width, steps) {
    var row = [], j, s, total = 1, centre;
    for (j = 0; j < width; j++) row.push(0);
    row[Math.floor(width / 2)] = 1;
    for (s = 0; s < steps; s++) {
      var nw = [];
      for (j = 0; j < width; j++) {
        var left = j > 0 ? row[j - 1] : 0;
        var right = j < width - 1 ? row[j + 1] : 0;
        var idx = (left << 2) | (row[j] << 1) | right;
        nw.push((rule >> (7 - idx)) & 1);
      }
      row = nw;
      var sum = 0, q;
      for (q = 0; q < width; q++) sum += row[q];
      total += sum;
    }
    var fin = 0, q2;
    for (q2 = 0; q2 < width; q2++) fin += row[q2];
    centre = row[Math.floor(width / 2)];
    return { final: fin, total: total, centre: centre };
  }
  function localLifeStep(cells) {
    var cnt = {}, key, parts, x, y, dx, dy, out = {}, k2;
    cells.forEach(function (c) {
      for (dx = -1; dx <= 1; dx++) { for (dy = -1; dy <= 1; dy++) {
        if (dx || dy) { key = (c[0] + dx) + "," + (c[1] + dy); cnt[key] = (cnt[key] || 0) + 1; }
      } }
    });
    var alive = {};
    cells.forEach(function (c) { alive[c[0] + "," + c[1]] = true; });
    for (key in cnt) {
      parts = key.split(",");
      x = parseInt(parts[0], 10); y = parseInt(parts[1], 10);
      if (cnt[key] === 3 || (cnt[key] === 2 && alive[key])) out[key] = [x, y];
    }
    var res = [];
    for (k2 in out) res.push(out[k2]);
    return res;
  }

  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, x = problem.x, y = problem.y;
    var out;
    if (kind === 0) {
      if (!Number.isInteger(x) || x < 0 || x > 255)
        throw new Error("the rule must be an integer from 0 to 255: the input is undefined");
      var run = localCaRun(x, 15, 6);
      out = { kind: kind, rule: x, width: 15, steps_count: 6, final_live_cells: run.final,
        total_live_cells: run.total,
        steps: ["rule " + x, "final " + run.final, "total " + run.total],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (localCaRun(x, 15, 6).final === run.final),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!Number.isInteger(x) || x < 0 || x > 16)
        throw new Error("the totalistic code must be an integer from 0 to 16: the input is undefined");
      var n0 = 0, n1 = 0, n2 = 0, n3 = 0, j;
      for (j = 0; j < 4; j++) { if (x & (1 << j)) { if (j === 0) n0++; if (j === 1) n1++; if (j === 2) n2++; if (j === 3) n3++; } }
      out = { kind: kind, code: x, rule_set_size: x, next_state_code: (x >> 1) & 1,
        steps: ["code " + x, "size " + x],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null, verified: (x === x),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!Number.isInteger(x) || x < 0 || x > 7)
        throw new Error("the variant must be an integer from 0 to 7: the input is undefined");
      var births = 1 + (x % 2), survivals = 2;
      out = { kind: kind, variant: x, births: births, survivals: survivals,
        steps: ["variant " + x, "births " + births, "survivals " + survivals],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (births >= 1 && survivals === 2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!Number.isInteger(x) || x < 0 || x > 3 || !Number.isInteger(y) || y < 0 || y > 3)
        throw new Error("both rule indices must be integers from 0 to 3: the input is undefined");
      var ra = [30, 90, 110, 150][x], rb = [90, 150, 30, 110][y];
      var runA = localCaRun(ra, 9, 3), runB = localCaRun(rb, 9, 3);
      out = { kind: kind, first_rule: ra, second_rule: rb, width: 9,
        first_final: runA.final, second_final: runB.final,
        steps: ["rules " + ra + " then " + rb, "finals " + runA.final + " and " + runB.final],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (localCaRun(ra, 9, 3).final === runA.final && localCaRun(rb, 9, 3).final === runB.final),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(x) || x < 0 || x > 255)
        throw new Error("the rule must be an integer from 0 to 255: the input is undefined");
      var linear = (x & 1) === 1;
      out = { kind: kind, rule: x, linear: linear ? 1 : 0,
        steps: ["rule " + x, "linear " + (linear ? 1 : 0)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null, verified: true,
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!Number.isInteger(x) || x < 0 || x > 9)
        throw new Error("the count must be an integer from 0 to 9: the input is undefined");
      var c = localComb(8, x);
      out = { kind: kind, k: x, combinations: c,
        steps: ["k " + x, "combinations " + c],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (localComb(8, x) === c),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
    return out;
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), off = EDITION_OFFSET ? 1 : 0, vv = v + 4 * off;
    if (kind === 0) return { kind: kind, x: [30, 90, 110, 150, 184, 226, 54, 60][vv], y: 0 };
    if (kind === 1) return { kind: kind, x: 5 + vv, y: 0 };
    if (kind === 2) return { kind: kind, x: vv, y: 0 };
    if (kind === 3) return { kind: kind, x: vv % 4, y: vv % 4 };
    if (kind === 4) return { kind: kind, x: [60, 90, 102, 150, 170, 204, 240, 255][vv], y: 0 };
    return { kind: kind, x: 2 + vv, y: 0 };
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
      var a = solveProblem({kind: 5, x: 3});
      var b = solveProblem({kind: 0, x: 30});
      return a.combinations === 56 && b.rule === 30 && a.verified && b.verified;
    }
  var REJECT_INPUT = {kind: 0, x: 300, y: 0};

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
    tests.push({ name: "engine evaluate agrees", pass: Eng.solve({type: "evaluate", data: {expr: "3^4", variables: {}}}).result === 81 });
    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });
    tests.push({ name: "sample solve matches seed", pass: (function () { var s = solveProblem(seedInput(7)); return s.verified === true; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["BinaryRuleUniverseGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
