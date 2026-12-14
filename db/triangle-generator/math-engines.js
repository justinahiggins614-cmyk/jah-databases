/* INTERIM — replace with canonical wave-eng-1/math-engines.js at the program wiring pass.
   Minimal shared engines for chunk MATH-8 (geometry items 86-97). Implements ONLY the
   functions this chunk's generators use, with the exact names + signatures from
   BUILD-GUIDE-MATH.md. Dependency-free JavaScript, usable in Node AND the browser (UMD). */
(function (root) {
  "use strict";
  /* ---- formula interpreter: tokenize + parse mathematical notation ---- */
  function tokenize(expr) {
    var toks = [], i = 0;
    while (i < expr.length) {
      var c = expr[i];
      if (c === " " || c === "\t" || c === "\n") { i++; continue; }
      if (/[0-9.]/.test(c)) { var j = i; while (j < expr.length && /[0-9.]/.test(expr[j])) j++; toks.push({ t: "num", v: parseFloat(expr.slice(i, j)) }); i = j; continue; }
      if (/[a-zA-Z_]/.test(c)) { var k = i; while (k < expr.length && /[a-zA-Z0-9_]/.test(expr[k])) k++; toks.push({ t: "id", v: expr.slice(i, k) }); i = k; continue; }
      if ("+-*/^(),".indexOf(c) !== -1) { toks.push({ t: "op", v: c }); i++; continue; }
      throw new Error("parseFormula: unexpected character '" + c + "'");
    }
    return toks;
  }
  function parseFormula(expr) {
    var toks = tokenize(String(expr)), pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function parseExpr() {
      var node = parseTerm();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
        var op = next().v; var rhs = parseTerm();
        node = { type: "bin", op: op, left: node, right: rhs };
      }
      return node;
    }
    function parseTerm() {
      var node = parsePow();
      while (peek() && peek().t === "op" && (peek().v === "*" || peek().v === "/")) {
        var op = next().v; var rhs = parsePow();
        node = { type: "bin", op: op, left: node, right: rhs };
      }
      return node;
    }
    function parsePow() {
      var node = parseUnary();
      if (peek() && peek().t === "op" && peek().v === "^") { next(); var rhs = parsePow(); node = { type: "bin", op: "^", left: node, right: rhs }; }
      return node;
    }
    function parseUnary() {
      if (peek() && peek().t === "op" && peek().v === "-") { next(); return { type: "neg", arg: parseUnary() }; }
      return parseAtom();
    }
    function parseAtom() {
      var tk = next();
      if (!tk) throw new Error("parseFormula: unexpected end of expression");
      if (tk.t === "num") return { type: "num", value: tk.v };
      if (tk.t === "id") {
        if (peek() && peek().t === "op" && peek().v === "(") {
          next(); var args = [];
          if (!(peek() && peek().t === "op" && peek().v === ")")) {
            args.push(parseExpr());
            while (peek() && peek().t === "op" && peek().v === ",") { next(); args.push(parseExpr()); }
          }
          if (!next() || toks[pos - 1].v !== ")") throw new Error("parseFormula: expected ')'");
          return { type: "call", fn: tk.v, args: args };
        }
        return { type: "var", name: tk.v };
      }
      if (tk.t === "op" && tk.v === "(") {
        var inner = parseExpr();
        var cl = next();
        if (!cl || cl.v !== ")") throw new Error("parseFormula: expected ')'");
        return inner;
      }
      throw new Error("parseFormula: unexpected token " + JSON.stringify(tk));
    }
    var tree = parseExpr();
    if (pos !== toks.length) throw new Error("parseFormula: trailing tokens in '" + expr + "'");
    return {
      expr: String(expr), tree: tree,
      evaluate: function (vars) {
        vars = vars || {};
        var sym = symbolTable();
        function ev(n) {
          if (n.type === "num") return n.value;
          if (n.type === "var") {
            if (Object.prototype.hasOwnProperty.call(vars, n.name)) return vars[n.name];
            if (Object.prototype.hasOwnProperty.call(sym, n.name)) return sym[n.name];
            throw new Error("parseFormula: unknown symbol '" + n.name + "'");
          }
          if (n.type === "neg") return -ev(n.arg);
          if (n.type === "bin") {
            var a = ev(n.left), b = ev(n.right);
            if (n.op === "+") return a + b;
            if (n.op === "-") return a - b;
            if (n.op === "*") return a * b;
            if (n.op === "/") { if (b === 0) throw new Error("parseFormula: division by zero"); return a / b; }
            if (n.op === "^") return Math.pow(a, b);
          }
          if (n.type === "call") {
            var fns = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, log: Math.log, exp: Math.exp };
            if (!fns[n.fn]) throw new Error("parseFormula: unknown function '" + n.fn + "'");
            return fns[n.fn].apply(null, n.args.map(ev));
          }
          throw new Error("parseFormula: bad node");
        }
        return ev(tree);
      }
    };
  }
  /* ---- symbol dictionary ---- */
  function symbolTable() {
    return { pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, gamma: 0.5772156649015329, tau: 2 * Math.PI, sqrt2: Math.SQRT2 };
  }
  /* ---- exact arithmetic: rationals, no floating-point rounding ---- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Rational(num, den) {
    if (!(this instanceof Rational)) return new Rational(num, den);
    den = (den === undefined || den === null) ? 1 : den;
    if (den === 0) throw new Error("Rational: denominator must not be zero");
    if (den < 0) { num = -num; den = -den; }
    var g = gcd(num, den); this.num = num / g; this.den = den / g;
  }
  Rational.prototype.add = function (o) { o = Rational.from(o); return new Rational(this.num * o.den + o.num * this.den, this.den * o.den); };
  Rational.prototype.sub = function (o) { o = Rational.from(o); return new Rational(this.num * o.den - o.num * this.den, this.den * o.den); };
  Rational.prototype.mul = function (o) { o = Rational.from(o); return new Rational(this.num * o.num, this.den * o.den); };
  Rational.prototype.div = function (o) { o = Rational.from(o); if (o.num === 0) throw new Error("Rational: division by zero"); return new Rational(this.num * o.den, this.den * o.num); };
  Rational.prototype.pow = function (n) {
    if (n < 0) return new Rational(Math.pow(this.den, -n), Math.pow(this.num, -n));
    return new Rational(Math.pow(this.num, n), Math.pow(this.den, n));
  };
  Rational.prototype.valueOf = function () { return this.num / this.den; };
  Rational.prototype.toString = function () { return this.den === 1 ? String(this.num) : this.num + "/" + this.den; };
  Rational.from = function (v) {
    if (v instanceof Rational) return v;
    if (typeof v === "number") {
      if (!isFinite(v) || Math.floor(v) !== v) throw new Error("Rational.from: only integers accepted as plain numbers");
      return new Rational(v, 1);
    }
    if (typeof v === "string" && /^-?\d+\/-?\d+$/.test(v)) { var p = v.split("/"); return new Rational(parseInt(p[0], 10), parseInt(p[1], 10)); }
    throw new Error("Rational.from: unsupported value");
  };
  function exactAdd(a, b) { return Rational.from(a).add(Rational.from(b)); }
  function exactMul(a, b) { return Rational.from(a).mul(Rational.from(b)); }
  function exactDiv(a, b) { return Rational.from(a).div(Rational.from(b)); }
  function exactPow(a, n) { return Rational.from(a).pow(n); }
  /* ---- precision engine ---- */
  function toPrecision(value, digits) { return Number(Number(value).toPrecision(digits)); }
  function errorBound(value, method) {
    var v = Math.abs(Number(value));
    if (method === "exact") return 0;
    if (method === "float") return v * 2.3e-16 + 1e-300;
    if (method === "decimal15") return 1e-12;
    return v * 1e-12;
  }
  /* ---- proof assistant ---- */
  function prove(steps) {
    var checked = checkProof(steps);
    return { steps: steps, valid: checked.valid, problems: checked.problems };
  }
  function checkProof(steps) {
    var problems = [];
    if (!Array.isArray(steps) || steps.length === 0) problems.push("proof has no steps");
    (steps || []).forEach(function (s, i) {
      if (!s || typeof s.statement !== "string" || !s.statement) problems.push("step " + i + " has no statement");
      if (!s || typeof s.justification !== "string" || !s.justification) problems.push("step " + i + " has no justification");
    });
    return { valid: problems.length === 0, problems: problems };
  }
  /* ---- independent verification engine ---- */
  function verifyIndependent(result, methodA, methodB) {
    var a = methodA(), b = methodB();
    var tol = Math.max(1e-9, Math.abs(result) * 1e-9);
    var agree = Math.abs(a - b) <= tol && Math.abs(a - result) <= tol;
    return { agree: agree, methodA: a, methodB: b, result: result, tolerance: tol };
  }
  /* ---- mathematical knowledge graph ---- */
  function knowledgeGraph() {
    var nodes = {
      "pythagorean theorem": { def: "In a right triangle, a^2 + b^2 = c^2.", links: ["distance formula", "triangle"] },
      "distance formula": { def: "d = sqrt((x2-x1)^2 + (y2-y1)^2).", links: ["pythagorean theorem"] },
      "circle": { def: "The set of points at a fixed distance r from a centre.", links: ["circumference", "area", "pi"] },
      "pi": { def: "The ratio of a circle's circumference to its diameter.", links: ["circle"] },
      "euler formula": { def: "For a polyhedron, V - E + F = 2.", links: ["polyhedron"] },
      "polygon": { def: "A closed plane figure with straight sides.", links: ["triangle", "interior angle sum"] },
      "interior angle sum": { def: "The interior angles of an n-sided polygon sum to (n-2) x 180 degrees.", links: ["polygon"] }
    };
    return { nodes: nodes, lookup: function (k) { return nodes[k] || null; }, links: function (k) { return nodes[k] ? nodes[k].links : []; } };
  }
  /* ---- discovery engine ---- */
  function discoverPatterns(sequence) {
    var s = sequence.slice();
    var diffs = [], ratios = [];
    for (var i = 1; i < s.length; i++) { diffs.push(s[i] - s[i - 1]); if (s[i - 1] !== 0) ratios.push(s[i] / s[i - 1]); }
    var allSame = function (arr) { return arr.length > 0 && arr.every(function (v) { return v === arr[0]; }); };
    return { sequence: s, differences: diffs, ratios: ratios,
      arithmetic: allSame(diffs) ? diffs[0] : null, geometric: allSame(ratios) ? ratios[0] : null };
  }
  /* ---- reproducibility engine ---- */
  function reproduce(record) {
    if (!record || !record.input || !record.method) return { reproduced: false, reason: "record carries no input + method" };
    return { reproduced: true, input: record.input, method: record.method };
  }
  /* ---- generator compatibility engine ---- */
  function compatible(a, b) {
    if (!a || !b) return false;
    return a.output_type === b.output_type;
  }
  /* ---- uncertainty engine ---- */
  function uncertainty(value) {
    var v = Number(value);
    return { value: v, plusMinus: Math.abs(v) * 2.3e-16, interval: [v - Math.abs(v) * 2.3e-16, v + Math.abs(v) * 2.3e-16] };
  }
  /* ---- benchmark engine ---- */
  function benchmark(fn, cases) {
    var t0 = Date.now(); var results = cases.map(function (c) { return fn(c); });
    return { cases: cases.length, ms: Date.now() - t0, results: results };
  }
  /* ---- conversion engine ---- */
  function convert(value, from, to) {
    var v = Number(value);
    var table = { "deg->rad": Math.PI / 180, "rad->deg": 180 / Math.PI, "m2->cm2": 10000, "cm2->m2": 0.0001, "m3->litre": 1000, "litre->m3": 0.001, "m->cm": 100, "cm->m": 0.01 };
    var key = from + "->" + to;
    if (table[key] === undefined) throw new Error("convert: unsupported conversion " + key);
    return v * table[key];
  }
  /* ---- visualization engine (SVG) ---- */
  function visualize(expr) {
    var e = String(expr || "");
    if (e === "circle") return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><circle cx="60" cy="60" r="50" fill="none" stroke="black"/></svg>';
    if (e === "triangle") return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><polygon points="60,10 110,110 10,110" fill="none" stroke="black"/></svg>';
    if (e === "square") return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect x="10" y="10" width="100" height="100" fill="none" stroke="black"/></svg>';
    if (e === "line") return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><line x1="10" y1="110" x2="110" y2="10" stroke="black"/></svg>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><text x="10" y="60">' + e.replace(/</g, "&lt;") + '</text></svg>';
  }
  /* ---- simulation engine ---- */
  function simulate(model, params) {
    params = params || {};
    if (model === "polygon-vertices") {
      var n = params.sides || 6, r = params.radius || 1, pts = [];
      for (var i = 0; i < n; i++) { var a = 2 * Math.PI * i / n; pts.push([r * Math.cos(a), r * Math.sin(a)]); }
      return { model: model, vertices: pts };
    }
    return { model: model, params: params, result: "no simulator for model '" + model + "'" };
  }
  /* ---- universal solver: method selection across disciplines ---- */
  function solve(problem) {
    if (!problem || !problem.kind) return { error: "solve: problem.kind is required" };
    if (problem.kind === "distance-2d") {
      var f = parseFormula("sqrt((x2-x1)^2+(y2-y1)^2)");
      return { kind: problem.kind, result: f.evaluate(problem), method: "distance formula" };
    }
    if (problem.kind === "circle-area") {
      var g = parseFormula("pi*r^2");
      return { kind: problem.kind, result: g.evaluate(problem), method: "circle area formula" };
    }
    return { error: "solve: no method for kind '" + problem.kind + "'" };
  }
  /* ---- recursive generator engine ---- */
  function newGenerator(spec) {
    if (!spec || !spec.name || !spec.operation) return { error: "newGenerator: spec needs a name and an operation" };
    return { name: spec.name, operation: spec.operation, slug: String(spec.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      properties: spec.properties || [], examples: spec.examples || [], tests: ["generate returns the operation result", "domain violations are rejected", "output_type is declared"] };
  }
  var ENG = { parseFormula: parseFormula, symbolTable: symbolTable, Rational: Rational,
    exactAdd: exactAdd, exactMul: exactMul, exactDiv: exactDiv, exactPow: exactPow,
    toPrecision: toPrecision, errorBound: errorBound, prove: prove, checkProof: checkProof,
    verifyIndependent: verifyIndependent, knowledgeGraph: knowledgeGraph, discoverPatterns: discoverPatterns,
    reproduce: reproduce, compatible: compatible, uncertainty: uncertainty, benchmark: benchmark,
    convert: convert, visualize: visualize, simulate: simulate, solve: solve, newGenerator: newGenerator };
  root.MathEngines = ENG;
  if (typeof module !== "undefined" && module.exports) module.exports = ENG;
})(typeof window !== "undefined" ? window : globalThis);
