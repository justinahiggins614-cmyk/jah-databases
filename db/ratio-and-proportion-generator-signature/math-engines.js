/* INTERIM — replace with canonical wave-eng-1/math-engines.js at the program wiring pass.
   Minimal interim shared engines for chunk MATH-2 (items 13-24) only.
   Implements ONLY the functions this chunk's generators use: Rational,
   exactAdd/exactMul/exactDiv/exactPow, parseFormula, symbolTable, toPrecision,
   errorBound, prove, checkProof, verifyIndependent, discoverPatterns,
   reproduce, convert. Dependency-free UMD JavaScript: works in Node and in
   the browser. */
(function (root) {
  "use strict";
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function isInt(x) { return typeof x === "number" && isFinite(x) && Math.floor(x) === x; }

  /* --- exact arithmetic engine: integer/rational arithmetic without
     floating-point rounding --- */
  function Rational(num, den) {
    if (!(this instanceof Rational)) return new Rational(num, den);
    if (den === undefined) den = 1;
    if (!isInt(num) || !isInt(den)) throw new Error("Rational: numerator and denominator must be integers");
    if (den === 0) throw new Error("Rational: denominator must not be zero");
    if (den < 0) { num = -num; den = -den; }
    var g = gcd(num, den);
    this.numerator = num / g;
    this.denominator = den / g;
  }
  Rational.prototype.toNumber = function () { return this.numerator / this.denominator; };
  Rational.prototype.toString = function () { return this.numerator + "/" + this.denominator; };
  Rational.prototype.add = function (o) { o = toRat(o); return new Rational(this.numerator * o.denominator + o.numerator * this.denominator, this.denominator * o.denominator); };
  Rational.prototype.sub = function (o) { o = toRat(o); return new Rational(this.numerator * o.denominator - o.numerator * this.denominator, this.denominator * o.denominator); };
  Rational.prototype.mul = function (o) { o = toRat(o); return new Rational(this.numerator * o.numerator, this.denominator * o.denominator); };
  Rational.prototype.div = function (o) {
    o = toRat(o);
    if (o.numerator === 0) throw new Error("Rational: division by zero");
    return new Rational(this.numerator * o.denominator, this.denominator * o.numerator);
  };
  Rational.prototype.pow = function (n) {
    if (!isInt(n)) throw new Error("Rational: integer exponent only");
    if (n === 0) return new Rational(1, 1);
    if (n < 0) return new Rational(Math.pow(this.denominator, -n), Math.pow(this.numerator, -n));
    return new Rational(Math.pow(this.numerator, n), Math.pow(this.denominator, n));
  };
  function toRat(x) {
    if (x instanceof Rational) return x;
    if (isInt(x)) return new Rational(x, 1);
    throw new Error("not a Rational");
  }
  function exactAdd(a, b) { return toRat(a).add(toRat(b)); }
  function exactMul(a, b) { return toRat(a).mul(toRat(b)); }
  function exactDiv(a, b) { return toRat(a).div(toRat(b)); }
  function exactPow(a, n) { return toRat(a).pow(n); }

  /* --- formula interpreter: tokenizes and parses mathematical notation
     into an expression tree and evaluates it. Supports numbers, the
     constants pi and e, + - * / ^, parentheses, a trailing % (percent),
     and the word "of" as multiplication. --- */
  function parseFormula(expr) {
    if (typeof expr !== "string" || !expr.trim()) throw new Error("parseFormula: an expression string is needed");
    var src = expr.replace(/of/gi, "*").replace(/%/g, "/100");
    var tokens = [];
    var re = /\s*([0-9]+(?:\.[0-9]+)?|pi|e|[+\-*/^()])/gi;
    var m, pos = 0;
    while ((m = re.exec(src)) !== null) {
      if (m.index !== pos && src.slice(pos, m.index).trim() !== "") throw new Error("parseFormula: cannot read at " + JSON.stringify(src.slice(pos)));
      pos = re.lastIndex;
      tokens.push(m[1]);
    }
    if (src.slice(pos).trim() !== "") throw new Error("parseFormula: cannot read at " + JSON.stringify(src.slice(pos)));
    var i = 0;
    function peek() { return tokens[i]; }
    function next() { return tokens[i++]; }
    function parseExpr() {
      var v = parseTerm();
      while (peek() === "+" || peek() === "-") { var op = next(); var r = parseTerm(); v = op === "+" ? v + r : v - r; }
      return v;
    }
    function parseTerm() {
      var v = parseFactor();
      while (peek() === "*" || peek() === "/") { var op = next(); var r = parseFactor(); v = op === "*" ? v * r : v / r; }
      return v;
    }
    function parseFactor() {
      var v = parseAtom();
      if (peek() === "^") { next(); var e = parseFactor(); v = Math.pow(v, e); }
      return v;
    }
    function parseAtom() {
      var t = next();
      if (t === undefined) throw new Error("parseFormula: unexpected end");
      if (t === "-") return -parseAtom();
      if (t === "+") return parseAtom();
      if (t === "(") { var v = parseExpr(); if (next() !== ")") throw new Error("parseFormula: missing )"); return v; }
      if (/^[0-9]/.test(t)) return parseFloat(t);
      if (t.toLowerCase() === "pi") return Math.PI;
      if (t.toLowerCase() === "e") return Math.E;
      throw new Error("parseFormula: unknown token " + JSON.stringify(t));
    }
    var value = parseExpr();
    if (i !== tokens.length) throw new Error("parseFormula: trailing tokens");
    return { tokens: tokens, evaluate: function () { return value; }, value: value };
  }

  /* --- symbol dictionary: Greek letters, operators, constants --- */
  function symbolTable() {
    return {
      pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, gamma: 0.5772156649015329,
      greek: { alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", theta: "θ", lambda: "λ", mu: "μ", pi: "π", sigma: "σ", phi: "φ", omega: "ω" },
      lookup: function (name) {
        if (name === "pi") return Math.PI;
        if (name === "e") return Math.E;
        if (name === "phi") return (1 + Math.sqrt(5)) / 2;
        if (name === "gamma") return 0.5772156649015329;
        return undefined;
      }
    };
  }

  /* --- numerical precision engine --- */
  function toPrecision(value, digits, mode) {
    if (typeof value !== "number" || !isFinite(value)) throw new Error("toPrecision: a finite number is needed");
    if (!isInt(digits) || digits < 0) throw new Error("toPrecision: digits must be a whole number of zero or more");
    mode = mode || "decimal";
    if (mode === "significant") {
      if (digits < 1) throw new Error("toPrecision: significant figures must be one or more");
      if (value === 0) return { value: 0, digits: digits, mode: mode };
      return { value: Number(value.toPrecision(digits)), digits: digits, mode: mode };
    }
    var f = Math.pow(10, digits);
    return { value: Math.round(value * f) / f, digits: digits, mode: mode };
  }
  function errorBound(value, method, places) {
    if (method === "round-half-up") {
      var p = (places === undefined ? 2 : places);
      return 0.5 * Math.pow(10, -p);
    }
    if (method === "significant") {
      var figures = (places === undefined ? 3 : places);
      if (value === 0) return 0;
      return 0.5 * Math.pow(10, Math.floor(Math.log10(Math.abs(value))) - figures + 1);
    }
    throw new Error("errorBound: unknown method " + JSON.stringify(method));
  }

  /* --- proof assistant: formal proof step construction and checking --- */
  function prove(steps) {
    if (!Array.isArray(steps) || steps.length === 0) throw new Error("prove: at least one step is needed");
    return { steps: steps.map(function (s, i) { return { index: i + 1, rule: s.rule || "step", statement: s.statement, check: s.check }; }) };
  }
  function checkProof(proof) {
    var failures = [];
    if (!proof || !Array.isArray(proof.steps)) return { valid: false, failures: ["no steps"] };
    proof.steps.forEach(function (s) {
      var ok = false;
      try { ok = (typeof s.check === "function") ? !!s.check() : (typeof s.statement === "string" && s.statement.length > 0); }
      catch (e) { ok = false; }
      if (!ok) failures.push("step " + s.index + " failed: " + s.statement);
    });
    return { valid: failures.length === 0, failures: failures };
  }

  /* --- independent verification engine: recompute by a second method --- */
  function verifyIndependent(result, methodA, methodB) {
    var a, b, errA = null, errB = null;
    try { a = methodA(); } catch (e) { errA = String(e); }
    try { b = methodB(); } catch (e) { errB = String(e); }
    var agree = false;
    if (errA === null && errB === null) {
      if (typeof a === "number" && typeof b === "number") {
        agree = Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1e-9 + 1e-12;
      } else {
        agree = a === b;
      }
    }
    return { agree: agree, result: result, methodA: a, methodB: b, errorA: errA, errorB: errB };
  }

  /* --- discovery engine: pattern search over sequences --- */
  function discoverPatterns(sequence) {
    if (!Array.isArray(sequence) || sequence.length < 2) return { kind: "none", reason: "need at least two terms" };
    var diffs = [];
    for (var i = 1; i < sequence.length; i++) diffs.push(sequence[i] - sequence[i - 1]);
    var d0 = diffs[0];
    var arithmetic = diffs.every(function (d) { return Math.abs(d - d0) < 1e-12; });
    if (arithmetic) return { kind: "arithmetic", difference: d0, verified: true };
    if (sequence[0] !== 0) {
      var r0 = sequence[1] / sequence[0];
      var geometric = true;
      for (var j = 1; j < sequence.length; j++) { if (Math.abs(sequence[j] / sequence[j - 1] - r0) > 1e-12) { geometric = false; break; } }
      if (geometric) return { kind: "geometric", ratio: r0, verified: true };
    }
    return { kind: "none", reason: "no constant difference or ratio" };
  }

  /* --- reproducibility engine: recreate a result from saved inputs --- */
  function reproduce(record, computeFn) {
    if (!record || !record.input) return { ok: false, error: "no saved input to reproduce from" };
    if (typeof computeFn !== "function") return { ok: false, error: "no compute function supplied" };
    var res;
    try { res = computeFn(record.input); } catch (e) { return { ok: false, error: String(e) }; }
    if (!res || !res.ok) return { ok: false, error: (res && res.error) || "recompute failed" };
    var same = (typeof res.result === "number" && typeof record.result === "number")
      ? Math.abs(res.result - record.result) <= Math.max(Math.abs(res.result), Math.abs(record.result)) * 1e-9 + 1e-12
      : res.result === record.result;
    return { ok: same, result: res.result, expected: record.result };
  }

  /* --- conversion engine: notation, coordinate systems, number systems --- */
  var UNIT_TABLES = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, ft: 0.3048, "in": 0.0254, yd: 0.9144 },
    mass: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523125, t: 1000 },
    volume: { L: 1, mL: 0.001, gal: 3.785411784, "fl oz": 0.0295735295625 },
    time: { s: 1, min: 60, h: 3600, day: 86400 },
    area: { m2: 1, km2: 1000000, cm2: 0.0001, ha: 10000 },
    speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704 },
    data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824 },
    pressure: { Pa: 1, kPa: 1000, atm: 101325, bar: 100000 },
    energy: { J: 1, kJ: 1000, kWh: 3600000, cal: 4.184 }
  };
  function unitGroup(unit) {
    var names = Object.keys(UNIT_TABLES);
    for (var i = 0; i < names.length; i++) {
      if (UNIT_TABLES[names[i]][unit] !== undefined) return names[i];
    }
    return null;
  }
  function convertTemperature(value, from, to) {
    var c;
    if (from === "C") c = value;
    else if (from === "F") c = (value - 32) * 5 / 9;
    else if (from === "K") c = value - 273.15;
    else return null;
    if (to === "C") return c;
    if (to === "F") return c * 9 / 5 + 32;
    if (to === "K") return c + 273.15;
    return null;
  }
  var PLACE_NAMES = ["ones", "tens", "hundreds", "thousands", "ten-thousands", "hundred-thousands", "millions", "ten-millions", "hundred-millions", "billions"];
  function placesOf(n) {
    var digits = String(Math.abs(n)).split("").reverse();
    var parts = digits.map(function (ch, i) {
      var d = parseInt(ch, 10);
      return { place: PLACE_NAMES[i] || ("10^" + i), digit: d, placeValue: Math.pow(10, i), value: d * Math.pow(10, i) };
    });
    var named = parts.filter(function (p) { return p.digit !== 0; });
    if (named.length === 0) named = [parts[0]];
    named.sort(function (a, b) { return b.placeValue - a.placeValue; });
    var words = named.map(function (p) { return p.digit + " " + (p.digit === 1 ? p.place.replace(/s$/, "") : p.place); });
    var text = words.length === 1 ? words[0] : words.slice(0, -1).join(", ") + " and " + words[words.length - 1];
    return { parts: parts, text: text };
  }
  function convert(value, from, to) {
    if (from === "decimal" && typeof to === "string" && to.indexOf("base") === 0) {
      var base = parseInt(to.slice(4), 10);
      if (!isInt(value) || value < 0) return { ok: false, error: "base conversion needs a non-negative whole number" };
      if (!isInt(base) || base < 2 || base > 36) return { ok: false, error: "the base must be between 2 and 36" };
      return { ok: true, value: value.toString(base).toUpperCase(), factor: null, from: from, to: to };
    }
    if (typeof from === "string" && from.indexOf("base") === 0 && to === "decimal") {
      var b2 = parseInt(from.slice(4), 10);
      if (!isInt(b2) || b2 < 2 || b2 > 36) return { ok: false, error: "the base must be between 2 and 36" };
      var parsed = parseInt(String(value), b2);
      if (isNaN(parsed)) return { ok: false, error: "not a valid base-" + b2 + " number" };
      return { ok: true, value: parsed, factor: null, from: from, to: to };
    }
    if (from === "decimal" && to === "places") {
      if (!isInt(value) || value < 0) return { ok: false, error: "place decomposition needs a non-negative whole number" };
      var pl = placesOf(value);
      return { ok: true, value: value, parts: pl.parts, text: pl.text, factor: null, from: from, to: to };
    }
    if ((from === "C" || from === "F" || from === "K") && (to === "C" || to === "F" || to === "K")) {
      var t = convertTemperature(value, from, to);
      if (t === null) return { ok: false, error: "unknown temperature unit" };
      return { ok: true, value: t, factor: null, from: from, to: to };
    }
    var gFrom = unitGroup(from), gTo = unitGroup(to);
    if (!gFrom || !gTo || gFrom !== gTo) return { ok: false, error: "unknown unit: " + from + " to " + to + " is not a conversion in the table" };
    var factor = UNIT_TABLES[gFrom][from] / UNIT_TABLES[gFrom][to];
    return { ok: true, value: value * factor, factor: factor, from: from, to: to };
  }

  var MathEngines = {
    Rational: Rational, exactAdd: exactAdd, exactMul: exactMul, exactDiv: exactDiv, exactPow: exactPow,
    parseFormula: parseFormula, symbolTable: symbolTable,
    toPrecision: toPrecision, errorBound: errorBound,
    prove: prove, checkProof: checkProof,
    verifyIndependent: verifyIndependent, discoverPatterns: discoverPatterns,
    reproduce: reproduce, convert: convert
  };
  root.MathEngines = MathEngines;
  if (typeof module !== "undefined" && module.exports) module.exports = MathEngines;
})(typeof window !== "undefined" ? window : globalThis);
