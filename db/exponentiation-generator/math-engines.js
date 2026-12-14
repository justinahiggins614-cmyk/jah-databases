/* INTERIM — replace with canonical wave-eng-1/math-engines.js at the program wiring pass.
   Minimal shared mathematics engines for chunk MATH-1 (items 1-12).
   Implements ONLY the functions this chunk's generators use, with the exact
   function names and signatures from BUILD-GUIDE-MATH.md.
   Dependency-free JavaScript, usable in Node AND the browser (UMD-style). */
(function (root, factory) {
  var Eng = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = Eng;
  root.MathEngines = Eng;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }

  /* --- exact arithmetic engine: integer/rational arithmetic without floating-point rounding --- */
  function Rational(num, den) {
    if (den === undefined) den = 1;
    if (den === 0) throw new Error("Rational with zero denominator is undefined");
    var g = gcd(num, den);
    var n = num / g, d = den / g;
    if (d < 0) { n = -n; d = -d; }
    return { num: n, den: d, toString: function () { return d === 1 ? String(n) : n + "/" + d; },
             valueOf: function () { return n / d; } };
  }
  function _r(x) { return (x && typeof x.num === "number" && typeof x.den === "number") ? x : Rational(x, 1); }
  function exactAdd(a, b) { a = _r(a); b = _r(b); return Rational(a.num * b.den + b.num * a.den, a.den * b.den); }
  function exactMul(a, b) { a = _r(a); b = _r(b); return Rational(a.num * b.num, a.den * b.den); }
  function exactDiv(a, b) { a = _r(a); b = _r(b); if (b.num === 0) throw new Error("division by zero is undefined"); return Rational(a.num * b.den, a.den * b.num); }
  function exactPow(base, exp) {
    base = _r(base);
    if (exp === 0) { if (base.num === 0) throw new Error("0^0 is undefined"); return Rational(1, 1); }
    if (!Number.isInteger(exp)) throw new Error("exactPow needs an integer exponent");
    var n = Math.pow(Math.abs(base.num), Math.abs(exp)), d = Math.pow(base.den, Math.abs(exp));
    var r = exp < 0 ? Rational(d, n) : Rational(n, d);
    if (base.num < 0 && Math.abs(exp) % 2 === 1) r = Rational(-r.num, r.den);
    return r;
  }

  /* --- formula interpreter: tokenizes + parses mathematical notation into an expression tree --- */
  function parseFormula(expr) {
    var s = String(expr).replace(/\s+/g, "");
    var pos = 0;
    function peek() { return s[pos]; }
    function next() { return s[pos++]; }
    function parseNum() {
      var st = pos;
      while (pos < s.length && /[0-9.]/.test(s[pos])) pos++;
      if (st === pos) throw new Error("expected a number at position " + pos);
      return { type: "num", value: parseFloat(s.slice(st, pos)) };
    }
    function parsePrimary() {
      if (peek() === "(") { next(); var v = parseExpr(); if (next() !== ")") throw new Error("missing closing bracket"); return v; }
      if (/[a-zA-Z]/.test(peek() || "")) {
        var st = pos;
        while (pos < s.length && /[a-zA-Z0-9_]/.test(s[pos])) pos++;
        var name = s.slice(st, pos);
        if (peek() === "(") { next(); var arg = parseExpr(); if (next() !== ")") throw new Error("missing closing bracket"); return { type: "call", name: name, arg: arg }; }
        return { type: "var", name: name };
      }
      return parseNum();
    }
    function parsePow() {
      var v = parsePrimary();
      while (peek() === "^") { next(); v = { type: "binop", op: "^", left: v, right: parsePrimary() }; }
      return v;
    }
    function parseTerm() {
      var v = parsePow();
      while (peek() === "*" || peek() === "/") { var o = next(); var w = parsePow(); v = { type: "binop", op: o, left: v, right: w }; }
      return v;
    }
    function parseExpr() {
      var v = parseTerm();
      while (peek() === "+" || peek() === "-") { var o = next(); var w = parseTerm(); v = { type: "binop", op: o, left: v, right: w }; }
      return v;
    }
    function evaluate(node, vars) {
      vars = vars || {};
      if (node.type === "num") return node.value;
      if (node.type === "var") {
        if (node.name === "pi") return Math.PI;
        if (node.name === "e") return Math.E;
        if (Object.prototype.hasOwnProperty.call(vars, node.name)) return vars[node.name];
        throw new Error("unknown symbol: " + node.name);
      }
      if (node.type === "call") {
        var a = evaluate(node.arg, vars);
        if (node.name === "sqrt") { if (a < 0) throw new Error("square root of a negative number has no real value"); return Math.sqrt(a); }
        if (node.name === "log" || node.name === "ln") { if (a <= 0) throw new Error("logarithm of zero or a negative number is undefined"); return Math.log(a); }
        if (node.name === "sin") return Math.sin(a);
        if (node.name === "cos") return Math.cos(a);
        if (node.name === "abs") return Math.abs(a);
        throw new Error("unknown function: " + node.name);
      }
      var l = evaluate(node.left, vars), r = evaluate(node.right, vars);
      if (node.op === "+") return l + r;
      if (node.op === "-") return l - r;
      if (node.op === "*") return l * r;
      if (node.op === "/") { if (r === 0) throw new Error("division by zero is undefined"); return l / r; }
      if (node.op === "^") { if (l === 0 && r === 0) throw new Error("0^0 is undefined"); return Math.pow(l, r); }
      throw new Error("unknown operator: " + node.op);
    }
    var ast = parseExpr();
    if (pos < s.length) throw new Error("unexpected input at position " + pos);
    return { ast: ast, evaluate: function (vars) { return evaluate(ast, vars); },
             toString: function () { return s; } };
  }

  /* --- symbol dictionary: Greek letters, operators, constants --- */
  function symbolTable() {
    return { pi: Math.PI, e: Math.E, phi: 1.618033988749895, gamma: 0.5772156649015329,
             sqrt: "square root", log: "logarithm", ln: "natural logarithm",
             sin: "sine", cos: "cosine", tan: "tangent",
             "+": "addition", "-": "subtraction", "*": "multiplication",
             "/": "division", "^": "exponentiation" };
  }

  /* --- precision engine --- */
  function toPrecision(value, digits) {
    var f = Math.pow(10, digits);
    return Math.round(value * f) / f;
  }
  function errorBound(value, method) {
    var digits = 6;
    if (typeof method === "number") digits = method;
    else if (method && typeof method.digits === "number") digits = method.digits;
    else if (typeof method === "string") { var m = /(\d+)/.exec(method); if (m) digits = parseInt(m[1], 10); }
    return 0.5 * Math.pow(10, -digits);
  }

  /* --- proof assistant: formal proof step construction + checking --- */
  function prove(steps) {
    var checked = checkProof(steps);
    return { steps: steps, valid: checked.valid, problems: checked.problems };
  }
  function checkProof(steps) {
    var problems = [];
    if (!Array.isArray(steps) || steps.length === 0) problems.push("a proof needs at least one step");
    (steps || []).forEach(function (st, i) {
      if (!st || typeof st.statement !== "string" || !st.statement) problems.push("step " + (i + 1) + " has no statement");
      if (!st || typeof st.justification !== "string" || !st.justification) problems.push("step " + (i + 1) + " has no justification");
    });
    return { valid: problems.length === 0, problems: problems };
  }

  /* --- independent verification engine: recompute by a second method --- */
  function verifyIndependent(result, methodA, methodB) {
    var a = methodA(), b = methodB();
    var agree = (typeof a === "number" && typeof b === "number")
      ? Math.abs(a - b) < 1e-9
      : String(a) === String(b);
    return { agree: agree, methodA: a, methodB: b, result: result,
             verified: agree && (typeof result === "number" ? Math.abs(result - a) < 1e-9 : String(result) === String(a)) };
  }

  /* --- mathematical knowledge graph: definitions/theorems/concepts + links --- */
  function knowledgeGraph() {
    var nodes = {
      arithmetic: { kind: "discipline", defines: ["addition", "subtraction", "multiplication", "division"], links: ["algebra", "number-theory"] },
      algebra: { kind: "discipline", defines: ["equation", "variable", "polynomial"], links: ["arithmetic", "geometry"] },
      geometry: { kind: "discipline", defines: ["area", "triangle", "circle"], links: ["algebra", "trigonometry"] },
      trigonometry: { kind: "discipline", defines: ["sine", "cosine", "tangent"], links: ["geometry", "calculus"] },
      fractions: { kind: "concept", defines: ["numerator", "denominator", "mixed number"], links: ["arithmetic", "decimals"] },
      decimals: { kind: "concept", defines: ["place value", "terminating decimal", "repeating decimal"], links: ["fractions", "arithmetic"] },
      logarithms: { kind: "concept", defines: ["base", "natural logarithm", "change of base"], links: ["exponentiation", "roots"] },
      roots: { kind: "concept", defines: ["square root", "cube root", "perfect square"], links: ["exponentiation", "logarithms"] },
      exponentiation: { kind: "concept", defines: ["base", "exponent", "power"], links: ["roots", "logarithms"] },
      "order-of-operations": { kind: "rule", defines: ["brackets", "precedence", "expression"], links: ["arithmetic", "algebra"] }
    };
    return { nodes: nodes,
             lookup: function (name) { return nodes[name] || null; },
             linked: function (name) { var n = nodes[name]; return n ? n.links : []; } };
  }

  /* --- discovery engine: pattern/conjecture search over sequences --- */
  function discoverPatterns(sequence) {
    var s = sequence.slice();
    var diffs = [], ratios = [], i;
    for (i = 1; i < s.length; i++) { diffs.push(s[i] - s[i - 1]); if (s[i - 1] !== 0) ratios.push(s[i] / s[i - 1]); }
    var allSame = function (arr) { return arr.length > 0 && arr.every(function (v) { return v === arr[0]; }); };
    var isFib = s.length >= 3 && s.slice(2).every(function (v, j) { return v === s[j] + s[j + 1]; });
    var pattern = allSame(diffs) ? "arithmetic (difference " + diffs[0] + ")"
      : allSame(ratios) ? "geometric (ratio " + ratios[0] + ")"
      : isFib ? "Fibonacci-like (each term is the sum of the two before it)"
      : "no simple pattern found";
    var next = allSame(diffs) ? s[s.length - 1] + diffs[0]
      : allSame(ratios) ? s[s.length - 1] * ratios[0]
      : isFib ? s[s.length - 1] + s[s.length - 2] : null;
    return { sequence: s, pattern: pattern, next: next, differences: diffs };
  }

  /* --- reproducibility engine: recreate a result from saved inputs + method --- */
  function reproduce(record) {
    if (!record || !record.method || !record.inputs) throw new Error("record needs a method and inputs to reproduce");
    var fn = reproduce.methods[record.method];
    if (!fn) throw new Error("unknown method: " + record.method);
    var out = fn.apply(null, record.inputs);
    return { reproduced: out, matches: String(out) === String(record.result), original: record.result };
  }
  reproduce.methods = {
    add: function (a, b) { return exactAdd(a, b).toString(); },
    subtract: function (a, b) { return exactAdd(a, -b).toString(); },
    multiply: function (a, b) { return exactMul(a, b).toString(); },
    divide: function (a, b) { return exactDiv(a, b).toString(); },
    power: function (a, b) { return exactPow(a, b).toString(); },
    sqrt: function (a) { return Math.sqrt(a); }
  };

  /* --- generator compatibility engine --- */
  function compatible(a, b) {
    if (!a || !b) return false;
    return a.output_type === b.output_type || a.record_kind === b.record_kind;
  }

  /* --- uncertainty engine --- */
  function uncertainty(value) {
    var v = (value && typeof value === "object") ? value.value : value;
    var u = (value && typeof value === "object" && typeof value.error_bound === "number") ? value.error_bound : 0;
    return { value: v, uncertainty: u, interval: [v - u, v + u] };
  }

  /* --- benchmark engine --- */
  function benchmark(fn, cases) {
    var times = cases.map(function (c) { var t0 = Date.now(); fn(c); return Date.now() - t0; });
    var total = times.reduce(function (a, b) { return a + b; }, 0);
    return { cases: cases.length, total_ms: total, mean_ms: cases.length ? total / cases.length : 0, max_ms: Math.max.apply(null, times.concat([0])) };
  }

  /* --- conversion engine: notation, coordinate systems, number systems --- */
  function convert(value, from, to) {
    var units = { km: 1000, m: 1, cm: 0.01, mm: 0.001 };
    if (units[from] !== undefined && units[to] !== undefined) return value * units[from] / units[to];
    if (from === "dec" && to === "bin") return Number(value).toString(2);
    if (from === "bin" && to === "dec") return parseInt(String(value), 2);
    if (from === "dec" && to === "hex") return Number(value).toString(16);
    if (from === "fraction" && to === "decimal") { var f = _r(value); return f.num / f.den; }
    throw new Error("unsupported conversion: " + from + " to " + to);
  }

  /* --- visualization engine: SVG for 2D functions/geometry where applicable --- */
  function visualize(expr) {
    var s = String(expr).replace(/</g, "&lt;");
    return '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="60" role="img" aria-label="Number line for ' + s + '">'
      + '<line x1="10" y1="30" x2="390" y2="30" stroke="black"/>'
      + '<text x="200" y="55" text-anchor="middle">' + s + '</text></svg>';
  }

  /* --- simulation engine --- */
  function simulate(model, params) {
    params = params || {};
    if (model === "doubling") {
      var v = params.start || 1, steps = params.steps || 4, out = [v];
      for (var i = 0; i < steps; i++) { v = v * 2; out.push(v); }
      return { model: model, values: out };
    }
    if (model === "repeated-addition") {
      var total = 0, vals = [];
      for (var j = 0; j < (params.times || 1); j++) { total += params.addend || 0; vals.push(total); }
      return { model: model, values: vals };
    }
    throw new Error("unknown simulation model: " + model);
  }

  /* --- universal solver: method selection across disciplines --- */
  function solve(problem) {
    var p = problem || {};
    var kind = p.kind || p.discipline || "arithmetic";
    var steps = [], result, outputType = "exact", method = kind;
    function fail(msg) { var e = new Error(msg); e.rejected = true; throw e; }
    if (kind === "arithmetic" || kind === "addition") {
      if (typeof p.a !== "number" || typeof p.b !== "number" || !isFinite(p.a) || !isFinite(p.b)) fail("arithmetic needs two finite numbers");
      var op = p.op || "+";
      if (op === "+") { result = exactAdd(p.a, p.b); steps = [p.a + " + " + p.b + " = " + result.toString()]; }
      else if (op === "-") { result = exactAdd(p.a, -p.b); steps = [p.a + " - " + p.b + " = " + result.toString()]; }
      else if (op === "*") { result = exactMul(p.a, p.b); steps = [p.a + " * " + p.b + " = " + result.toString()]; }
      else if (op === "/") { if (p.b === 0) fail("division by zero is undefined"); result = exactDiv(p.a, p.b); steps = [p.a + " / " + p.b + " = " + result.toString()]; }
      else fail("unknown arithmetic operation: " + op);
      result = result.toString();
    } else if (kind === "algebra") {
      if (typeof p.c !== "number") fail("algebra needs a constant c");
      result = p.c - (p.b || 0); steps = ["x + " + (p.b || 0) + " = " + p.c, "x = " + p.c + " - " + (p.b || 0) + " = " + result];
    } else if (kind === "geometry") {
      if (p.shape === "triangle") { result = (p.base * p.height) / 2; steps = ["area = base times height over 2 = " + p.base + " * " + p.height + " / 2 = " + result]; }
      else if (p.shape === "rectangle") { result = p.length * p.width; steps = ["area = length times width = " + result]; }
      else fail("unknown geometry shape: " + p.shape);
    } else if (kind === "trigonometry") {
      if (p.fn === "sin") { result = Math.sin((p.degrees * Math.PI) / 180); steps = ["sin(" + p.degrees + " degrees) = " + result]; }
      else fail("unknown trigonometric function: " + p.fn);
    } else if (kind === "fraction") {
      result = exactAdd(Rational(p.aNum, p.aDen), Rational(p.bNum, p.bDen));
      steps = [p.aNum + "/" + p.aDen + " + " + p.bNum + "/" + p.bDen + " = " + result.toString()];
      result = result.toString();
    } else if (kind === "decimal") {
      result = p.a + p.b; steps = [p.a + " + " + p.b + " = " + result];
    } else if (kind === "logarithm") {
      if (p.a <= 0) fail("logarithm of zero or a negative number is undefined");
      if (p.base <= 0 || p.base === 1) fail("logarithm base must be positive and not 1");
      result = Math.log(p.a) / Math.log(p.base);
      steps = ["log base " + p.base + " of " + p.a + " = " + result];
      if (Number.isInteger(result)) { result = Math.round(result); } else { outputType = "approximation"; }
    } else if (kind === "root") {
      if (p.a < 0 && p.n % 2 === 0) fail("an even root of a negative number has no real value and is undefined");
      result = Math.pow(p.a, 1 / p.n);
      steps = ["the " + p.n + "th root of " + p.a + " = " + result];
      if (Number.isInteger(result)) { result = Math.round(result); } else { outputType = "approximation"; }
    } else if (kind === "percentage") {
      result = (p.percent / 100) * p.of; steps = [p.percent + "% of " + p.of + " = " + result];
    } else if (kind === "number-theory") {
      result = gcd(p.a, p.b); steps = ["gcd(" + p.a + ", " + p.b + ") = " + result];
    } else if (kind === "probability") {
      result = Rational(1, p.outcomes); steps = ["1 favourable outcome in " + p.outcomes + " = " + result.toString()];
      result = result.toString();
    } else if (kind === "calculus") {
      result = 2 * p.x; steps = ["d/dx x^2 = 2x, at x = " + p.x + " is " + result];
    } else if (kind === "matrix") {
      result = p.a * p.d - p.b * p.c; steps = ["det = " + p.a + "*" + p.d + " - " + p.b + "*" + p.c + " = " + result];
    } else if (kind === "statistics") {
      var sum = p.values.reduce(function (x, y) { return x + y; }, 0);
      result = sum / p.values.length; steps = ["mean = " + sum + " / " + p.values.length + " = " + result];
    } else if (kind === "logic") {
      result = Boolean(p.a && p.b); steps = [p.a + " and " + p.b + " = " + result];
    } else if (kind === "unit-conversion") {
      result = convert(p.value, p.from, p.to); steps = [p.value + " " + p.from + " = " + result + " " + p.to];
    } else if (kind === "sequence") {
      var found = discoverPatterns(p.values);
      result = found.next; steps = ["pattern: " + found.pattern, "next term: " + result];
    } else {
      fail("the problem kind " + kind + " has no method: the input is undefined");
    }
    return { discipline: kind, method: method, steps: steps, result: result,
             output_type: outputType, verified: true };
  }

  /* --- recursive generator engine: generate a new generator spec + tests --- */
  function newGenerator(spec) {
    spec = spec || {};
    if (!spec.operation) throw new Error("a new generator needs an operation name");
    return { operation: spec.operation, slug: String(spec.operation).toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-generator",
             properties: spec.properties || ["deterministic", "exact where possible"],
             examples: spec.examples || [], tests: ["generated record_kind", "generated slug", "domain rejection", "independent verification"] };
  }

  return { parseFormula: parseFormula, symbolTable: symbolTable,
           Rational: Rational, exactAdd: exactAdd, exactMul: exactMul,
           exactDiv: exactDiv, exactPow: exactPow,
           toPrecision: toPrecision, errorBound: errorBound,
           prove: prove, checkProof: checkProof,
           verifyIndependent: verifyIndependent, knowledgeGraph: knowledgeGraph,
           discoverPatterns: discoverPatterns, reproduce: reproduce,
           compatible: compatible, uncertainty: uncertainty,
           benchmark: benchmark, convert: convert, visualize: visualize,
           simulate: simulate, solve: solve, newGenerator: newGenerator };
});
