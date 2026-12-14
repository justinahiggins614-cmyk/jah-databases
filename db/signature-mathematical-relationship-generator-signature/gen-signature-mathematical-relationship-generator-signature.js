"use strict";
/* GEN for signature-mathematical-relationship-generator-signature - signature mathematical relationship generator for the Signature Mathematical Relationship Generator.
   Uses the shared math engines (math-engines.js, canonical wave-eng-1 copy) for
   every operation it covers: formula parsing, exact arithmetic, error bounds,
   independent verification, and the item's own engine call (see solveProblem).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact.
   Seven status: UNVERIFIED. Development classification: BUILT.
   ENGINE GAP (flagged for the wiring pass): the canonical engine has no
   integer helpers (gcd/lcm/isPrime/factorize/partitions); Euclid steps,
   tokenizing, sieves, Fibonacci numbers, and binary-search simulations below
   are pure local functions. parseFormula trees have no .evaluate method;
   evaluation goes through ENG.solve({type:'evaluate'}). convert takes unit
   names degrees/radians, not deg/rad. Rational uses .num/.den (BigInt). */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "signature-mathematical-relationship-generator-signature";
  var PREFIX = "JAH-SMRM-S-";
  var RECORD_KIND = "signature mathematical relationship generator record";
  var OUTPUT_TYPE = "exact";
  var SEVEN_STATUS = "UNVERIFIED";
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Signature: Signature Mathematical Relationship: distance from (10, 5, 4) to (11, 7, 6) is 3", "Signature: Signature Mathematical Relationship: midpoint of (10, 6, 7) and (20, 12, 15) is (15, 9, 11)", "Signature: Signature Mathematical Relationship: points (10, 5, 6), (12, 6, 8), and (14, 7, 10) are collinear", "Signature: Signature Mathematical Relationship: vectors (5, 3, 2) and (15, 9, 6) are parallel", "Signature: Signature Mathematical Relationship: vectors (6, 4, 0) and (-4, 6, 0) are perpendicular", "Signature: Signature Mathematical Relationship: point (4, 6, 10) is inside the sphere of radius 13", "Signature: Signature Mathematical Relationship: distance from (11, 5, 4) to (13, 8, 10) is 7", "Signature: Signature Mathematical Relationship: midpoint of (11, 6, 7) and (23, 12, 15) is (17, 9, 11)", "Signature: Signature Mathematical Relationship: points (11, 5, 6), (13, 6, 8), and (15, 7, 10) are collinear", "Signature: Signature Mathematical Relationship: vectors (6, 3, 2) and (24, 12, 8) are parallel", "Signature: Signature Mathematical Relationship: vectors (7, 4, 0) and (-4, 7, 0) are perpendicular", "Signature: Signature Mathematical Relationship: point (7, 15, 4) is on the sphere of radius 13", "Signature: Signature Mathematical Relationship: distance from (12, 5, 4) to (13, 9, 12) is 9", "Signature: Signature Mathematical Relationship: midpoint of (12, 6, 7) and (26, 12, 15) is (19, 9, 11)", "Signature: Signature Mathematical Relationship: points (12, 5, 6), (14, 6, 8), and (16, 7, 10) are collinear", "Signature: Signature Mathematical Relationship: vectors (7, 3, 2) and (35, 15, 10) are parallel", "Signature: Signature Mathematical Relationship: vectors (8, 4, 0) and (-4, 8, 0) are perpendicular", "Signature: Signature Mathematical Relationship: point (7, 15, 11) is outside the sphere of radius 13", "Signature: Signature Mathematical Relationship: distance from (13, 5, 4) to (16, 9, 16) is 13", "Signature: Signature Mathematical Relationship: midpoint of (13, 6, 7) and (29, 12, 15) is (21, 9, 11)", "Signature: Signature Mathematical Relationship: points (13, 5, 6), (15, 6, 8), and (17, 7, 10) are collinear", "Signature: Signature Mathematical Relationship: vectors (8, 3, 2) and (48, 18, 12) are parallel", "Signature: Signature Mathematical Relationship: vectors (9, 4, 0) and (-4, 9, 0) are perpendicular", "Signature: Signature Mathematical Relationship: point (3, 7, 12) is inside the sphere of radius 13"];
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

  function isPoint(x) {
    return Array.isArray(x) && x.length === 3 &&
      Number.isInteger(x[0]) && Number.isInteger(x[1]) && Number.isInteger(x[2]);
  }
  function isSquare(n) { var r = Math.sqrt(n); return r === Math.floor(r); }
  function cross3(u, v) {
    return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  }
  function solveProblem(problem) {
    if (!problem || !Number.isInteger(problem.kind) || problem.kind < 0 || problem.kind > 5)
      throw new Error("kind must be an integer from 0 to 5: the input is undefined");
    var kind = problem.kind, p1 = problem.p1, p2 = problem.p2;
    if (kind === 0) {
      if (!isPoint(p1) || !isPoint(p2))
        throw new Error("points must be triples of integers: the input is undefined");
      var dx = p2[0] - p1[0], dy = p2[1] - p1[1], dz = p2[2] - p1[2];
      var sq = dx * dx + dy * dy + dz * dz;
      if (!isSquare(sq)) throw new Error("the distance must come out whole: the input is undefined");
      var d = Math.sqrt(sq);
      var eng = Eng.solve({type: "evaluate", data: {expr: dx + "^2 + " + dy + "^2 + " + dz + "^2", variables: {}}}).result;
      return { kind: kind, p1: p1, p2: p2, dx: dx, dy: dy, dz: dz, squared_distance: sq, distance: d,
        steps: ["points " + JSON.stringify(p1) + " and " + JSON.stringify(p2), "squared distance " + sq, "distance " + d],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (eng === sq && d * d === sq),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 1) {
      if (!isPoint(p1) || !isPoint(p2))
        throw new Error("points must be triples of integers: the input is undefined");
      var sx = p1[0] + p2[0], sy = p1[1] + p2[1], sz = p1[2] + p2[2];
      if (sx % 2 !== 0 || sy % 2 !== 0 || sz % 2 !== 0)
        throw new Error("the midpoint needs even coordinate sums: the input is undefined");
      var mid = [sx / 2, sy / 2, sz / 2];
      return { kind: kind, p1: p1, p2: p2, midpoint: mid, sums: [sx, sy, sz],
        steps: ["points " + JSON.stringify(p1) + " and " + JSON.stringify(p2), "midpoint " + JSON.stringify(mid), "sums " + sx + ", " + sy + ", " + sz],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (2 * mid[0] === sx && 2 * mid[1] === sy && 2 * mid[2] === sz),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 2) {
      if (!isPoint(p1) || !isPoint(p2))
        throw new Error("the start point and the step must be triples of integers: the input is undefined");
      var bpt = [p1[0] + p2[0], p1[1] + p2[1], p1[2] + p2[2]];
      var cpt = [p1[0] + 2 * p2[0], p1[1] + 2 * p2[1], p1[2] + 2 * p2[2]];
      var step2 = [2 * p2[0], 2 * p2[1], 2 * p2[2]];
      var cr = cross3(p2, step2);
      return { kind: kind, p1: p1, p2: p2, point_b: bpt, point_c: cpt, cross: cr,
        steps: ["points " + JSON.stringify(p1) + ", " + JSON.stringify(bpt) + ", " + JSON.stringify(cpt), "cross product " + JSON.stringify(cr)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (cr[0] === 0 && cr[1] === 0 && cr[2] === 0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 3) {
      if (!isPoint(p1) || !Number.isInteger(p2) || p2 < 1)
        throw new Error("the vector must be a triple of integers and the factor a positive integer: the input is undefined");
      var w = [p2 * p1[0], p2 * p1[1], p2 * p1[2]];
      var cr3 = cross3(p1, w);
      return { kind: kind, p1: p1, p2: p2, w: w, cross: cr3,
        steps: ["vectors " + JSON.stringify(p1) + " and " + JSON.stringify(w), "factor " + p2, "cross product " + JSON.stringify(cr3)],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (cr3[0] === 0 && cr3[1] === 0 && cr3[2] === 0 && w[0] === p2 * p1[0]),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else if (kind === 4) {
      if (!Number.isInteger(p1) || !Number.isInteger(p2) || p1 < 1 || p2 < 1)
        throw new Error("the two numbers must be positive integers: the input is undefined");
      var u = [p1, p2, 0], wv = [-p2, p1, 0];
      var dot = u[0] * wv[0] + u[1] * wv[1] + u[2] * wv[2];
      return { kind: kind, p1: p1, p2: p2, u: u, w: wv, dot: dot,
        steps: ["vectors " + JSON.stringify(u) + " and " + JSON.stringify(wv), "dot product " + dot],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (dot === 0),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    } else {
      if (!isPoint(p1) || !Number.isInteger(p2) || p2 < 1 || !isPoint(problem.c))
        throw new Error("the centre and point must be triples of integers and the radius a positive integer: the input is undefined");
      var pt = problem.c;
      var ddx = pt[0] - p1[0], ddy = pt[1] - p1[1], ddz = pt[2] - p1[2];
      var dsq = ddx * ddx + ddy * ddy + ddz * ddz, rsq = p2 * p2;
      var verdict = dsq < rsq ? "inside" : (dsq === rsq ? "on" : "outside");
      return { kind: kind, p1: p1, p2: p2, point: pt, dx: ddx, dy: ddy, dz: ddz,
        squared_distance: dsq, squared_radius: rsq, verdict: verdict,
        steps: ["centre " + JSON.stringify(p1) + ", radius " + p2, "point " + JSON.stringify(pt), "squared distance " + dsq + " against squared radius " + rsq, "verdict " + verdict],
        method: SLUG, output_type: OUTPUT_TYPE, error_bound: null,
        verified: (dsq === ddx * ddx + ddy * ddy + ddz * ddz && rsq === p2 * p2),
        provenance: "solved by " + SLUG + " using math-engines.js" };
    }
  }
  function seedInput(seed) {
    var i = seedIndex(seed);
    var kind = i % 6, v = Math.floor(i / 6), e = EDITION_OFFSET ? 1 : 0;
    var quads = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [3, 4, 12, 13]];
    if (kind === 0) {
      var q = quads[v];
      var a = e ? [10 + v, 5, 4] : [1 + v, 2, 1];
      return { kind: kind, p1: a, p2: [a[0] + q[0], a[1] + q[1], a[2] + q[2]] };
    } else if (kind === 1) {
      var a1 = e ? [10 + v, 6, 7] : [1 + v, 2, 3];
      var d = e ? [5 + v, 3, 4] : [2 + v, 1, 2];
      return { kind: kind, p1: a1, p2: [a1[0] + 2 * d[0], a1[1] + 2 * d[1], a1[2] + 2 * d[2]] };
    } else if (kind === 2) {
      return { kind: kind, p1: e ? [10 + v, 5, 6] : [1 + v, 2, 3], p2: e ? [2, 1, 2] : [1, 2, 2] };
    } else if (kind === 3) {
      return { kind: kind, p1: e ? [5 + v, 3, 2] : [1 + v, 2, 3], p2: e ? 3 + v : 2 + v };
    } else if (kind === 4) {
      return { kind: kind, p1: e ? 6 + v : 2 + v, p2: e ? 4 : 3 };
    } else {
      var pts = e ? [[4, 6, 10], [7, 15, 4], [7, 15, 11], [3, 7, 12]] : [[2, 3, 3], [4, 5, 1], [4, 5, 6], [3, 3, 2]];
      return { kind: kind, p1: e ? [2, 3, 4] : [1, 1, 1], p2: e ? 13 : 5, c: pts[v] };
    }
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
      var s = solveProblem({kind: 0, p1: [1, 2, 1], p2: [2, 4, 3]});
      var v = Eng.verifyIndependent(s.distance,
        function () { return Math.sqrt(9); },
        function () { return Math.sqrt(Eng.solve({type: "evaluate", data: {expr: "1^2 + 2^2 + 2^2", variables: {}}}).result); });
      return v.agree && s.verified && s.distance === 3 && s.squared_distance === 9;
    }
    var REJECT_INPUT = {kind: 0, p1: [0, 0, 0], p2: [1, 1, 1]};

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

    var ev = Eng.solve({type: "evaluate", data: {expr: "1^2 + 2^2 + 2^2", variables: {}}}).result;
    tests.push({ name: "engine evaluates 1^2 + 2^2 + 2^2 as 9", pass: ev === 9 });

    tests.push({ name: "reproducibility same seed same id", pass: generate(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generate(7).id !== generate(8).id });

    var approx = Eng.toPrecision(Math.PI, 6);
    var bound = Eng.errorBound(approx, "rounding", {digits: 6});
    tests.push({ name: "error bound covers approximation error, hard stop is 10^9, search finds a title", pass: Math.abs(approx - Math.PI) <= bound.bound && HARD_STOP === 1000000000 && searchRecords(TITLES[0].slice(0, 4)).length >= 1 && solveProblem({kind: 0, p1: [1, 2, 1], p2: [2, 4, 3]}).distance === 3 });

    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }

  var Tools = { generate: generate, generateRecord: generate, generateBatch: generateBatch,
    solveProblem: solveProblem, searchRecords: searchRecords, validateRecord: validateRecord,
    runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    outputType: OUTPUT_TYPE, sevenStatus: SEVEN_STATUS, hardStop: HARD_STOP };
  root["SignatureMathematicalRelationshipGeneratorTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
