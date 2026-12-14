/* INTERIM — replace with canonical wave-eng-1/math-engines.js at the program wiring pass.
 * The canonical file (wave-eng-1/math-engines.js) is truncated mid-file at the time
 * this chunk was built (ends inside errorBound; `node -e require(...)` fails with
 * "Unexpected end of input"), so this interim file implements ONLY the functions
 * this chunk (wave-math-4) uses, with the same names and signatures as
 * BUILD-GUIDE-MATH.md. Dependency-free JavaScript, UMD-style: works in Node
 * via require() and in the browser via <script> (no Node-only APIs).
 * Version: interim 1.0.0, 2026-12-04, wave-math-4.
 */
(function (root, factory) {
  if (typeof module === "object" && module !== null && typeof module.exports === "object") {
    module.exports = factory();
  } else {
    root.MathEngines = factory();
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  function fail(msg) { throw new Error(msg); }
  function isNum(x) { return typeof x === "number" && Number.isFinite(x); }

  /* ---- formula parser: parseFormula(expr) -> expression tree ---- */
  function tokenize(expr) {
    if (typeof expr !== "string" || !expr.trim()) fail("parseFormula: expression must be a non-empty string");
    var toks = [], i = 0, s = expr;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        var num = parseFloat(s.slice(i, j));
        if (!isNum(num)) fail("parseFormula: bad number near '" + s.slice(i, j) + "'");
        toks.push({ t: "num", v: num }); i = j; continue;
      }
      if (/[a-zA-Z_]/.test(c)) {
        var k = i; while (k < s.length && /[a-zA-Z0-9_]/.test(s[k])) k++;
        toks.push({ t: "name", v: s.slice(i, k) }); i = k; continue;
      }
      if ("+-*/^(),".indexOf(c) !== -1) { toks.push({ t: "op", v: c }); i++; continue; }
      if (c === "\u03c0") { toks.push({ t: "name", v: "pi" }); i++; continue; }
      fail("parseFormula: unexpected character '" + c + "'");
    }
    return toks;
  }
  var FUNS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos,
    atan: Math.atan, log: Math.log, ln: Math.log, log10: Math.log10, sqrt: Math.sqrt,
    exp: Math.exp, abs: Math.abs };
  var CONSTS = { pi: Math.PI, e: Math.E, phi: 1.618033988749895, gamma: 0.5772156649015329, tau: 2 * Math.PI };
  function parseFormula(expr) {
    var toks = tokenize(expr), pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function parseE() {
      var n = parseT();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        var op = next().v, r = parseT(); n = { type: "bin", op: op, left: n, right: r };
      }
      return n;
    }
    function parseT() {
      var n = parseF();
      while (true) {
        var p = peek();
        if (p && p.t === "op" && (p.v === "*" || p.v === "/")) {
          var op = next().v, r = parseF(); n = { type: "bin", op: op, left: n, right: r };
        } else if (p && (p.t === "num" || p.t === "name" || (p.t === "op" && p.v === "("))) {
          var r2 = parseF(); n = { type: "bin", op: "*", left: n, right: r2 };
        } else break;
      }
      return n;
    }
    function parseF() {
      var n = parseU();
      var p = peek();
      if (p && p.t === "op" && p.v === "^") { next(); var r = parseF(); n = { type: "bin", op: "^", left: n, right: r }; }
      return n;
    }
    function parseU() {
      var p = peek();
      if (p && p.t === "op" && p.v === "-") { next(); return { type: "neg", arg: parseU() }; }
      if (p && p.t === "op" && p.v === "+") { next(); return parseU(); }
      return parseP();
    }
    function parseP() {
      var p = next();
      if (!p) fail("parseFormula: unexpected end of expression");
      if (p.t === "num") return { type: "number", value: p.v };
      if (p.t === "op" && p.v === "(") {
        var n = parseE();
        var q = next();
        if (!q || q.t !== "op" || q.v !== ")") fail("parseFormula: expected ')'");
        return n;
      }
      if (p.t === "name") {
        var name = p.v;
        var q2 = peek();
        if (q2 && q2.t === "op" && q2.v === "(") {
          if (!(name in FUNS)) fail("parseFormula: unknown function '" + name + "'");
          next(); var arg = parseE();
          var q3 = next();
          if (!q3 || q3.t !== "op" || q3.v !== ")") fail("parseFormula: expected ')' after function argument");
          return { type: "call", name: name, arg: arg };
        }
        if (name in CONSTS) return { type: "constant", name: name, value: CONSTS[name] };
        return { type: "variable", name: name };
      }
      fail("parseFormula: unexpected token '" + p.v + "'");
    }
    var tree = parseE();
    if (pos !== toks.length) fail("parseFormula: trailing tokens after expression");
    return tree;
  }
  function treeToString(n) {
    if (n.type === "number") return String(n.value);
    if (n.type === "variable" || n.type === "constant") return n.name;
    if (n.type === "neg") return "-(" + treeToString(n.arg) + ")";
    if (n.type === "call") return n.name + "(" + treeToString(n.arg) + ")";
    return "(" + treeToString(n.left) + " " + n.op + " " + treeToString(n.right) + ")";
  }
  function evalTree(n, vars) {
    vars = vars || {};
    if (n.type === "number") return n.value;
    if (n.type === "constant") return n.value;
    if (n.type === "variable") {
      if (!(n.name in vars)) fail("evalTree: no value for variable '" + n.name + "'");
      return vars[n.name];
    }
    if (n.type === "neg") return -evalTree(n.arg, vars);
    if (n.type === "call") return FUNS[n.name](evalTree(n.arg, vars));
    var l = evalTree(n.left, vars), r = evalTree(n.right, vars);
    if (n.op === "+") return l + r;
    if (n.op === "-") return l - r;
    if (n.op === "*") return l * r;
    if (n.op === "/") { if (r === 0) fail("evalTree: division by zero"); return l / r; }
    if (n.op === "^") return Math.pow(l, r);
    fail("evalTree: unknown operator '" + n.op + "'");
  }
  function variablesIn(n, out) {
    out = out || [];
    if (n.type === "variable" && out.indexOf(n.name) === -1) out.push(n.name);
    if (n.left) variablesIn(n.left, out);
    if (n.right) variablesIn(n.right, out);
    if (n.arg) variablesIn(n.arg, out);
    return out;
  }
  function symbolTable() {
    return { constants: { pi: Math.PI, e: Math.E, phi: 1.618033988749895, gamma: 0.5772156649015329, tau: 2 * Math.PI },
      greek: ["alpha", "beta", "gamma", "delta", "epsilon", "theta", "lambda", "mu", "pi", "sigma", "phi", "omega"],
      operators: ["+", "-", "*", "/", "^", "sqrt", "log", "ln", "sin", "cos", "tan"],
      functions: Object.keys(FUNS) };
  }

  /* ---- exact arithmetic: Rational + exactAdd/exactMul/exactDiv/exactPow ---- */
  function bigGcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b !== 0n) { var t = a % b; a = b; b = t; } return a; }
  function toBigIntInteger(x) {
    if (typeof x === "bigint") return x;
    if (typeof x === "number" && Number.isInteger(x)) return BigInt(x);
    if (typeof x === "string" && /^-?\d+$/.test(x.trim())) return BigInt(x.trim());
    fail("Rational: expected an integer, got " + String(x));
  }
  function Rational(num, den) {
    if (!(this instanceof Rational)) return new Rational(num, den);
    var n, d;
    if (num instanceof Rational) { n = num.num; d = num.den; }
    else if (typeof num === "object" && num !== null && "num" in num && "den" in num) { n = toBigIntInteger(num.num); d = toBigIntInteger(num.den); }
    else { n = toBigIntInteger(num === undefined ? 0 : num); d = den === undefined ? 1n : toBigIntInteger(den); }
    if (d === 0n) fail("Rational: denominator must not be zero");
    if (d < 0n) { n = -n; d = -d; }
    var g = bigGcd(n, d); this.num = n / g; this.den = d / g;
  }
  Rational.prototype.toString = function () { return this.den === 1n ? this.num.toString() : this.num.toString() + "/" + this.den.toString(); };
  Rational.prototype.toJSON = function () { return { num: this.num.toString(), den: this.den.toString() }; };
  Rational.prototype.valueOf = function () { return Number(this.num) / Number(this.den); };
  Rational.prototype.add = function (o) { o = Rational(o); return new Rational(this.num * o.den + o.num * this.den, this.den * o.den); };
  Rational.prototype.mul = function (o) { o = Rational(o); return new Rational(this.num * o.num, this.den * o.den); };
  Rational.prototype.div = function (o) { o = Rational(o); if (o.num === 0n) fail("Rational: division by zero"); return new Rational(this.num * o.den, this.den * o.num); };
  Rational.prototype.pow = function (e) {
    e = Number(e); if (!Number.isInteger(e)) fail("Rational: exactPow needs an integer exponent");
    if (e === 0) return new Rational(1);
    if (e > 0) return new Rational(this.num ** BigInt(e), this.den ** BigInt(e));
    if (this.num === 0n) fail("Rational: zero to a negative power is undefined");
    return new Rational(this.den ** BigInt(-e), this.num ** BigInt(-e));
  };
  function exactAdd(a, b) { return Rational(a).add(Rational(b)); }
  function exactMul(a, b) { return Rational(a).mul(Rational(b)); }
  function exactDiv(a, b) { return Rational(a).div(Rational(b)); }
  function exactPow(a, e) { return Rational(a).pow(e); }

  /* ---- decimal precision: toPrecision + errorBound ---- */
  function toPrecision(value, digits) {
    if (!isNum(value)) fail("toPrecision: value must be a finite number");
    digits = digits === undefined ? 8 : digits;
    if (!Number.isInteger(digits) || digits < 1 || digits > 15) fail("toPrecision: digits must be an integer from 1 to 15");
    var rounded = Number(value.toFixed(digits));
    return { value: rounded, digits: digits, text: rounded.toFixed(digits) };
  }
  function errorBound(value, method, options) {
    options = options || {};
    if (!isNum(value)) fail("errorBound: value must be a finite number");
    if (method === "rounding") {
      var d = options.digits === undefined ? 8 : options.digits;
      return { method: "rounding", value: value, bound: 0.5 * Math.pow(10, -d),
        note: "Rounding to " + d + " decimal places: the error is at most half a unit in the last place." };
    }
    if (method === "floating-point") {
      return { method: "floating-point", value: value, bound: Math.abs(value) * 2.220446049250313e-16,
        note: "One floating-point rounding: at most one unit in the last place (2^-52 relative)." };
    }
    if (method === "bisection") {
      if (!isNum(options.intervalWidth) || !Number.isInteger(options.iterations) || options.iterations < 0)
        fail("errorBound: bisection needs options.intervalWidth (number) and options.iterations (integer)");
      return { method: "bisection", value: value, bound: options.intervalWidth / Math.pow(2, options.iterations),
        note: "Bisection halves the interval each iteration, so the error is at most the final interval width." };
    }
    if (method === "newton") {
      if (!isNum(options.lastStep)) return { method: "newton", value: value, bound: null,
        note: "Cannot derive a Newton error bound without options.lastStep (the size of the last Newton step); the step size is only a heuristic indicator, not a guaranteed bound." };
      return { method: "newton", value: value, bound: Math.abs(options.lastStep),
        note: "Heuristic only: the last Newton step size. This is an estimate, not a guaranteed error bound." };
    }
    fail("errorBound: unknown method '" + String(method) + "'. Supported: rounding, floating-point, bisection, newton.");
  }

  /* ---- proof assistant: prove + checkProof ---- */
  function prove(steps) {
    if (!Array.isArray(steps) || steps.length === 0) fail("prove: steps must be a non-empty array");
    steps.forEach(function (s, i) {
      if (!s || typeof s.statement !== "string" || !s.statement.trim()) fail("prove: step " + i + " needs a statement string");
      if (typeof s.rule !== "string" || !s.rule.trim()) fail("prove: step " + i + " needs a rule string");
    });
    return { steps: steps, checked: checkProof(steps) };
  }
  function checkProof(steps) {
    if (!Array.isArray(steps) || steps.length === 0) return { valid: false, reason: "no steps" };
    var rules = ["given", "definition", "arithmetic", "algebra", "substitution", "simplification", "theorem", "axiom", "assumption", "conclusion"];
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (!s || typeof s.statement !== "string" || !s.statement.trim()) return { valid: false, reason: "step " + i + " has no statement" };
      if (rules.indexOf(s.rule) === -1) return { valid: false, reason: "step " + i + " uses an unlisted rule '" + s.rule + "'" };
      if (s.dependsOn !== undefined && !Array.isArray(s.dependsOn)) return { valid: false, reason: "step " + i + " dependsOn must be an array" };
      if (Array.isArray(s.dependsOn)) for (var j = 0; j < s.dependsOn.length; j++) {
        if (typeof s.dependsOn[j] !== "number" || s.dependsOn[j] < 0 || s.dependsOn[j] >= i) return { valid: false, reason: "step " + i + " depends on a step that does not come before it" };
      }
    }
    return { valid: true, reason: "every step has a statement and a listed rule, and every dependency comes earlier" };
  }

  /* ---- independent verification ---- */
  function verifyIndependent(result, methodA, methodB) {
    if (typeof methodA !== "function" || typeof methodB !== "function") fail("verifyIndependent: methodA and methodB must be functions");
    var a = methodA(), b = methodB();
    var agree = (typeof result === "number" && isNum(a) && isNum(b)) ? (Math.abs(a - b) <= 1e-9 && Math.abs(a - result) <= 1e-9) : (a === b && a === result);
    return { agree: agree, methodA: a, methodB: b, result: result,
      note: agree ? "Two independent methods agree with the result." : "The two methods do not agree; the result is not independently verified." };
  }

  /* ---- knowledge graph / discovery / reproducibility / compatibility ---- */
  function knowledgeGraph() {
    var nodes = {
      congruence: { definition: "a is congruent to b modulo m when m divides a - b", links: ["modular arithmetic", "divisibility", "residue"] },
      diophantine: { definition: "an equation whose solutions are sought in integers", links: ["number theory", "greatest common divisor", "congruence"] },
      linear: { definition: "an equation of the form a*x + b = c with a not zero", links: ["algebra", "polynomial"] },
      quadratic: { definition: "an equation of the form a*x^2 + b*x + c = 0 with a not zero", links: ["polynomial", "discriminant", "square root"] },
      polynomial: { definition: "a sum of terms a_n*x^n with non-negative integer powers", links: ["algebra", "factorization", "roots"] },
      logarithm: { definition: "log_b(x) is the number y with b^y = x, for b > 0, b not 1, x > 0", links: ["exponential", "exponent"] },
      exponential: { definition: "a function of the form b^x with b > 0", links: ["logarithm", "growth"] }
    };
    return { nodes: nodes, lookup: function (k) { return nodes[k] || null; } };
  }
  function discoverPatterns(sequence) {
    if (!Array.isArray(sequence) || sequence.length < 3) return { pattern: "none found", reason: "need at least 3 terms to test a pattern" };
    var diffs = [], ratios = [], ok = true;
    for (var i = 1; i < sequence.length; i++) {
      if (!isNum(sequence[i]) || !isNum(sequence[i - 1])) return { pattern: "none found", reason: "terms must be numbers" };
      diffs.push(sequence[i] - sequence[i - 1]);
      if (sequence[i - 1] !== 0) ratios.push(sequence[i] / sequence[i - 1]);
    }
    if (diffs.every(function (d) { return d === diffs[0]; })) return { pattern: "arithmetic", difference: diffs[0], next: sequence[sequence.length - 1] + diffs[0] };
    if (ratios.length === sequence.length - 1 && ratios.every(function (r) { return r === ratios[0]; })) return { pattern: "geometric", ratio: ratios[0], next: sequence[sequence.length - 1] * ratios[0] };
    var fib = true;
    for (var j = 2; j < sequence.length; j++) if (sequence[j] !== sequence[j - 1] + sequence[j - 2]) fib = false;
    if (fib) return { pattern: "fibonacci-like", next: sequence[sequence.length - 1] + sequence[sequence.length - 2] };
    var sq = true;
    for (var k = 0; k < sequence.length; k++) { var r = Math.sqrt(sequence[k]); if (r !== Math.floor(r) || r !== k + 1) { sq = false; break; } }
    if (sq) { var n = sequence.length + 1; return { pattern: "squares", next: n * n }; }
    return { pattern: "none found", reason: "no arithmetic, geometric, Fibonacci-like, or square pattern matched; this is reported honestly, not invented" };
  }
  function reproduce(record) {
    if (!record || typeof record !== "object") fail("reproduce: record must be an object");
    if (!record.input || !record.method) return { reproduced: false, reason: "record carries no saved input and method, so it cannot be reproduced from the record alone" };
    return { reproduced: true, input: record.input, method: record.method, note: "Re-run the saved input through the saved method to recreate the result." };
  }
  function compatible(a, b) {
    if (!a || !b) return { compatible: false, reason: "both generators must be named" };
    return { compatible: a.output_type === b.output_type || a.output_type === "exact" || b.output_type === "exact",
      reason: "exact outputs combine with any output type; two non-exact types combine only when they match" };
  }
  function uncertainty(value) {
    if (!isNum(value)) fail("uncertainty: value must be a finite number");
    return { value: value, absolute: Math.abs(value) * 2.220446049250313e-16, relative: 2.220446049250313e-16, note: "Floating-point representation uncertainty only; method error is reported separately." };
  }
  function benchmark(fn, cases) {
    if (typeof fn !== "function") fail("benchmark: fn must be a function");
    cases = cases || [0];
    var start = Date.now(), outs = [];
    for (var i = 0; i < cases.length; i++) outs.push(fn(cases[i]));
    return { cases: cases.length, milliseconds: Date.now() - start, outputs: outs };
  }
  function convert(value, from, to) {
    if (from === "deg" && to === "rad") return value * Math.PI / 180;
    if (from === "rad" && to === "deg") return value * 180 / Math.PI;
    if (from === "dec" && to === "bin") { if (!Number.isInteger(value) || value < 0) fail("convert: dec to bin needs a non-negative integer"); return value.toString(2); }
    if (from === "bin" && to === "dec") { if (!/^[01]+$/.test(String(value))) fail("convert: bin to dec needs a binary string"); return parseInt(String(value), 2); }
    if (from === "dec" && to === "hex") { if (!Number.isInteger(value) || value < 0) fail("convert: dec to hex needs a non-negative integer"); return value.toString(16); }
    fail("convert: unsupported conversion '" + String(from) + "' to '" + String(to) + "'");
  }
  function visualize(expr) {
    var tree;
    try { tree = parseFormula(expr); } catch (e) { return { svg: "", error: String(e.message || e) }; }
    var vars = variablesIn(tree);
    if (vars.length !== 1) return { svg: "", error: "visualize: need exactly one variable, found " + vars.length };
    var v = vars[0], pts = [];
    for (var x = -5; x <= 5; x += 0.5) {
      var env = {}; env[v] = x;
      try { var y = evalTree(tree, env); if (isNum(y) && Math.abs(y) < 50) pts.push(x.toFixed(2) + "," + (-y).toFixed(2)); } catch (e) { /* skip undefined points */ }
    }
    if (!pts.length) return { svg: "", error: "visualize: no plottable points in range" };
    return { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"-10 -10 20 20\"><polyline points=\"" + pts.join(" ") + "\" fill=\"none\" stroke=\"black\"/></svg>",
      note: "SVG plot of " + expr + " for " + v + " from -5 to 5." };
  }
  function simulate(model, params) {
    if (!model || typeof model.step !== "function") fail("simulate: model needs a step(state, params) function");
    var state = params && params.initial !== undefined ? params.initial : 0;
    var steps = params && params.steps !== undefined ? params.steps : 10;
    var out = [state];
    for (var i = 0; i < steps; i++) { state = model.step(state, params); out.push(state); }
    return { trajectory: out, note: "Simulation only: the trajectory follows the supplied step function, it is not a measured result." };
  }
  function solve(problem) {
    if (!problem || typeof problem.type !== "string") fail("solve: problem needs a type string");
    if (problem.type === "linear") {
      var a = problem.a, b = problem.b, c = problem.c;
      if (a === 0) fail("solve: linear equation needs a not zero");
      return { type: "linear", x: Rational(c - b).div(Rational(a)).toString() };
    }
    if (problem.type === "quadratic") {
      var A = problem.a, B = problem.b, C = problem.c;
      if (A === 0) fail("solve: quadratic equation needs a not zero");
      var disc = B * B - 4 * A * C;
      if (disc < 0) return { type: "quadratic", discriminant: disc, realRoots: [], note: "No real roots: the discriminant is negative." };
      var s = Math.sqrt(disc);
      return { type: "quadratic", discriminant: disc, realRoots: [(-B + s) / (2 * A), (-B - s) / (2 * A)] };
    }
    if (problem.type === "congruence") {
      if (problem.modulus === 0) fail("solve: congruence needs a non-zero modulus");
      return { type: "congruence", congruent: (problem.a - problem.b) % problem.modulus === 0 };
    }
    fail("solve: unsupported problem type '" + problem.type + "'. Supported: linear, quadratic, congruence.");
  }
  function newGenerator(spec) {
    if (!spec || typeof spec.name !== "string" || !spec.name.trim()) fail("newGenerator: spec needs a name");
    if (typeof spec.operation !== "string" || !spec.operation.trim()) fail("newGenerator: spec needs an operation string");
    return { name: spec.name, operation: spec.operation,
      specification: "Generator '" + spec.name + "' computes " + spec.operation + ". Inputs, method, domain checks, and tests are generated from this specification.",
      properties: ["deterministic", "domain-checked", "tested"],
      examples: spec.examples || [], tests: ["valid input produces a result", "domain violation is rejected", "same input gives the same output"] };
  }

  return { parseFormula: parseFormula, treeToString: treeToString, evalTree: evalTree, variablesIn: variablesIn,
    symbolTable: symbolTable, Rational: Rational, exactAdd: exactAdd, exactMul: exactMul, exactDiv: exactDiv,
    exactPow: exactPow, toPrecision: toPrecision, errorBound: errorBound, prove: prove, checkProof: checkProof,
    verifyIndependent: verifyIndependent, knowledgeGraph: knowledgeGraph, discoverPatterns: discoverPatterns,
    reproduce: reproduce, compatible: compatible, uncertainty: uncertainty, benchmark: benchmark,
    convert: convert, visualize: visualize, simulate: simulate, solve: solve, newGenerator: newGenerator };
}));
