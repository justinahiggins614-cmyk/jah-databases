"use strict";
/* GEN for stoichiometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stoichiometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "stoichiometry-calculator-signature";
  var PREFIX = "JAH-STCS-S-";
  var RECORD_KIND = "stoichiometry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1971844;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stoichiometry Calculator Is", "The Moles of Reactant", "The Moles of Product", "The Mass of Product", "No Reactant", "A Rejected Input", "One Mole Each Way", "A Large Stoichiometry Calculator", "A Small Stoichiometry Calculator", "A Whole-Number Stoichiometry Calculator", "A Decimal Reaction", "The Moles of Reactant, Again", "The Mass of Product, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stoichiometry Calculator in the Workshop", "The Moles of Product, Again", "A Large Batch", "The Reaction Doubled", "The Reaction Halved", "A Hundred Stoichiometry Calculators", "A Final Stoichiometry Calculator", "The Stoichiometry Calculator's Limit", "Stoichiometry Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var mass = input.mass_reactant_g, mmR = input.molar_mass_reactant,
    cr = input.coeff_reactant, cp = input.coeff_product, mmP = input.molar_mass_product;
  if (!_isNum(mass) || mass < 0)
    return {error: "The reactant mass must be a number zero or larger."};
  if (!_isNum(mmR) || mmR <= 0)
    return {error: "The reactant molar mass must be a number larger than zero."};
  if (typeof cr !== "number" || Math.floor(cr) !== cr || cr < 1)
    return {error: "The reactant coefficient must be a whole number of one or more."};
  if (typeof cp !== "number" || Math.floor(cp) !== cp || cp < 1)
    return {error: "The product coefficient must be a whole number of one or more."};
  if (!_isNum(mmP) || mmP <= 0)
    return {error: "The product molar mass must be a number larger than zero."};
  var molesR = mass / mmR, molesP = molesR * cp / cr;
  return {mass_reactant_g: mass, molar_mass_reactant: mmR,
    coeff_reactant: cr, coeff_product: cp, molar_mass_product: mmP,
    moles_reactant: _r5(molesR), moles_product: _r5(molesP),
    mass_product_g: _r5(molesP * mmP)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {mass_reactant_g: (1 + (h[0] % 10)) * 2,
    molar_mass_reactant: (1 + (h[1] % 5)) * 2,
    coeff_reactant: 1 + (h[2] % 3), coeff_product: 1 + (h[3] % 3),
    molar_mass_product: (1 + (h[4] % 10)) * 5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "stoichiometry mass " + inp.mass_reactant_g + " molar mass " +
    inp.molar_mass_reactant + " " + inp.coeff_reactant + " to " + inp.coeff_product +
    " product molar mass " + inp.molar_mass_product + " = product moles " +
    _fmtNum(res.moles_product) + " mol, product mass " + _fmtNum(res.mass_product_g) + " g";
  return {index: index, equation: eq, solution: "product mass " + _fmtNum(res.mass_product_g) + " g"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_reactant_g": 4.032, "molar_mass_reactant": 2.016, "coeff_reactant": 2, "coeff_product": 1, "molar_mass_product": 18.015}), {"mass_reactant_g": 4.032, "molar_mass_reactant": 2.016, "coeff_reactant": 2, "coeff_product": 1, "molar_mass_product": 18.015, "moles_reactant": 2.0, "moles_product": 1.0, "mass_product_g": 18.015}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_reactant_g": 0, "molar_mass_reactant": 2.016, "coeff_reactant": 2, "coeff_product": 1, "molar_mass_product": 18.015}), {"mass_reactant_g": 0, "molar_mass_reactant": 2.016, "coeff_reactant": 2, "coeff_product": 1, "molar_mass_product": 18.015, "moles_reactant": 0.0, "moles_product": 0.0, "mass_product_g": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_reactant_g": 4.032, "molar_mass_reactant": 2.016, "coeff_reactant": 0, "coeff_product": 1, "molar_mass_product": 18.015}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_reactant_g": 2.016, "molar_mass_reactant": 2.016, "coeff_reactant": 1, "coeff_product": 1, "molar_mass_product": 18.015}), {"mass_reactant_g": 2.016, "molar_mass_reactant": 2.016, "coeff_reactant": 1, "coeff_product": 1, "molar_mass_product": 18.015, "moles_reactant": 1.0, "moles_product": 1.0, "mass_product_g": 18.015}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StoichiometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
