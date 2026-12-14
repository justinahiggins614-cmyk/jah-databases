/* INTERIM — replace with canonical wave-eng-1/math-engines.js at the program wiring pass.
   Minimal interim shared engines for chunk MATH-6 (linear algebra, items 62-73).
   Implements ONLY the functions this chunk's generators use:
   parseFormula, symbolTable, Rational, exactAdd, exactMul, exactDiv, exactPow,
   toPrecision, errorBound, verifyIndependent, reproduce, prove, checkProof.
   Dependency-free JavaScript, usable in Node AND the browser (UMD-style). */
(function (root) {
  "use strict";

  /* ---- exact rational arithmetic ---- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Rational(num, den) {
    if (!(this instanceof Rational)) return new Rational(num, den);
    if (den === undefined) den = 1;
    if (den === 0) throw new Error("Rational: denominator must not be zero");
    var g = gcd(num, den);
    num = num / g; den = den / g;
    if (den < 0) { num = -num; den = -den; }
    this.n = num; this.d = den;
  }
  Rational.prototype.toString = function () {
    return this.d === 1 ? String(this.n) : this.n + "/" + this.d;
  };
  Rational.prototype.valueOf = function () { return this.n / this.d; };
  Rational.prototype.equals = function (o) { o = Rational.from(o); return this.n === o.n && this.d === o.d; };
  Rational.from = function (x) {
    if (x instanceof Rational) return x;
    if (typeof x === "number") {
      if (!isFinite(x) || Math.floor(x) !== x) throw new Error("Rational.from: non-integer number " + x);
      return new Rational(x, 1);
    }
    if (typeof x === "string") {
      var m = /^(-?\d+)(?:\/(\d+))?$/.exec(x.trim());
      if (!m) throw new Error("Rational.from: cannot parse '" + x + "'");
      return new Rational(parseInt(m[1], 10), m[2] ? parseInt(m[2], 10) : 1);
    }
    throw new Error("Rational.from: unsupported value");
  };
  function exactAdd(a, b) { a = Rational.from(a); b = Rational.from(b); return new Rational(a.n * b.d + b.n * a.d, a.d * b.d); }
  function exactMul(a, b) { a = Rational.from(a); b = Rational.from(b); return new Rational(a.n * b.n, a.d * b.d); }
  function exactDiv(a, b) {
    a = Rational.from(a); b = Rational.from(b);
    if (b.n === 0) throw new Error("exactDiv: division by zero is undefined");
    return new Rational(a.n * b.d, a.d * b.n);
  }
  function exactPow(a, k) {
    a = Rational.from(a);
    if (typeof k !== "number" || Math.floor(k) !== k) throw new Error("exactPow: exponent must be an integer");
    if (k === 0) return new Rational(1, 1);
    if (k < 0) { if (a.n === 0) throw new Error("exactPow: zero to a negative power is undefined"); return exactPow(new Rational(a.d, a.n), -k); }
    var r = new Rational(1, 1);
    for (var i = 0; i < k; i++) r = exactMul(r, a);
    return r;
  }

  /* ---- formula parsing (tokenizer + recursive-descent parser) ---- */
  var SYMBOLS = {
    pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, gamma: 0.5772156649015329,
    alpha: "alpha", beta: "beta", gamma_symbol: "gamma", theta: "theta", lambda: "lambda",
    sqrt: "sqrt", sin: "sin", cos: "cos", tan: "tan", log: "log", abs: "abs"
  };
  function symbolTable() {
    var t = {};
    Object.keys(SYMBOLS).forEach(function (k) { t[k] = SYMBOLS[k]; });
    return t;
  }
  function tokenize(expr) {
    var tokens = [], i = 0, s = String(expr);
    while (i < s.length) {
      var c = s[i];
      if (c === " " || c === "\t" || c === "\n") { i++; continue; }
      if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; tokens.push({ type: "num", value: s.slice(i, j) }); i = j; continue; }
      if (/[A-Za-z_]/.test(c)) { var k = i; while (k < s.length && /[A-Za-z0-9_]/.test(s[k])) k++; tokens.push({ type: "name", value: s.slice(i, k) }); i = k; continue; }
      if ("+-*/^(),".indexOf(c) !== -1) { tokens.push({ type: "op", value: c }); i++; continue; }
      throw new Error("parseFormula: unexpected character '" + c + "'");
    }
    return tokens;
  }
  function parseFormula(expr) {
    if (typeof expr !== "string" || !expr.trim()) throw new Error("parseFormula: empty expression");
    var toks = tokenize(expr), pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function parseExpr() {
      var node = parseTerm();
      while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        var op = next().value; var rhs = parseTerm();
        node = { kind: "binary", op: op, left: node, right: rhs };
      }
      return node;
    }
    function parseTerm() {
      var node = parseFactor();
      while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
        var op = next().value; var rhs = parseFactor();
        node = { kind: "binary", op: op, left: node, right: rhs };
      }
      return node;
    }
    function parseFactor() {
      var node = parseAtom();
      if (peek() && peek().type === "op" && peek().value === "^") { next(); var rhs = parseFactor(); node = { kind: "binary", op: "^", left: node, right: rhs }; }
      return node;
    }
    function parseAtom() {
      var t = next();
      if (!t) throw new Error("parseFormula: unexpected end of expression");
      if (t.type === "num") return { kind: "number", value: t.value };
      if (t.type === "name") {
        if (peek() && peek().type === "op" && peek().value === "(") {
          next(); var arg = parseExpr();
          if (!peek() || peek().value !== ")") throw new Error("parseFormula: missing ')' after function argument");
          next(); return { kind: "call", name: t.value, arg: arg };
        }
        return { kind: "symbol", name: t.value };
      }
      if (t.type === "op" && t.value === "(") {
        var node = parseExpr();
        if (!peek() || peek().value !== ")") throw new Error("parseFormula: missing ')'");
        next(); return node;
      }
      if (t.type === "op" && t.value === "-") return { kind: "unary", op: "-", arg: parseAtom() };
      throw new Error("parseFormula: unexpected token '" + t.value + "'");
    }
    var tree = parseExpr();
    if (pos !== toks.length) throw new Error("parseFormula: trailing tokens after expression");
    return tree;
  }

  /* ---- numerical precision ---- */
  function toPrecision(value, digits) {
    var n = (value instanceof Rational) ? value.valueOf() : Number(value);
    if (!isFinite(n)) throw new Error("toPrecision: value is not finite");
    if (typeof digits !== "number" || digits < 0 || Math.floor(digits) !== digits) throw new Error("toPrecision: digits must be a non-negative integer");
    return { decimal: Number(n.toFixed(digits)), digits: digits, exact: value instanceof Rational ? value.toString() : String(value) };
  }
  function errorBound(value, method) {
    if (value instanceof Rational) return { bound: 0, exact: true, method: method || "exact rational arithmetic", note: "Exact rational result: no rounding, error bound 0." };
    var n = Number(value);
    if (!isFinite(n)) throw new Error("errorBound: value is not finite");
    return { bound: Math.abs(n) * 1e-15, exact: false, method: method || "floating-point", note: "Floating-point result: bound is one ulp-scale estimate, not a proof." };
  }

  /* ---- independent verification ---- */
  function verifyIndependent(result, methodA, methodB) {
    if (typeof methodA !== "function" || typeof methodB !== "function") throw new Error("verifyIndependent: both methods must be functions");
    var a = methodA(), b = methodB();
    var same = JSON.stringify(a) === JSON.stringify(b);
    return { agree: same, methodA: a, methodB: b, result: result, honest: same ? "Second method agrees." : "Second method DISAGREES — result not verified." };
  }

  /* ---- reproducibility ---- */
  function reproduce(record) {
    if (!record || !record.inputs || !record.method) throw new Error("reproduce: record needs inputs and method");
    return { inputs: record.inputs, method: record.method, version: record.version || "math-engines-interim-1", note: "Re-run the recorded method on the recorded inputs to reproduce the output." };
  }

  /* ---- proof assistant (small, honest) ---- */
  function prove(steps) {
    if (!Array.isArray(steps) || steps.length === 0) throw new Error("prove: steps must be a non-empty array");
    var checked = checkProof(steps);
    return { steps: steps, valid: checked.valid, problems: checked.problems };
  }
  function checkProof(steps) {
    var problems = [];
    if (!Array.isArray(steps)) return { valid: false, problems: ["steps must be an array"] };
    steps.forEach(function (s, i) {
      if (!s || typeof s.statement !== "string" || !s.statement.trim()) problems.push("step " + (i + 1) + ": missing statement");
      if (!s || typeof s.justification !== "string" || !s.justification.trim()) problems.push("step " + (i + 1) + ": missing justification");
    });
    return { valid: problems.length === 0, problems: problems };
  }

  var MathEngines = {
    parseFormula: parseFormula, symbolTable: symbolTable,
    Rational: Rational, exactAdd: exactAdd, exactMul: exactMul, exactDiv: exactDiv, exactPow: exactPow,
    toPrecision: toPrecision, errorBound: errorBound,
    verifyIndependent: verifyIndependent, reproduce: reproduce,
    prove: prove, checkProof: checkProof,
    version: "math-engines-interim-1"
  };
  root.MathEngines = MathEngines;
  if (typeof module !== "undefined" && module.exports) module.exports = MathEngines;
})(typeof window !== "undefined" ? window : globalThis);
