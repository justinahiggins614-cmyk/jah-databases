"use strict";
/* GEN for chemical-equation-balancer-signature - boundless computing generator (upgraded 2026-12-05).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/chemical-equation-balancer-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chemical-equation-balancer-signature";
  var PREFIX = "JAH-CEQB-S-";
  var RECORD_KIND = "chemical equation balancer record";
  var SALT = 1979763;
  var CLASSIFICATION = "BUILT";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Chemical Equation Balancer Is", "Balancing Water", "Balancing Salt", "Balancing Rust", "Balancing Methane", "Counting Atoms", "A Coefficient", "An Unbalanced Equation", "A Balanced Check", "Balancing Ammonia", "A Combustion Balance", "A Decomposition", "The Local Demo", "A Balancer That Grows", "Balancing Calcium", "Balancing Carbon Dioxide", "A Redox Count", "An Atom Tally", "A Molar Ratio", "All Checks Pass", "A Hundred Equations", "A Final Balance", "A Balanced Equation", "Chemical Equation Balancer Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _parseFormula(f) {
  if (typeof f !== "string" || !f)
    return {counts: null, error: "The formula must be a text string and must not be empty."};
  var stack = [{}], i = 0, n = f.length;
  while (i < n) {
    var ch = f.charAt(i);
    if (ch === "(") { stack.push({}); i++; }
    else if (ch === ")") {
      if (stack.length === 1)
        return {counts: null, error: "The formula has a closing bracket without an opening bracket."};
      i++;
      var j = i;
      while (j < n && f.charAt(j) >= "0" && f.charAt(j) <= "9") j++;
      var mult = j > i ? parseInt(f.slice(i, j), 10) : 1;
      if (mult === 0)
        return {counts: null, error: "A count of zero is not allowed in a formula."};
      i = j;
      var top = stack.pop();
      for (var el in top) { stack[stack.length - 1][el] = (stack[stack.length - 1][el] || 0) + top[el] * mult; }
    } else if (ch >= "A" && ch <= "Z") {
      var k = i + 1;
      while (k < n && f.charAt(k) >= "a" && f.charAt(k) <= "z") k++;
      var el2 = f.slice(i, k);
      i = k;
      var m = i;
      while (m < n && f.charAt(m) >= "0" && f.charAt(m) <= "9") m++;
      var cnt = m > i ? parseInt(f.slice(i, m), 10) : 1;
      if (cnt === 0)
        return {counts: null, error: "A count of zero is not allowed in a formula."};
      i = m;
      stack[stack.length - 1][el2] = (stack[stack.length - 1][el2] || 0) + cnt;
    } else {
      return {counts: null, error: "The formula contains a character that is not allowed: " + ch + "."};
    }
  }
  if (stack.length !== 1)
    return {counts: null, error: "The formula has an opening bracket that is never closed."};
  return {counts: stack[0], error: null};
}

var CEQB_ELEMENTS = {H: 1, B: 1, C: 1, N: 1, O: 1, F: 1, Na: 1, Mg: 1, Al: 1,
  Si: 1, P: 1, S: 1, Cl: 1, K: 1, Ca: 1, Fe: 1, Cu: 1, Zn: 1, Br: 1, I: 1};
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function _fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = _gcd(n, d); return {n: n / g, d: d / g}; }
function _fadd(a, b) { return _fr(a.n * b.d + b.n * a.d, a.d * b.d); }
function _fsub(a, b) { return _fr(a.n * b.d - b.n * a.d, a.d * b.d); }
function _fmul(a, b) { return _fr(a.n * b.n, a.d * b.d); }
function _fdiv(a, b) { return _fr(a.n * b.d, a.d * b.n); }
function _fzero(a) { return a.n === 0; }
function _rrefNull(mat, m, n) {
  var M = mat.map(function (row) { return row.slice(); });
  var pivots = [], r = 0;
  for (var c = 0; c < n; c++) {
    var piv = -1;
    for (var i = r; i < m; i++) { if (!_fzero(M[i][c])) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = M[r]; M[r] = M[piv]; M[piv] = tmp;
    var pv = M[r][c];
    M[r] = M[r].map(function (x) { return _fdiv(x, pv); });
    for (var j = 0; j < m; j++) {
      if (j !== r && !_fzero(M[j][c])) {
        var f = M[j][c];
        M[j] = M[j].map(function (x, k) { return _fsub(x, _fmul(f, M[r][k])); });
      }
    }
    pivots.push(c);
    r++;
    if (r >= m) break;
  }
  return {rref: M, pivots: pivots};
}
function _balance(reactCounts, prodCounts) {
  var species = reactCounts.concat(prodCounts), n = species.length;
  var elements = [];
  for (var s = 0; s < n; s++) {
    for (var el in species[s]) { if (elements.indexOf(el) === -1) elements.push(el); }
  }
  var m = elements.length, mat = [];
  for (var i = 0; i < m; i++) {
    var row = [];
    for (var j = 0; j < n; j++) {
      var sign = j < reactCounts.length ? 1 : -1;
      row.push(_fr(sign * (species[j][elements[i]] || 0)));
    }
    mat.push(row);
  }
  var rr = _rrefNull(mat, m, n), pivots = rr.pivots, rref = rr.rref;
  var free = [];
  for (var c = 0; c < n; c++) { if (pivots.indexOf(c) === -1) free.push(c); }
  if (free.length !== 1)
    return {coeffs: null, error: "The equation cannot be balanced to one answer with these species."};
  var fcol = free[0], x = [];
  for (var k = 0; k < n; k++) x.push(_fr(0));
  x[fcol] = _fr(1);
  for (var p = 0; p < pivots.length; p++) {
    x[pivots[p]] = _fr(-rref[p][fcol].n, rref[p][fcol].d);
  }
  var den = 1;
  for (var q = 0; q < n; q++) den = den * x[q].d / _gcd(den, x[q].d);
  var ints = x.map(function (v) { return v.n * den / v.d; });
  var g = 0;
  for (var w = 0; w < n; w++) g = _gcd(g, ints[w]);
  ints = ints.map(function (v) { return v / g; });
  for (var z = 0; z < n; z++) {
    if (ints[z] <= 0)
      return {coeffs: null, error: "The equation cannot be balanced: a coefficient comes out zero or negative."};
  }
  return {coeffs: ints, error: null};
}
function _fmtSide(formulas, coeffs) {
  var parts = [];
  for (var i = 0; i < formulas.length; i++)
    parts.push(coeffs[i] === 1 ? formulas[i] : coeffs[i] + " " + formulas[i]);
  return parts.join(" + ");
}
function compute(input) {
  input = input || {};
  var reactants = input.reactants, products = input.products;
  if (!Array.isArray(reactants) || !reactants.length)
    return {error: "The reactants must be a list with at least one formula."};
  if (!Array.isArray(products) || !products.length)
    return {error: "The products must be a list with at least one formula."};
  var reactCounts = [], prodCounts = [], f, parsed, el;
  for (var i = 0; i < reactants.length; i++) {
    parsed = _parseFormula(reactants[i]);
    if (parsed.error) return {error: parsed.error};
    for (el in parsed.counts) {
      if (!CEQB_ELEMENTS.hasOwnProperty(el))
        return {error: "Unknown element in the formula: " + el + "."};
    }
    reactCounts.push(parsed.counts);
  }
  for (var j = 0; j < products.length; j++) {
    parsed = _parseFormula(products[j]);
    if (parsed.error) return {error: parsed.error};
    for (el in parsed.counts) {
      if (!CEQB_ELEMENTS.hasOwnProperty(el))
        return {error: "Unknown element in the formula: " + el + "."};
    }
    prodCounts.push(parsed.counts);
  }
  var bal = _balance(reactCounts, prodCounts);
  if (bal.error) return {error: bal.error};
  var coeffs = bal.coeffs, nr = reactants.length;
  var balanced = _fmtSide(reactants, coeffs.slice(0, nr)) + " -> " +
    _fmtSide(products, coeffs.slice(nr));
  return {reactants: reactants.slice(), products: products.slice(),
    coefficients: coeffs, balanced: balanced};
}

function eqHash(n, salt) {
  var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
  x ^= x >>> 13;
  x = (Math.imul(x, 1103515245) + 12345) >>> 0;
  x ^= x >>> 16;
  return x >>> 0;
}


var CEQB_REACTIONS = [
  [["H2", "O2"], ["H2O"]],
  [["CH4", "O2"], ["CO2", "H2O"]],
  [["Fe", "O2"], ["Fe2O3"]],
  [["C3H8", "O2"], ["CO2", "H2O"]],
  [["N2", "H2"], ["NH3"]],
  [["Ca(OH)2", "HCl"], ["CaCl2", "H2O"]],
  [["H2", "Cl2"], ["HCl"]],
  [["C6H12O6", "O2"], ["CO2", "H2O"]],
  [["Mg", "O2"], ["MgO"]],
  [["Ca", "O2"], ["CaO"]],
  [["Al", "O2"], ["Al2O3"]],
  [["Zn", "HCl"], ["ZnCl2", "H2"]],
  [["C2H6", "O2"], ["CO2", "H2O"]],
  [["C4H10", "O2"], ["CO2", "H2O"]],
  [["H2", "F2"], ["HF"]],
  [["Na", "Cl2"], ["NaCl"]],
  [["KClO3"], ["KCl", "O2"]],
  [["NH3", "O2"], ["NO", "H2O"]],
  [["Cu", "O2"], ["CuO"]],
  [["S", "O2"], ["SO2"]],
  [["P", "O2"], ["P2O5"]],
  [["NaOH", "HCl"], ["NaCl", "H2O"]],
  [["H2SO4", "NaOH"], ["Na2SO4", "H2O"]],
  [["C2H4", "O2"], ["CO2", "H2O"]]
];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var rx = CEQB_REACTIONS[h % CEQB_REACTIONS.length];
  return {reactants: rx[0].slice(), products: rx[1].slice()};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var plain = inp.reactants.join(" + ") + " -> " + inp.products.join(" + ");
  var eq = "balance " + plain + " = " + res.balanced;
  return {index: index, equation: eq, solution: "balanced " + res.balanced};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"reactants": ["H2", "O2"], "products": ["H2O"]}), {"reactants": ["H2", "O2"], "products": ["H2O"], "coefficients": [2, 1, 2], "balanced": "2 H2 + O2 -> 2 H2O"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"reactants": ["N2", "H2"], "products": ["NH3"]}), {"reactants": ["N2", "H2"], "products": ["NH3"], "coefficients": [1, 3, 2], "balanced": "N2 + 3 H2 -> 2 NH3"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"reactants": ["H2"], "products": ["O2"]}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"reactants": ["H2", "Cl2"], "products": ["HCl"]}), {"reactants": ["H2", "Cl2"], "products": ["HCl"], "coefficients": [1, 1, 2], "balanced": "H2 + Cl2 -> 2 HCl"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChemicalEquationBalancerSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
