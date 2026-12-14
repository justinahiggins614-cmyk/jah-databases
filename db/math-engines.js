/* math-engines.js — Shared mathematics engines for the Universal Mathematics
 * Generator System (program home: ~/workspace/hidden_files/
 * universal-mathematics-generators-2026-12-04/).
 *
 * Canonical shared engine (wave-eng-1). Dependency-free JavaScript, UMD-style:
 * works in Node via require() AND in the browser via <script> (no Node-only
 * APIs, no external dependencies). Version 1.0.0, 2026-12-04.
 *
 * Exposes: parseFormula, symbolTable, Rational, exactAdd, exactMul, exactDiv,
 * exactPow, toPrecision, errorBound, prove, checkProof, verifyIndependent,
 * knowledgeGraph, discoverPatterns, reproduce, compatible, uncertainty,
 * benchmark, convert, visualize, simulate, solve, newGenerator.
 *
 * Honesty notes: the proof assistant checks only the documented step format
 * and the listed inference rules; the solver covers only the listed problem
 * types; pattern discovery reports "none found" rather than inventing a
 * pattern; error bounds are returned as null with a reason when the data
 * needed to derive them is not supplied.
 */
(function (root, factory) {
  if (typeof module === 'object' && module !== null && typeof module.exports === 'object') {
    module.exports = factory();
  } else {
    root.MathEngines = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* ---------------- small shared helpers ---------------- */

  function fail(msg) { throw new Error(msg); }

  function isFiniteNumber(x) {
    return typeof x === 'number' && Number.isFinite(x);
  }

  function needFiniteNumber(x, what) {
    if (!isFiniteNumber(x)) fail(what + ' must be a finite number, got ' + String(x));
    return x;
  }

  function deepEqual(a, b, tol) {
    if (typeof tol === 'number' && isFiniteNumber(a) && isFiniteNumber(b)) {
      return Math.abs(a - b) <= tol;
    }
    if (a === b) return true;
    if (a === null || b === null || typeof a !== typeof b) return false;
    if (typeof a === 'object') {
      var ka = Object.keys(a), kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      for (var i = 0; i < ka.length; i++) {
        if (!deepEqual(a[ka[i]], b[ka[i]], tol)) return false;
      }
      return true;
    }
    return false;
  }

  /* ---------------- formula parser (parseFormula) ----------------
   * Grammar: expr := term (('+'|'-') term)*
   *          term := factor (('*'|'/'|implicit) factor)*
   *          factor := unary ('^' factor)?        (right-associative ^)
   *          unary := '-' unary | primary
   *          primary := number | constant | variable | function '(' expr ')'
   *                     | '(' expr ')'
   * Implicit multiplication: 2x, 2(x+1), (x+1)(x-1), 2 sin(x).
   * Functions: sin cos tan asin acos atan log ln log10 sqrt exp abs.
   * Constants: pi, e, phi, gamma, tau (also unicode pi, phi, gamma, tau).
   * Tree nodes: {type:'number',value} {type:'variable',name}
   * {type:'constant',name,value} {type:'call',name,arg}
   * {type:'binary',op,left,right} {type:'unary',op:'-',arg}
   */
  var CONSTANTS = {
    pi: Math.PI, 'π': Math.PI,
    e: Math.E,
    phi: (1 + Math.sqrt(5)) / 2, 'φ': (1 + Math.sqrt(5)) / 2,
    gamma: 0.5772156649015329, 'γ': 0.5772156649015329,
    tau: 2 * Math.PI, 'τ': 2 * Math.PI
  };

  var FUNCTIONS = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln',
    'log10', 'sqrt', 'exp', 'abs'];

  function tokenizeFormula(src) {
    if (typeof src !== 'string' || src.trim() === '') {
      fail('parseFormula: expression must be a non-empty string');
    }
    var s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
      .replace(/√/g, 'sqrt');
    var tokens = [], i = 0;
    while (i < s.length) {
      var ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        var m = /^[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?/.exec(s.slice(i));
        if (!m) fail('parseFormula: malformed number at position ' + i + ' in "' + src + '"');
        tokens.push({ kind: 'number', value: parseFloat(m[0]), pos: i });
        i += m[0].length;
        continue;
      }
      if (/[A-Za-z_α-ωΑ-Ωπφγτ]/.test(ch)) {
        var id = /^[A-Za-z_α-ωΑ-Ωπφγτ][A-Za-z0-9_α-ωΑ-Ωπφγτ]*/.exec(s.slice(i))[0];
        tokens.push({ kind: 'name', value: id, pos: i });
        i += id.length;
        continue;
      }
      if ('+-*/^(),'.indexOf(ch) >= 0) {
        tokens.push({ kind: 'op', value: ch, pos: i });
        i++;
        continue;
      }
      fail('parseFormula: unexpected character "' + ch + '" at position ' + i + ' in "' + src + '"');
    }
    tokens.push({ kind: 'end', value: '', pos: s.length });
    return tokens;
  }

  function parseFormula(expr) {
    var tokens = tokenizeFormula(expr), pos = 0;
    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }
    function expectOp(v) {
      var t = next();
      if (t.kind !== 'op' || t.value !== v) {
        fail('parseFormula: expected "' + v + '" at position ' + t.pos + ' in "' + expr + '"');
      }
    }
    function parseExpr() {
      var node = parseTerm();
      while (peek().kind === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = next().value;
        node = { type: 'binary', op: op, left: node, right: parseTerm() };
      }
      return node;
    }
    function parseTerm() {
      var node = parseFactor();
      for (;;) {
        var t = peek();
        if (t.kind === 'op' && (t.value === '*' || t.value === '/')) {
          next();
          node = { type: 'binary', op: t.value, left: node, right: parseFactor() };
        } else if (t.kind === 'number' || t.kind === 'name' ||
            (t.kind === 'op' && t.value === '(')) {
          // implicit multiplication: 2x, 2(x+1), (x+1)(x-1)
          node = { type: 'binary', op: '*', left: node, right: parseFactor() };
        } else {
          return node;
        }
      }
    }
    function parseFactor() {
      var node = parseUnary();
      if (peek().kind === 'op' && peek().value === '^') {
        next();
        node = { type: 'binary', op: '^', left: node, right: parseFactor() };
      }
      return node;
    }
    function parseUnary() {
      if (peek().kind === 'op' && peek().value === '-') {
        next();
        return { type: 'unary', op: '-', arg: parseUnary() };
      }
      if (peek().kind === 'op' && peek().value === '+') { next(); return parseUnary(); }
      return parsePrimary();
    }
    function parsePrimary() {
      var t = peek();
      if (t.kind === 'number') {
        next();
        return { type: 'number', value: t.value };
      }
      if (t.kind === 'op' && t.value === '(') {
        next();
        var node = parseExpr();
        expectOp(')');
        return node;
      }
      if (t.kind === 'name') {
        next();
        var name = t.value;
        if (peek().kind === 'op' && peek().value === '(') {
          if (FUNCTIONS.indexOf(name) < 0) {
            fail('parseFormula: unknown function "' + name + '" at position ' + t.pos + ' in "' + expr + '"');
          }
          next();
          var arg = parseExpr();
          expectOp(')');
          return { type: 'call', name: name, arg: arg };
        }
        if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) {
          return { type: 'constant', name: name, value: CONSTANTS[name] };
        }
        if (FUNCTIONS.indexOf(name) >= 0) {
          fail('parseFormula: function "' + name + '" used without parentheses at position ' + t.pos + ' in "' + expr + '"');
        }
        return { type: 'variable', name: name };
      }
      fail('parseFormula: unexpected token at position ' + t.pos + ' in "' + expr + '"');
    }
    var tree = parseExpr();
    if (peek().kind !== 'end') {
      fail('parseFormula: unexpected trailing input at position ' + peek().pos + ' in "' + expr + '"');
    }
    return tree;
  }

  /* internal: render a tree back to infix text (precedence-aware) */
  var PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  function treeToString(node) {
    if (node.type === 'number') return String(node.value);
    if (node.type === 'variable' || node.type === 'constant') return node.name;
    if (node.type === 'call') return node.name + '(' + treeToString(node.arg) + ')';
    if (node.type === 'unary') {
      var inner = treeToString(node.arg);
      return node.arg.type === 'binary' ? '-(' + inner + ')' : '-' + inner;
    }
    if (node.type === 'binary') {
      var l = treeToString(node.left), r = treeToString(node.right);
      if (node.left.type === 'binary' && PRECEDENCE[node.left.op] < PRECEDENCE[node.op]) l = '(' + l + ')';
      if (node.right.type === 'binary' &&
        (PRECEDENCE[node.right.op] < PRECEDENCE[node.op] ||
          (node.op === '^' && PRECEDENCE[node.right.op] <= PRECEDENCE[node.op]) ||
          ((node.op === '-' || node.op === '/') && PRECEDENCE[node.right.op] <= PRECEDENCE[node.op]))) {
        r = '(' + r + ')';
      }
      return l + ' ' + node.op + ' ' + r;
    }
    return '?';
  }

  /* internal: evaluate a tree with variables {name: number} */
  function evalTree(node, vars) {
    vars = vars || {};
    switch (node.type) {
      case 'number': return node.value;
      case 'constant': return node.value;
      case 'variable': {
        if (!Object.prototype.hasOwnProperty.call(vars, node.name)) {
          fail('evaluation: no value supplied for variable "' + node.name + '"');
        }
        var v = vars[node.name];
        if (!isFiniteNumber(v)) fail('evaluation: variable "' + node.name + '" must be a finite number');
        return v;
      }
      case 'unary': return -evalTree(node.arg, vars);
      case 'call': {
        var a = evalTree(node.arg, vars);
        switch (node.name) {
          case 'sin': return Math.sin(a);
          case 'cos': return Math.cos(a);
          case 'tan': return Math.tan(a);
          case 'asin': if (a < -1 || a > 1) fail('evaluation: asin out of domain'); return Math.asin(a);
          case 'acos': if (a < -1 || a > 1) fail('evaluation: acos out of domain'); return Math.acos(a);
          case 'atan': return Math.atan(a);
          case 'log': case 'ln': if (a <= 0) fail('evaluation: log of non-positive number'); return Math.log(a);
          case 'log10': if (a <= 0) fail('evaluation: log10 of non-positive number'); return Math.log10(a);
          case 'sqrt': if (a < 0) fail('evaluation: sqrt of negative number (real domain)'); return Math.sqrt(a);
          case 'exp': return Math.exp(a);
          case 'abs': return Math.abs(a);
          default: fail('evaluation: unknown function "' + node.name + '"');
        }
      }
      case 'binary': {
        var l = evalTree(node.left, vars), r = evalTree(node.right, vars);
        switch (node.op) {
          case '+': return l + r;
          case '-': return l - r;
          case '*': return l * r;
          case '/': if (r === 0) fail('evaluation: division by zero'); return l / r;
          case '^': return Math.pow(l, r);
          default: fail('evaluation: unknown operator "' + node.op + '"');
        }
      }
      default: fail('evaluation: unknown tree node type "' + node.type + '"');
    }
  }

  function variablesIn(node, out) {
    out = out || [];
    if (node.type === 'variable' && out.indexOf(node.name) < 0) out.push(node.name);
    if (node.left) variablesIn(node.left, out);
    if (node.right) variablesIn(node.right, out);
    if (node.arg) variablesIn(node.arg, out);
    return out;
  }

  /* ---------------- symbol table ---------------- */
  function symbolTable() {
    var greekNames = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta',
      'theta', 'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'omicron', 'pi',
      'rho', 'sigma', 'tau', 'upsilon', 'phi', 'chi', 'psi', 'omega'];
    var greekSymbols = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ',
      'μ', 'ν', 'ξ', 'ο', 'π', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω'];
    var greek = greekNames.map(function (name, i) {
      return { symbol: greekSymbols[i], name: name, kind: 'greek-letter',
        meaning: 'Greek letter ' + name };
    });
    var operators = [
      { symbol: '+', name: 'plus', kind: 'operator', meaning: 'addition' },
      { symbol: '-', name: 'minus', kind: 'operator', meaning: 'subtraction' },
      { symbol: '×', name: 'times', kind: 'operator', meaning: 'multiplication' },
      { symbol: '÷', name: 'divided by', kind: 'operator', meaning: 'division' },
      { symbol: '^', name: 'power', kind: 'operator', meaning: 'exponentiation' },
      { symbol: '√', name: 'square root', kind: 'operator', meaning: 'root extraction' },
      { symbol: '=', name: 'equals', kind: 'operator', meaning: 'equality' },
      { symbol: '≠', name: 'not equal', kind: 'operator', meaning: 'inequality' },
      { symbol: '<', name: 'less than', kind: 'operator', meaning: 'order comparison' },
      { symbol: '>', name: 'greater than', kind: 'operator', meaning: 'order comparison' },
      { symbol: '≤', name: 'less than or equal', kind: 'operator', meaning: 'order comparison' },
      { symbol: '≥', name: 'greater than or equal', kind: 'operator', meaning: 'order comparison' },
      { symbol: '≈', name: 'approximately equal', kind: 'operator', meaning: 'approximation' },
      { symbol: '∑', name: 'sum', kind: 'operator', meaning: 'summation' },
      { symbol: '∏', name: 'product', kind: 'operator', meaning: 'product over a range' },
      { symbol: '∫', name: 'integral', kind: 'operator', meaning: 'integration' },
      { symbol: '∂', name: 'partial', kind: 'operator', meaning: 'partial derivative' },
      { symbol: '∞', name: 'infinity', kind: 'operator', meaning: 'unbounded quantity' },
      { symbol: '!', name: 'factorial', kind: 'operator', meaning: 'factorial' },
      { symbol: '∈', name: 'element of', kind: 'operator', meaning: 'set membership' }
    ];
    var constants = [
      { symbol: 'π', name: 'pi', kind: 'constant', value: Math.PI,
        meaning: 'ratio of a circle circumference to its diameter' },
      { symbol: 'e', name: 'e', kind: 'constant', value: Math.E,
        meaning: 'base of the natural logarithm' },
      { symbol: 'φ', name: 'phi', kind: 'constant', value: (1 + Math.sqrt(5)) / 2,
        meaning: 'golden ratio' },
      { symbol: 'γ', name: 'gamma', kind: 'constant', value: 0.5772156649015329,
        meaning: 'Euler-Mascheroni constant' },
      { symbol: 'τ', name: 'tau', kind: 'constant', value: 2 * Math.PI,
        meaning: 'ratio of a circle circumference to its radius (2π)' },
      { symbol: '√2', name: 'square root of two', kind: 'constant', value: Math.SQRT2,
        meaning: 'diagonal of a unit square' },
      { symbol: 'i', name: 'imaginary unit', kind: 'constant', value: null,
        meaning: 'square root of -1 (no real value)' }
    ];
    return { greek: greek, operators: operators, constants: constants };
  }

  /* ---------------- exact rational arithmetic ---------------- */
  function bigGcd(a, b) {
    a = a < 0n ? -a : a; b = b < 0n ? -b : b;
    while (b !== 0n) { var t = a % b; a = b; b = t; }
    return a;
  }

  function toBigIntInteger(x, what) {
    if (typeof x === 'bigint') return x;
    if (typeof x === 'number' && Number.isInteger(x)) return BigInt(x);
    if (typeof x === 'string' && /^[+-]?[0-9]+$/.test(x.trim())) return BigInt(x.trim());
    fail(what + ' must be an integer (number, bigint, or integer string), got ' + String(x));
  }

  function toRational(x, what) {
    what = what || 'value';
    if (x !== null && typeof x === 'object' && x.__rational === true) return x;
    if (x !== null && typeof x === 'object' && 'num' in x && 'den' in x) {
      return Rational(x.num, x.den);
    }
    if (Array.isArray(x) && x.length === 2) return Rational(x[0], x[1]);
    if (typeof x === 'string' && /^[+-]?[0-9]+\s*\/\s*[+-]?[0-9]+$/.test(x)) {
      var parts = x.split('/');
      return Rational(parts[0].trim(), parts[1].trim());
    }
    if (typeof x === 'number' || typeof x === 'bigint' || typeof x === 'string') {
      return Rational(x, 1);
    }
    fail(what + ' is not a rational value: ' + String(x));
  }

  function Rational(n, d) {
    if (d === undefined) d = 1;
    var num = toBigIntInteger(n, 'Rational numerator');
    var den = toBigIntInteger(d, 'Rational denominator');
    if (den === 0n) fail('Rational: denominator must not be zero');
    if (den < 0n) { num = -num; den = -den; }
    var g = bigGcd(num, den);
    num = num / g; den = den / g;
    var r = {
      __rational: true,
      num: num,
      den: den,
      toString: function () { return den === 1n ? num.toString() : num.toString() + '/' + den.toString(); },
      toJSON: function () { return this.toString(); },
      valueOf: function () { return Number(num) / Number(den); }
    };
    return r;
  }

  function exactAdd(a, b) {
    a = toRational(a, 'exactAdd first operand'); b = toRational(b, 'exactAdd second operand');
    return Rational(a.num * b.den + b.num * a.den, a.den * b.den);
  }
  function exactMul(a, b) {
    a = toRational(a, 'exactMul first operand'); b = toRational(b, 'exactMul second operand');
    return Rational(a.num * b.num, a.den * b.den);
  }
  function exactDiv(a, b) {
    a = toRational(a, 'exactDiv dividend'); b = toRational(b, 'exactDiv divisor');
    if (b.num === 0n) fail('exactDiv: division by zero');
    return Rational(a.num * b.den, a.den * b.num);
  }
  function exactPow(base, exp) {
    base = toRational(base, 'exactPow base');
    var e;
    if (typeof exp === 'number' && Number.isInteger(exp)) e = BigInt(exp);
    else if (typeof exp === 'bigint') e = exp;
    else {
      var er = toRational(exp, 'exactPow exponent');
      if (er.den !== 1n) fail('exactPow: exponent must be an integer, got ' + er.toString());
      e = er.num;
    }
    if (base.num === 0n && e <= 0n) fail('exactPow: 0 raised to a non-positive power is undefined');
    if (e >= 0n) return Rational(base.num ** e, base.den ** e);
    var p = -e;
    return Rational(base.den ** p, base.num ** p);
  }

  /* ---------------- precision and error bounds ---------------- */
  function toPrecision(value, digits) {
    needFiniteNumber(value, 'toPrecision value');
    if (typeof digits !== 'number' || !Number.isInteger(digits) || digits < 1 || digits > 100) {
      fail('toPrecision: digits must be an integer between 1 and 100, got ' + String(digits));
    }
    if (value === 0) return 0;
    return Number(value.toPrecision(digits));
  }

  function errorBound(value, method, options) {
    needFiniteNumber(value, 'errorBound value');
    options = options || {};
    var m = String(method || '').toLowerCase();
    var abs = Math.abs(value);
    if (m === 'rounding' || m === 'decimal' || m === 'significant-figures') {
      var digits = options.digits === undefined ? 6 : options.digits;
      if (typeof digits !== 'number' || !Number.isInteger(digits) || digits < 1) {
        fail('errorBound: rounding requires options.digits, a positive integer');
      }
      var bound;
      if (abs === 0) bound = 0.5 * Math.pow(10, -digits + 1);
      else bound = 0.5 * Math.pow(10, Math.floor(Math.log10(abs)) - digits + 1);
      return { method: 'rounding', value: value, digits: digits, bound: bound,
        note: 'Maximum error from rounding to ' + digits + ' significant figures.' };
    }
    if (m === 'floating-point' || m === 'float' || m === 'ulp') {
      return { method: 'floating-point', value: value, bound: abs * Math.pow(2, -52),
        note: 'One unit in the last place of an IEEE-754 double; accumulated error over many operations can exceed this.' };
    }
    if (m === 'trapezoid' || m === 'trapezoidal') {
      var a = options.a, b = options.b, n = options.n, M = options.maxSecondDerivative;
      if (!isFiniteNumber(a) || !isFiniteNumber(b) || !Number.isInteger(n) || n < 1) {
        return { method: 'trapezoid', value: value, bound: null,
          note: 'Cannot derive a trapezoid error bound without options {a, b, n} (interval and subinterval count).' };
      }
      if (!isFiniteNumber(M)) {
        return { method: 'trapezoid', value: value, bound: null,
          note: 'Cannot derive a trapezoid error bound without options.maxSecondDerivative (a bound on |f\'\'| over [a, b]).' };
      }
      return { method: 'trapezoid', value: value, bound: Math.pow(b - a, 3) / (12 * n * n) * Math.abs(M),
        note: 'Trapezoid-rule bound (b-a)^3/(12n^2) * max|f\'\'|.' };
    }
    if (m === 'simpson') {
      var a2 = options.a, b2 = options.b, n2 = options.n, M4 = options.maxFourthDerivative;
      if (!isFiniteNumber(a2) || !isFiniteNumber(b2) || !Number.isInteger(n2) || n2 < 1) {
        return { method: 'simpson', value: value, bound: null,
          note: 'Cannot derive a Simpson error bound without options {a, b, n} (interval and subinterval count).' };
      }
      if (!isFiniteNumber(M4)) {
        return { method: 'simpson', value: value, bound: null,
          note: 'Cannot derive a Simpson error bound without options.maxFourthDerivative (a bound on |f\'\'\'\'| over [a, b]).' };
      }
      return { method: 'simpson', value: value, bound: Math.pow(b2 - a2, 5) / (180 * Math.pow(n2, 4)) * Math.abs(M4),
        note: 'Simpson-rule bound (b-a)^5/(180n^4) * max|f\'\'\'\'|.' };
    }
    if (m === 'bisection') {
      var w = options.intervalWidth, k = options.iterations;
      if (!isFiniteNumber(w) || !Number.isInteger(k) || k < 0) {
        return { method: 'bisection', value: value, bound: null,
          note: 'Cannot derive a bisection error bound without options {intervalWidth, iterations}.' };
      }
      return { method: 'bisection', value: value, bound: w / Math.pow(2, k + 1),
        note: 'After k bisection steps the root lies within half the current interval width.' };
    }
    if (m === 'newton') {
      var step = options.lastStep;
      if (!isFiniteNumber(step)) {
        return { method: 'newton', value: value, bound: null,
          note: 'Cannot derive a Newton error bound without options.lastStep (the size of the last Newton step); the step size is only a heuristic indicator, not a guaranteed bound.' };
      }
      return { method: 'newton', value: value, bound: Math.abs(step),
        note: 'Heuristic only: the last Newton step size. This is an estimate, not a guaranteed error bound.' };
    }
    fail('errorBound: unknown method "' + String(method) + '". Supported: rounding, floating-point, trapezoid, simpson, bisection, newton.');
  }

  /* ---------------- proof assistant (prove / checkProof) ----------------
   * Documented step format:
   *   { id: "1", kind: "premise" | "assumption" | "inference",
   *     rule: "<rule name>" (inference steps only),
   *     from: ["1", "2"] (ids of earlier steps, inference steps only),
   *     statement: "p -> q" }
   * Propositional statements use: ! or ~ (not), & or ∧ (and), | or ∨ (or),
   * -> or → (implies), <-> or ↔ (iff). Atoms are identifiers (p, q, r...).
   * Supported rules: modus-ponens, modus-tollens, and-introduction,
   * and-elimination, or-introduction, disjunctive-syllogism,
   * hypothetical-syllogism, double-negation, reiteration.
   * checkProof returns {pass, failingStep, errors, conclusion}.
   * prove returns {valid, conclusion, errors, stepCount}.
   */
  function tokenizeLogic(src) {
    var tokens = [], i = 0;
    while (i < src.length) {
      var ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[A-Za-z]/.test(ch)) {
        var m = /^[A-Za-z][A-Za-z0-9_]*/.exec(src.slice(i));
        tokens.push({ kind: 'atom', value: m[0] }); i += m[0].length; continue;
      }
      if (ch === '<' && src.slice(i, i + 3) === '<->') { tokens.push({ kind: 'op', value: '<->' }); i += 3; continue; }
      if (ch === '-' && src[i + 1] === '>') { tokens.push({ kind: 'op', value: '->' }); i += 2; continue; }
      if (ch === '→') { tokens.push({ kind: 'op', value: '->' }); i++; continue; }
      if (ch === '↔') { tokens.push({ kind: 'op', value: '<->' }); i++; continue; }
      if (ch === '!' || ch === '~' || ch === '¬') { tokens.push({ kind: 'op', value: '!' }); i++; continue; }
      if (ch === '&' || ch === '∧') { tokens.push({ kind: 'op', value: '&' }); i++; continue; }
      if (ch === '|' || ch === '∨') { tokens.push({ kind: 'op', value: '|' }); i++; continue; }
      if (ch === '(' || ch === ')') { tokens.push({ kind: 'op', value: ch }); i++; continue; }
      fail('proof: unexpected character "' + ch + '" in statement "' + src + '"');
    }
    tokens.push({ kind: 'end', value: '' });
    return tokens;
  }

  function parseLogic(src) {
    if (typeof src !== 'string' || src.trim() === '') fail('proof: statement must be a non-empty string');
    var tokens = tokenizeLogic(src), pos = 0;
    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }
    function parseIff() {
      var node = parseImplies();
      while (peek().value === '<->') { next(); node = { type: 'iff', left: node, right: parseImplies() }; }
      return node;
    }
    function parseImplies() {
      var node = parseOr();
      if (peek().value === '->') { next(); node = { type: 'implies', left: node, right: parseImplies() }; }
      return node;
    }
    function parseOr() {
      var node = parseAnd();
      while (peek().value === '|') { next(); node = { type: 'or', left: node, right: parseAnd() }; }
      return node;
    }
    function parseAnd() {
      var node = parseUnary();
      while (peek().value === '&') { next(); node = { type: 'and', left: node, right: parseUnary() }; }
      return node;
    }
    function parseUnary() {
      if (peek().value === '!') { next(); return { type: 'not', arg: parseUnary() }; }
      return parsePrimary();
    }
    function parsePrimary() {
      var t = peek();
      if (t.kind === 'atom') { next(); return { type: 'atom', name: t.value }; }
      if (t.value === '(') {
        next();
        var node = parseIff();
        if (peek().value !== ')') fail('proof: expected ")" in statement "' + src + '"');
        next();
        return node;
      }
      fail('proof: unexpected token in statement "' + src + '"');
    }
    var ast = parseIff();
    if (peek().kind !== 'end') fail('proof: trailing input in statement "' + src + '"');
    return ast;
  }

  function logicToString(node) {
    switch (node.type) {
      case 'atom': return node.name;
      case 'not': return '!' + (node.arg.type === 'atom' ? logicToString(node.arg) : '(' + logicToString(node.arg) + ')');
      case 'and': return '(' + logicToString(node.left) + ' & ' + logicToString(node.right) + ')';
      case 'or': return '(' + logicToString(node.left) + ' | ' + logicToString(node.right) + ')';
      case 'implies': return '(' + logicToString(node.left) + ' -> ' + logicToString(node.right) + ')';
      case 'iff': return '(' + logicToString(node.left) + ' <-> ' + logicToString(node.right) + ')';
      default: return '?';
    }
  }

  function logicEqual(a, b) { return logicToString(a) === logicToString(b); }

  var RULE_ALIASES = {
    'modus-ponens': 'modus-ponens', 'mp': 'modus-ponens',
    'modus-tollens': 'modus-tollens', 'mt': 'modus-tollens',
    'and-introduction': 'and-introduction', 'and-intro': 'and-introduction',
    'and-elimination': 'and-elimination', 'and-elim': 'and-elimination',
    'or-introduction': 'or-introduction', 'or-intro': 'or-introduction',
    'disjunctive-syllogism': 'disjunctive-syllogism', 'ds': 'disjunctive-syllogism',
    'hypothetical-syllogism': 'hypothetical-syllogism', 'hs': 'hypothetical-syllogism',
    'double-negation': 'double-negation', 'dn': 'double-negation',
    'reiteration': 'reiteration', 'reit': 'reiteration'
  };

  function checkRule(rule, refs, goal) {
    // refs: parsed ASTs of referenced steps; goal: parsed AST of this step.
    switch (rule) {
      case 'reiteration':
        return refs.length === 1 && logicEqual(refs[0], goal) ? null : 'reiteration requires exactly one referenced step identical to this statement';
      case 'and-introduction':
        if (refs.length !== 2) return 'and-introduction requires exactly two referenced steps';
        if (goal.type !== 'and') return 'and-introduction conclusion must be a conjunction';
        return (logicEqual(goal.left, refs[0]) && logicEqual(goal.right, refs[1])) ||
          (logicEqual(goal.left, refs[1]) && logicEqual(goal.right, refs[0]))
          ? null : 'and-introduction conclusion must conjoin the two referenced statements';
      case 'and-elimination':
        if (refs.length !== 1 || refs[0].type !== 'and') return 'and-elimination requires one referenced conjunction';
        return logicEqual(goal, refs[0].left) || logicEqual(goal, refs[0].right)
          ? null : 'and-elimination conclusion must be one side of the referenced conjunction';
      case 'or-introduction':
        if (refs.length !== 1) return 'or-introduction requires exactly one referenced step';
        if (goal.type !== 'or') return 'or-introduction conclusion must be a disjunction';
        return logicEqual(goal.left, refs[0]) || logicEqual(goal.right, refs[0])
          ? null : 'or-introduction conclusion must disjoin the referenced statement with something';
      case 'modus-ponens': {
        if (refs.length !== 2) return 'modus-ponens requires two referenced steps';
        for (var i = 0; i < 2; i++) {
          var imp = refs[i], ant = refs[1 - i];
          if (imp.type === 'implies' && logicEqual(imp.left, ant) && logicEqual(imp.right, goal)) return null;
        }
        return 'modus-ponens requires one referenced implication and its antecedent';
      }
      case 'modus-tollens': {
        if (refs.length !== 2) return 'modus-tollens requires two referenced steps';
        for (var j = 0; j < 2; j++) {
          var imp2 = refs[j], neg = refs[1 - j];
          if (imp2.type === 'implies' && neg.type === 'not' &&
            logicEqual(neg.arg, imp2.right) &&
            goal.type === 'not' && logicEqual(goal.arg, imp2.left)) return null;
        }
        return 'modus-tollens requires an implication and the negation of its consequent';
      }
      case 'disjunctive-syllogism': {
        if (refs.length !== 2) return 'disjunctive-syllogism requires two referenced steps';
        for (var k = 0; k < 2; k++) {
          var dis = refs[k], n = refs[1 - k];
          if (dis.type === 'or' && n.type === 'not') {
            if (logicEqual(n.arg, dis.left) && logicEqual(goal, dis.right)) return null;
            if (logicEqual(n.arg, dis.right) && logicEqual(goal, dis.left)) return null;
          }
        }
        return 'disjunctive-syllogism requires a disjunction and the negation of one disjunct';
      }
      case 'hypothetical-syllogism': {
        if (refs.length !== 2) return 'hypothetical-syllogism requires two referenced steps';
        var a1 = refs[0], a2 = refs[1];
        if (a1.type === 'implies' && a2.type === 'implies' &&
          logicEqual(a1.right, a2.left) && goal.type === 'implies' &&
          logicEqual(goal.left, a1.left) && logicEqual(goal.right, a2.right)) return null;
        if (a2.type === 'implies' && a1.type === 'implies' &&
          logicEqual(a2.right, a1.left) && goal.type === 'implies' &&
          logicEqual(goal.left, a2.left) && logicEqual(goal.right, a1.right)) return null;
        return 'hypothetical-syllogism requires two implications chained antecedent to consequent';
      }
      case 'double-negation':
        if (refs.length !== 1) return 'double-negation requires exactly one referenced step';
        if (goal.type === 'not' && goal.arg.type === 'not' && logicEqual(goal.arg.arg, refs[0])) return null;
        if (refs[0].type === 'not' && refs[0].arg.type === 'not' && logicEqual(refs[0].arg.arg, goal)) return null;
        return 'double-negation requires the statement to differ from the referenced step by exactly one double negation';
      default:
        return 'unknown rule "' + rule + '"';
    }
  }

  function checkProof(steps) {
    if (!Array.isArray(steps) || steps.length === 0) {
      return { pass: false, failingStep: null, errors: [{ step: null, message: 'checkProof: steps must be a non-empty array' }], conclusion: null };
    }
    var errors = [], seen = {}, parsed = {};
    var conclusion = null;
    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      if (!st || typeof st !== 'object') {
        errors.push({ step: null, message: 'step ' + i + ' is not an object' });
        continue;
      }
      var id = String(st.id === undefined ? i + 1 : st.id);
      if (seen[id]) { errors.push({ step: id, message: 'duplicate step id "' + id + '"' }); continue; }
      seen[id] = true;
      var ast;
      try {
        ast = parseLogic(st.statement);
      } catch (e) {
        errors.push({ step: id, message: e.message });
        continue;
      }
      parsed[id] = ast;
      conclusion = st.statement;
      if (st.kind === 'premise' || st.kind === 'assumption') continue;
      if (st.kind !== 'inference') {
        errors.push({ step: id, message: 'step kind must be "premise", "assumption", or "inference", got "' + String(st.kind) + '"' });
        continue;
      }
      var rule = RULE_ALIASES[String(st.rule || '').toLowerCase()];
      if (!rule) {
        errors.push({ step: id, message: 'unknown or missing inference rule "' + String(st.rule) + '". Supported: ' + Object.keys(RULE_ALIASES).filter(function (k) { return RULE_ALIASES[k] === k; }).join(', ') });
        continue;
      }
      if (!Array.isArray(st.from) || st.from.length === 0) {
        errors.push({ step: id, message: 'inference step must name earlier steps in "from"' });
        continue;
      }
      var refs = [], badRef = false;
      for (var j = 0; j < st.from.length; j++) {
        var rid = String(st.from[j]);
        if (!parsed[rid]) { errors.push({ step: id, message: 'references unknown or not-yet-proved step "' + rid + '"' }); badRef = true; break; }
        refs.push(parsed[rid]);
      }
      if (badRef) continue;
      var problem = checkRule(rule, refs, ast);
      if (problem) errors.push({ step: id, message: problem + ' (rule: ' + rule + ')' });
    }
    return {
      pass: errors.length === 0,
      failingStep: errors.length ? errors[0].step : null,
      errors: errors,
      conclusion: errors.length === 0 ? conclusion : null
    };
  }

  function prove(steps) {
    var checked = checkProof(steps);
    return {
      valid: checked.pass,
      conclusion: checked.conclusion,
      errors: checked.errors,
      stepCount: Array.isArray(steps) ? steps.length : 0,
      rulesUsed: Array.isArray(steps) ? steps.filter(function (s) { return s && s.kind === 'inference'; }).map(function (s) { return s.rule; }) : []
    };
  }

  /* ---------------- independent verification ---------------- */
  function methodToFn(m, label) {
    if (typeof m === 'function') return { name: label, fn: m };
    if (m !== null && typeof m === 'object') {
      if (typeof m.compute === 'function') return { name: m.name || label, fn: m.compute };
      if (typeof m.fn === 'function') return { name: m.name || label, fn: m.fn };
      if ('value' in m) { var v = m.value; return { name: m.name || label, fn: function () { return v; } }; }
    }
    if (isFiniteNumber(m)) return { name: label, fn: function () { return m; } };
    fail('verifyIndependent: ' + label + ' must be a function, a {name, compute} object, or a number');
  }

  function verifyIndependent(result, methodA, methodB, tolerance) {
    needFiniteNumber(result, 'verifyIndependent result');
    if (tolerance === undefined) tolerance = 1e-9;
    if (!isFiniteNumber(tolerance) || tolerance < 0) fail('verifyIndependent: tolerance must be a non-negative finite number');
    var a = methodToFn(methodA, 'methodA'), b = methodToFn(methodB, 'methodB');
    var out = { result: result, tolerance: tolerance, agree: false,
      methodA: a.name, methodB: b.name, valueA: null, valueB: null,
      differenceAB: null, errorA: null, errorB: null, note: '' };
    var va, vb;
    try { va = a.fn(); } catch (e) { out.note = 'methodA threw: ' + e.message; return out; }
    try { vb = b.fn(); } catch (e) { out.note = 'methodB threw: ' + e.message; return out; }
    if (!isFiniteNumber(va) || !isFiniteNumber(vb)) {
      out.note = 'a method returned a non-finite value; agreement cannot be judged';
      out.valueA = va; out.valueB = vb; return out;
    }
    out.valueA = va; out.valueB = vb;
    out.errorA = Math.abs(va - result); out.errorB = Math.abs(vb - result);
    out.differenceAB = Math.abs(va - vb);
    out.agree = out.errorA <= tolerance && out.errorB <= tolerance && out.differenceAB <= tolerance;
    out.note = out.agree
      ? 'Both methods agree with the result within tolerance ' + tolerance + '.'
      : 'Disagreement: methodA differs by ' + out.errorA + ', methodB by ' + out.errorB + ', methods differ by ' + out.differenceAB + ' (tolerance ' + tolerance + ').';
    return out;
  }

  /* ---------------- mathematical knowledge graph ---------------- */
  function knowledgeGraph() {
    var E = function (id, name, division, kind, statement, links) {
      return { id: id, name: name, division: division, kind: kind, statement: statement, links: links };
    };
    var entries = [
      E('KG-001', 'Natural numbers', 'Foundations and arithmetic', 'definition',
        'The counting numbers 1, 2, 3, ... (sometimes including 0), closed under addition and multiplication.',
        ['KG-002', 'KG-003', 'KG-007']),
      E('KG-002', 'Integers', 'Foundations and arithmetic', 'definition',
        'The whole numbers ..., -2, -1, 0, 1, 2, ..., closed under addition, subtraction, and multiplication.',
        ['KG-001', 'KG-003', 'KG-008']),
      E('KG-003', 'Rational numbers', 'Foundations and arithmetic', 'definition',
        'Numbers expressible as p/q with integers p and q, q not 0; their decimal expansions terminate or repeat.',
        ['KG-002', 'KG-004', 'KG-007']),
      E('KG-004', 'Real numbers', 'Foundations and arithmetic', 'definition',
        'The complete ordered field containing rationals and irrationals; every Cauchy sequence converges.',
        ['KG-003', 'KG-005', 'KG-031']),
      E('KG-005', 'Complex numbers', 'Number systems and number theory', 'definition',
        'Numbers a + bi with real a, b and i^2 = -1; algebraically closed: every polynomial has a root.',
        ['KG-004', 'KG-014', 'KG-032']),
      E('KG-006', 'Order of operations', 'Foundations and arithmetic', 'definition',
        'Parentheses, then exponents, then multiplication and division, then addition and subtraction.',
        ['KG-001', 'KG-011']),
      E('KG-007', 'Prime numbers', 'Number systems and number theory', 'definition',
        'Integers greater than 1 whose only positive divisors are 1 and themselves; infinitely many exist.',
        ['KG-001', 'KG-003', 'KG-008', 'KG-009']),
      E('KG-008', 'Greatest common divisor', 'Number systems and number theory', 'definition',
        'The largest integer dividing two given integers; computed by the Euclidean algorithm.',
        ['KG-002', 'KG-007', 'KG-009']),
      E('KG-009', 'Modular arithmetic', 'Number systems and number theory', 'definition',
        'Arithmetic on remainders: a is congruent to b modulo n when n divides a - b.',
        ['KG-007', 'KG-008', 'KG-010']),
      E('KG-010', 'Fundamental theorem of arithmetic', 'Number systems and number theory', 'theorem',
        'Every integer greater than 1 factors uniquely (up to order) into primes.',
        ['KG-007', 'KG-009', 'KG-011']),
      E('KG-011', 'Mathematical induction', 'Logic, proof, and verification', 'theorem',
        'If P(1) holds and P(k) implies P(k+1) for all k, then P(n) holds for all natural n.',
        ['KG-001', 'KG-010', 'KG-042']),
      E('KG-012', 'Linear equation', 'Algebra', 'definition',
        'An equation of the form ax + b = 0 with a not 0; its unique solution is x = -b/a.',
        ['KG-013', 'KG-016', 'KG-017']),
      E('KG-013', 'Quadratic formula', 'Algebra', 'theorem',
        'The solutions of ax^2 + bx + c = 0 (a not 0) are x = (-b ± sqrt(b^2 - 4ac)) / 2a.',
        ['KG-012', 'KG-014', 'KG-015']),
      E('KG-014', 'Polynomial', 'Algebra', 'definition',
        'A finite sum of terms a_k x^k; degree is the highest exponent with a nonzero coefficient.',
        ['KG-005', 'KG-013', 'KG-015']),
      E('KG-015', 'Group', 'Algebra', 'definition',
        'A set with an associative binary operation, an identity element, and inverses for every element.',
        ['KG-014', 'KG-016', 'KG-044']),
      E('KG-016', 'Matrix', 'Linear algebra', 'definition',
        'A rectangular array of numbers; matrices add entrywise and multiply by the row-column rule.',
        ['KG-012', 'KG-015', 'KG-017', 'KG-018']),
      E('KG-017', 'Determinant', 'Linear algebra', 'definition',
        'A scalar assigned to a square matrix; nonzero exactly when the matrix is invertible.',
        ['KG-016', 'KG-018', 'KG-019']),
      E('KG-018', 'Eigenvalue', 'Linear algebra', 'definition',
        'A scalar λ with Av = λv for some nonzero vector v; roots of the characteristic polynomial.',
        ['KG-016', 'KG-017', 'KG-019']),
      E('KG-019', 'Vector space', 'Linear algebra', 'definition',
        'A set closed under vector addition and scalar multiplication satisfying the vector-space axioms.',
        ['KG-016', 'KG-018', 'KG-045']),
      E('KG-020', 'Pythagorean theorem', 'Geometry', 'theorem',
        'In a right triangle with legs a, b and hypotenuse c: a^2 + b^2 = c^2.',
        ['KG-021', 'KG-022', 'KG-023']),
      E('KG-021', 'Euclidean geometry', 'Geometry', 'definition',
        'Geometry built from Euclid\'s five postulates on points, lines, and planes; parallel lines never meet.',
        ['KG-020', 'KG-022', 'KG-046']),
      E('KG-022', 'Circle', 'Geometry', 'definition',
        'The set of points at fixed distance r (radius) from a center; area πr^2, circumference 2πr.',
        ['KG-020', 'KG-021', 'KG-023']),
      E('KG-023', 'Conic sections', 'Geometry', 'definition',
        'Curves from slicing a cone: circle, ellipse, parabola, hyperbola.',
        ['KG-022', 'KG-024', 'KG-025']),
      E('KG-024', 'Sine', 'Trigonometry', 'definition',
        'For an angle θ, sin θ is the y-coordinate on the unit circle; opposite over hypotenuse in a right triangle.',
        ['KG-025', 'KG-026', 'KG-027']),
      E('KG-025', 'Cosine', 'Trigonometry', 'definition',
        'For an angle θ, cos θ is the x-coordinate on the unit circle; adjacent over hypotenuse in a right triangle.',
        ['KG-024', 'KG-026', 'KG-027']),
      E('KG-026', 'Unit circle', 'Trigonometry', 'definition',
        'The circle of radius 1 centered at the origin; angles measured from the positive x-axis.',
        ['KG-024', 'KG-025', 'KG-027']),
      E('KG-027', 'Fourier series', 'Trigonometry and analysis', 'theorem',
        'A periodic function can be represented as a sum of sines and cosines under mild regularity conditions.',
        ['KG-024', 'KG-025', 'KG-030']),
      E('KG-028', 'Limit', 'Calculus and analysis', 'definition',
        'The value a function approaches as its input approaches a point; the foundation of calculus.',
        ['KG-029', 'KG-030', 'KG-031']),
      E('KG-029', 'Derivative', 'Calculus and analysis', 'definition',
        'The instantaneous rate of change of a function: the limit of the difference quotient.',
        ['KG-028', 'KG-030', 'KG-033']),
      E('KG-030', 'Fundamental theorem of calculus', 'Calculus and analysis', 'theorem',
        'Differentiation and integration are inverse operations: the integral of f\' over [a, b] is f(b) - f(a).',
        ['KG-028', 'KG-029', 'KG-031']),
      E('KG-031', 'Integral', 'Calculus and analysis', 'definition',
        'The signed area under a curve; defined as the limit of Riemann sums.',
        ['KG-028', 'KG-030', 'KG-033']),
      E('KG-032', 'Taylor series', 'Calculus and analysis', 'theorem',
        'A smooth function equals (under convergence conditions) the infinite sum of its derivatives at a point.',
        ['KG-005', 'KG-029', 'KG-033']),
      E('KG-033', 'Differential equation', 'Calculus and analysis', 'definition',
        'An equation relating a function to its derivatives; models change in physics, biology, and finance.',
        ['KG-029', 'KG-031', 'KG-047']),
      E('KG-034', 'Combinatorics', 'Discrete mathematics', 'definition',
        'The mathematics of counting: permutations, combinations, and the binomial theorem.',
        ['KG-035', 'KG-036', 'KG-037']),
      E('KG-035', 'Graph theory', 'Discrete mathematics', 'definition',
        'The study of vertices joined by edges: paths, cycles, trees, coloring, and networks.',
        ['KG-034', 'KG-036', 'KG-038']),
      E('KG-036', 'Set theory', 'Discrete mathematics', 'definition',
        'The study of collections, unions, intersections, and cardinality; the usual foundation of mathematics.',
        ['KG-034', 'KG-035', 'KG-044']),
      E('KG-037', 'Recurrence relation', 'Discrete mathematics', 'definition',
        'A sequence defined by earlier terms, e.g. the Fibonacci recurrence F(n) = F(n-1) + F(n-2).',
        ['KG-034', 'KG-038', 'KG-047']),
      E('KG-038', 'Pigeonhole principle', 'Discrete mathematics', 'theorem',
        'If more than n items go into n boxes, some box holds at least two items.',
        ['KG-034', 'KG-035', 'KG-036']),
      E('KG-039', 'Bayes\' theorem', 'Probability and statistics', 'theorem',
        'P(A|B) = P(B|A) P(A) / P(B): how evidence updates the probability of a hypothesis.',
        ['KG-040', 'KG-041', 'KG-042']),
      E('KG-040', 'Expected value', 'Probability and statistics', 'definition',
        'The probability-weighted average of a random variable; the long-run average over many trials.',
        ['KG-039', 'KG-041', 'KG-043']),
      E('KG-041', 'Central limit theorem', 'Probability and statistics', 'theorem',
        'Sums of many independent, identically distributed variables are approximately normally distributed.',
        ['KG-039', 'KG-040', 'KG-043']),
      E('KG-042', 'Propositional logic', 'Logic, proof, and verification', 'definition',
        'The logic of statements joined by not, and, or, implies, and iff; checked by truth tables.',
        ['KG-011', 'KG-039', 'KG-043']),
      E('KG-043', 'Proof by contradiction', 'Logic, proof, and verification', 'definition',
        'Assume the negation of the claim, derive a contradiction, and conclude the claim holds.',
        ['KG-011', 'KG-042', 'KG-044']),
      E('KG-044', 'Category theory', 'Topology and advanced mathematics', 'definition',
        'The study of objects and structure-preserving maps (morphisms) between them, unifying many fields.',
        ['KG-015', 'KG-036', 'KG-045']),
      E('KG-045', 'Manifold', 'Topology and advanced mathematics', 'definition',
        'A space that locally looks like Euclidean space; the setting for modern geometry and relativity.',
        ['KG-019', 'KG-021', 'KG-046']),
      E('KG-046', 'Fractal', 'Topology and advanced mathematics', 'definition',
        'A set with detail at every scale and (usually) non-integer dimension, e.g. the Mandelbrot set.',
        ['KG-021', 'KG-045', 'KG-047']),
      E('KG-047', 'Logistic map', 'Dynamical systems and chaos', 'definition',
        'The iteration x -> r x (1 - x); exhibits period-doubling and chaos for r near 4.',
        ['KG-033', 'KG-037', 'KG-048']),
      E('KG-048', 'Monte Carlo method', 'Numerical mathematics', 'definition',
        'Estimating quantities by random sampling; error shrinks like 1/sqrt(N) with N samples.',
        ['KG-040', 'KG-047', 'KG-049']),
      E('KG-049', 'Information entropy', 'Information theory', 'definition',
        'Shannon entropy H = -Σ p log p measures the average information content of a random source.',
        ['KG-040', 'KG-048', 'KG-050']),
      E('KG-050', 'Signature Math seed', 'Signature Mathematics Engine Suite', 'concept',
        'Design claim (not established fact): a canonical Signature Math seed anchors deterministic, reproducible mathematical records. See the Signature Math verification system for the canonical figures.',
        ['KG-004', 'KG-010', 'KG-033'])
    ];
    return { version: '1.0.0', count: entries.length, entries: entries };
  }

  /* ---------------- pattern discovery ---------------- */
  function discoverPatterns(sequence) {
    if (!Array.isArray(sequence)) fail('discoverPatterns: sequence must be an array of numbers');
    var checks = [];
    var seq = sequence.slice();
    for (var i = 0; i < seq.length; i++) {
      if (!isFiniteNumber(seq[i])) fail('discoverPatterns: every term must be a finite number');
    }
    if (seq.length < 3) {
      return { found: false, pattern: null, checks: ['too few terms'],
        reason: 'Need at least 3 terms to test for a pattern; only ' + seq.length + ' supplied.' };
    }
    function allClose(a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); }
    function nextValues(fn, count) {
      var out = [];
      for (var k = 0; k < count; k++) out.push(fn(seq.length + k));
      return out;
    }
    function finiteDiffs(arr) {
      var d = [];
      for (var i = 1; i < arr.length; i++) d.push(arr[i] - arr[i - 1]);
      return d;
    }
    // constant
    checks.push('constant');
    var constant = seq.every(function (v) { return allClose(v, seq[0]); });
    if (constant) {
      return { found: true, checks: checks,
        pattern: { kind: 'constant', description: 'Every term equals ' + seq[0] + '.',
          parameters: { value: seq[0] }, formula: 'a(n) = ' + seq[0], next: [seq[0], seq[0], seq[0]] } };
    }
    // arithmetic
    checks.push('arithmetic');
    var d1 = finiteDiffs(seq);
    if (d1.every(function (v) { return allClose(v, d1[0]); })) {
      var d = d1[0];
      return { found: true, checks: checks,
        pattern: { kind: 'arithmetic', description: 'Arithmetic progression with common difference ' + d + '.',
          parameters: { first: seq[0], difference: d }, formula: 'a(n) = ' + seq[0] + ' + ' + d + ' * n',
          next: nextValues(function (n) { return seq[0] + d * n; }, 3) } };
    }
    // geometric
    checks.push('geometric');
    if (seq[0] !== 0 && seq.every(function (v) { return v !== 0; })) {
      var ratios = [];
      for (var g = 1; g < seq.length; g++) ratios.push(seq[g] / seq[g - 1]);
      if (ratios.every(function (v) { return allClose(v, ratios[0]); })) {
        var r = ratios[0];
        return { found: true, checks: checks,
          pattern: { kind: 'geometric', description: 'Geometric progression with common ratio ' + r + '.',
            parameters: { first: seq[0], ratio: r }, formula: 'a(n) = ' + seq[0] + ' * ' + r + '^n',
            next: nextValues(function (n) { return seq[0] * Math.pow(r, n); }, 3) } };
      }
    }
    // polynomial via finite differences (degree 2 or 3)
    checks.push('polynomial');
    var d2 = finiteDiffs(d1), d3 = finiteDiffs(d2);
    if (d2.length >= 2 && d2.every(function (v) { return allClose(v, d2[0]); })) {
      // quadratic: fit a n^2 + b n + c using terms 0,1,2 (n starting at 0)
      var c0 = seq[0];
      var a2 = d2[0] / 2, b2 = d1[0] - a2;
      var ok = seq.every(function (v, n) { return allClose(v, a2 * n * n + b2 * n + c0); });
      if (ok) {
        return { found: true, checks: checks,
          pattern: { kind: 'quadratic', description: 'Quadratic polynomial (constant second differences).',
            parameters: { a: a2, b: b2, c: c0 }, formula: 'a(n) = ' + a2 + 'n^2 + ' + b2 + 'n + ' + c0,
            next: nextValues(function (n) { return a2 * n * n + b2 * n + c0; }, 3) } };
      }
    }
    if (d3.length >= 2 && d3.every(function (v) { return allClose(v, d3[0]); })) {
      // cubic: solve from first four terms
      var s0 = seq[0], s1 = seq[1], s2 = seq[2], s3 = seq[3];
      var A = (s3 - 3 * s2 + 3 * s1 - s0) / 6;
      var B = (s2 - 2 * s1 + s0) / 2 - 3 * A;
      var C = (s1 - s0) - A - B;
      var D = s0;
      var ok3 = seq.every(function (v, n) { return allClose(v, A * n * n * n + B * n * n + C * n + D); });
      if (ok3) {
        return { found: true, checks: checks,
          pattern: { kind: 'cubic', description: 'Cubic polynomial (constant third differences).',
            parameters: { a: A, b: B, c: C, d: D },
            formula: 'a(n) = ' + A + 'n^3 + ' + B + 'n^2 + ' + C + 'n + ' + D,
            next: nextValues(function (n) { return A * n * n * n + B * n * n + C * n + D; }, 3) } };
      }
    }
    // Fibonacci-like recurrence a(n) = a(n-1) + a(n-2)
    checks.push('fibonacci-recurrence');
    if (seq.length >= 4) {
      var fib = seq.every(function (v, n) { return n < 2 || allClose(v, seq[n - 1] + seq[n - 2]); });
      if (fib) {
        return { found: true, checks: checks,
          pattern: { kind: 'fibonacci-recurrence', description: 'Each term is the sum of the previous two terms.',
            parameters: { first: seq[0], second: seq[1] }, formula: 'a(n) = a(n-1) + a(n-2)',
            next: (function () {
              var out = [], p = seq[seq.length - 2], q = seq[seq.length - 1];
              for (var k = 0; k < 3; k++) { var t = p + q; out.push(t); p = q; q = t; }
              return out;
            })() } };
      }
    }
    // order-2 linear recurrence a(n) = p*a(n-1) + q*a(n-2), solved from terms 2,3
    checks.push('linear-recurrence-order-2');
    if (seq.length >= 5) {
      var det = seq[1] * seq[1] - seq[0] * seq[2];
      if (Math.abs(det) > 1e-12) {
        var p = (seq[2] * seq[1] - seq[0] * seq[3]) / det;
        var q = (seq[1] * seq[3] - seq[2] * seq[2]) / det;
        var rec = seq.every(function (v, n) { return n < 2 || allClose(v, p * seq[n - 1] + q * seq[n - 2]); });
        if (rec) {
          return { found: true, checks: checks,
            pattern: { kind: 'linear-recurrence-order-2',
              description: 'Linear recurrence a(n) = ' + p + ' * a(n-1) + ' + q + ' * a(n-2).',
              parameters: { p: p, q: q, first: seq[0], second: seq[1] },
              formula: 'a(n) = ' + p + ' * a(n-1) + ' + q + ' * a(n-2)',
              next: (function () {
                var out = [], pp = seq[seq.length - 2], qq = seq[seq.length - 1];
                for (var k = 0; k < 3; k++) { var t2 = p * qq + q * pp; out.push(t2); pp = qq; qq = t2; }
                return out;
              })() } };
        }
      }
    }
    return { found: false, pattern: null, checks: checks,
      reason: 'No constant, arithmetic, geometric, quadratic, cubic, Fibonacci, or order-2 linear recurrence pattern fits all ' + seq.length + ' terms. The sequence may follow a pattern outside the tested set, or none at all.' };
  }

  /* ---------------- reproducibility ---------------- */
  var REPRODUCIBLE_METHODS = ['linear-equation', 'quadratic', 'determinant',
    'derivative', 'integral-estimate', 'system-2x2', 'gcd', 'statistics',
    'evaluate', 'factorial'];

  function reproduce(record) {
    if (!record || typeof record !== 'object') fail('reproduce: record must be an object {input, method, version}');
    if (!record.method || typeof record.method !== 'string') {
      return { match: false, method: record.method || null, version: record.version || null,
        recomputed: null, expected: record.output === undefined ? null : record.output,
        note: 'Record has no method name; cannot reproduce without knowing the method.' };
    }
    if (!('output' in record) || record.output === undefined) {
      return { match: false, method: record.method, version: record.version || null,
        recomputed: null, expected: null,
        note: 'Record has no saved output to compare against.' };
    }
    var recomputed;
    try {
      if (record.method === 'convert') {
        recomputed = convert(record.input.value, record.input.from, record.input.to);
      } else if (record.method === 'evaluate') {
        recomputed = evalTree(parseFormula(record.input.expr), record.input.variables || {});
      } else if (REPRODUCIBLE_METHODS.indexOf(record.method) >= 0) {
        var solved = solve({ type: record.method, data: record.input });
        recomputed = solved.result;
      } else {
        return { match: false, method: record.method, version: record.version || null,
          recomputed: null, expected: record.output,
          note: 'Method "' + record.method + '" is not one this engine can recompute. Supported: ' + REPRODUCIBLE_METHODS.concat(['convert']).join(', ') + '.' };
      }
    } catch (e) {
      return { match: false, method: record.method, version: record.version || null,
        recomputed: null, expected: record.output, note: 'Recomputation failed: ' + e.message };
    }
    var match = deepEqual(recomputed, record.output, 1e-9);
    return { match: match, method: record.method, version: record.version || null,
      recomputed: recomputed, expected: record.output,
      note: match ? 'Recomputed result matches the saved output.' : 'Recomputed result differs from the saved output.' };
  }

  /* ---------------- generator compatibility ---------------- */
  var FORMAT_GROUPS = {
    number: ['number', 'decimal', 'integer', 'rational', 'float', 'real'],
    expression: ['expression', 'formula', 'symbolic', 'math-expression', 'infix'],
    json: ['json', 'object', 'record', 'dictionary'],
    text: ['text', 'string', 'plain-text', 'sentence'],
    matrix: ['matrix', 'array-2d', 'vector'],
    boolean: ['boolean', 'bool'],
    sequence: ['sequence', 'list', 'array'],
    svg: ['svg', 'image', 'plot']
  };

  function formatGroup(fmt) {
    var f = String(fmt || '').toLowerCase().trim();
    var keys = Object.keys(FORMAT_GROUPS);
    for (var i = 0; i < keys.length; i++) {
      if (FORMAT_GROUPS[keys[i]].indexOf(f) >= 0) return keys[i];
    }
    return null;
  }

  function specFormats(spec) {
    if (typeof spec === 'string') return { input: spec, output: spec };
    if (spec && typeof spec === 'object') {
      return {
        input: spec.input || spec.inputFormat || spec.input_format || null,
        output: spec.output || spec.outputFormat || spec.output_format || null
      };
    }
    return { input: null, output: null };
  }

  function compatible(a, b) {
    var fa = specFormats(a), fb = specFormats(b);
    if (!fa.output || !fb.input) {
      return { compatible: false, reason: 'Cannot judge compatibility: the first spec must declare an output format and the second an input format.' };
    }
    var outF = String(fa.output).toLowerCase().trim();
    var inF = String(fb.input).toLowerCase().trim();
    if (outF === inF) {
      return { compatible: true, reason: 'Output format "' + fa.output + '" exactly matches input format "' + fb.input + '".' };
    }
    var go = formatGroup(outF), gi = formatGroup(inF);
    if (go && go === gi) {
      return { compatible: true, via: 'format-group "' + go + '"',
        reason: 'Output "' + fa.output + '" and input "' + fb.input + '" are different spellings of the same format group "' + go + '"; a trivial adapter converts between them.' };
    }
    // number output can feed an expression input (a number is a valid expression)
    if (go === 'number' && gi === 'expression') {
      return { compatible: true, via: 'number-as-expression',
        reason: 'A numeric output is a valid mathematical expression, so it can feed an expression input.' };
    }
    return { compatible: false,
      reason: 'Output format "' + fa.output + '" does not match input format "' + fb.input + '" and no conversion between them is known to this engine.' };
  }

  /* ---------------- uncertainty ---------------- */
  function uncertainty(value) {
    if (isFiniteNumber(value)) {
      return { value: value, absolute: null, relative: null, low: null, high: null,
        note: 'No uncertainty was supplied with this value, so no interval can be determined. Pass {value, absolute}, {value, relative}, {value, percent}, or {value, low, high}.' };
    }
    if (!value || typeof value !== 'object' || !isFiniteNumber(value.value)) {
      fail('uncertainty: pass a finite number, or an object {value, absolute|relative|percent|low,high}');
    }
    var v = value.value, abs = null, rel = null, low = null, high = null;
    if (isFiniteNumber(value.low) && isFiniteNumber(value.high)) {
      low = value.low; high = value.high;
      if (low > high) fail('uncertainty: low must not exceed high');
      abs = Math.max(Math.abs(high - v), Math.abs(v - low));
      rel = v !== 0 ? abs / Math.abs(v) : null;
    } else if (isFiniteNumber(value.absolute)) {
      abs = Math.abs(value.absolute);
      low = v - abs; high = v + abs;
      rel = v !== 0 ? abs / Math.abs(v) : null;
    } else if (isFiniteNumber(value.relative)) {
      rel = Math.abs(value.relative);
      abs = rel * Math.abs(v);
      low = v - abs; high = v + abs;
    } else if (isFiniteNumber(value.percent)) {
      rel = Math.abs(value.percent) / 100;
      abs = rel * Math.abs(v);
      low = v - abs; high = v + abs;
    } else {
      return { value: v, absolute: null, relative: null, low: null, high: null,
        note: 'No uncertainty was supplied with this value, so no interval can be determined.' };
    }
    return { value: v, absolute: abs, relative: rel, low: low, high: high,
      note: 'Interval [' + low + ', ' + high + '] with absolute uncertainty ' + abs + '.' };
  }

  /* ---------------- benchmark ---------------- */
  function benchmark(fn, cases) {
    if (typeof fn !== 'function') fail('benchmark: fn must be a function');
    if (!Array.isArray(cases)) fail('benchmark: cases must be an array');
    var results = [], passed = 0, failed = 0, totalMs = 0;
    for (var i = 0; i < cases.length; i++) {
      var c = cases[i];
      var input = (c !== null && typeof c === 'object' && 'input' in c) ? c.input : c;
      var expected = (c !== null && typeof c === 'object' && 'expected' in c) ? c.expected : undefined;
      var start = Date.now(), output, error = null;
      try { output = fn(input); } catch (e) { error = e.message; }
      var ms = Date.now() - start;
      totalMs += ms;
      var pass;
      if (error !== null) pass = false;
      else if (expected !== undefined) pass = deepEqual(output, expected, 1e-9);
      else pass = true;
      if (pass) passed++; else failed++;
      results.push({ index: i, input: input, output: error === null ? output : null,
        expected: expected, passed: pass, ms: ms, error: error });
    }
    return { total: cases.length, passed: passed, failed: failed,
      totalMs: totalMs, averageMs: cases.length ? totalMs / cases.length : 0,
      results: results };
  }

  /* ---------------- conversion ---------------- */
  var NUM_BASES = { decimal: 10, binary: 2, octal: 8, hex: 16, hexadecimal: 16 };
  var NUM_DIGITS = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^[0-9]+$/, 16: /^[0-9a-fA-F]+$/ };

  function convert(value, from, to) {
    if (typeof from !== 'string' || typeof to !== 'string') fail('convert: from and to must be strings');
    var f = from.toLowerCase().trim(), t = to.toLowerCase().trim();
    if (f === t) return value;
    // number systems
    if (NUM_BASES[f] && NUM_BASES[t]) {
      var raw = String(value).trim();
      var negative = false;
      if (raw.charAt(0) === '-') { negative = true; raw = raw.slice(1); }
      if (raw === '') fail('convert: empty value for ' + from + ' to ' + to);
      if (!NUM_DIGITS[NUM_BASES[f]].test(raw)) {
        fail('convert: "' + String(value) + '" is not a valid ' + from + ' number');
      }
      var n = parseInt(raw, NUM_BASES[f]);
      if (negative) n = -n;
      if (t === 'decimal') return n;
      return (negative ? '-' : '') + n.toString(NUM_BASES[t]).toUpperCase();
    }
    // angles
    if ((f === 'degrees' || f === 'degree') && (t === 'radians' || t === 'radian')) {
      return needFiniteNumber(value, 'convert degrees value') * Math.PI / 180;
    }
    if ((f === 'radians' || f === 'radian') && (t === 'degrees' || t === 'degree')) {
      return needFiniteNumber(value, 'convert radians value') * 180 / Math.PI;
    }
    // coordinates
    if (f === 'cartesian' && t === 'polar') {
      var p = point2(value, 'cartesian');
      return { r: Math.hypot(p.x, p.y), theta: Math.atan2(p.y, p.x) };
    }
    if (f === 'polar' && t === 'cartesian') {
      var q = polar2(value);
      return { x: q.r * Math.cos(q.theta), y: q.r * Math.sin(q.theta) };
    }
    // expression notation
    if ((f === 'infix' || f === 'prefix' || f === 'postfix') &&
      (t === 'infix' || t === 'prefix' || t === 'postfix')) {
      var tree;
      if (f === 'infix') tree = parseFormula(String(value));
      else tree = notationToTree(String(value), f);
      if (t === 'infix') return treeToString(tree);
      if (t === 'prefix') return treeToPrefix(tree);
      return treeToPostfix(tree);
    }
    // fraction <-> decimal
    if (f === 'fraction' && t === 'decimal') {
      return toRational(value, 'convert fraction value').valueOf();
    }
    if (f === 'decimal' && t === 'fraction') {
      var dec = needFiniteNumber(value, 'convert decimal value');
      return decimalToFraction(dec).toString();
    }
    fail('convert: unsupported conversion "' + from + '" to "' + to + '". Supported: decimal/binary/octal/hex, degrees/radians, cartesian/polar, infix/prefix/postfix, fraction/decimal.');
  }

  function point2(v, what) {
    var x, y;
    if (Array.isArray(v) && v.length === 2) { x = v[0]; y = v[1]; }
    else if (v && typeof v === 'object' && isFiniteNumber(v.x) && isFiniteNumber(v.y)) { x = v.x; y = v.y; }
    else fail('convert: ' + what + ' value must be {x, y} or [x, y]');
    if (!isFiniteNumber(x) || !isFiniteNumber(y)) fail('convert: ' + what + ' coordinates must be finite numbers');
    return { x: x, y: y };
  }

  function polar2(v) {
    var r, theta;
    if (Array.isArray(v) && v.length === 2) { r = v[0]; theta = v[1]; }
    else if (v && typeof v === 'object' && isFiniteNumber(v.r) && isFiniteNumber(v.theta)) { r = v.r; theta = v.theta; }
    else fail('convert: polar value must be {r, theta} or [r, theta] (theta in radians)');
    if (r < 0) fail('convert: polar radius r must not be negative');
    return { r: r, theta: theta };
  }

  function treeToPrefix(node) {
    if (node.type === 'number') return String(node.value);
    if (node.type === 'variable' || node.type === 'constant') return node.name;
    if (node.type === 'call') return node.name + ' ' + treeToPrefix(node.arg);
    if (node.type === 'unary') return '- ' + treeToPrefix(node.arg);
    return node.op + ' ' + treeToPrefix(node.left) + ' ' + treeToPrefix(node.right);
  }

  function treeToPostfix(node) {
    if (node.type === 'number') return String(node.value);
    if (node.type === 'variable' || node.type === 'constant') return node.name;
    if (node.type === 'call') return treeToPostfix(node.arg) + ' ' + node.name;
    if (node.type === 'unary') return treeToPostfix(node.arg) + ' -';
    return treeToPostfix(node.left) + ' ' + treeToPostfix(node.right) + ' ' + node.op;
  }

  function notationToTree(src, kind) {
    var tokens = src.trim().split(/\s+/).filter(function (s) { return s !== ''; });
    if (tokens.length === 0) fail('convert: empty ' + kind + ' expression');
    function isOp(s) { return ['+', '-', '*', '/', '^'].indexOf(s) >= 0; }
    function atom(s) {
      if (/^[+-]?[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?$/.test(s)) return { type: 'number', value: parseFloat(s) };
      if (Object.prototype.hasOwnProperty.call(CONSTANTS, s)) return { type: 'constant', name: s, value: CONSTANTS[s] };
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(s)) return { type: 'variable', name: s };
      fail('convert: unrecognized token "' + s + '" in ' + kind + ' expression');
    }
    if (kind === 'prefix') {
      var idx = 0;
      var parse = function () {
        if (idx >= tokens.length) fail('convert: truncated prefix expression');
        var s = tokens[idx++];
        if (isOp(s)) return { type: 'binary', op: s, left: parse(), right: parse() };
        if (FUNCTIONS.indexOf(s) >= 0) return { type: 'call', name: s, arg: parse() };
        return atom(s);
      };
      var tree = parse();
      if (idx !== tokens.length) fail('convert: extra tokens in prefix expression');
      return tree;
    }
    // postfix
    var stack = [];
    for (var i = 0; i < tokens.length; i++) {
      var s2 = tokens[i];
      if (isOp(s2)) {
        if (stack.length < 2) fail('convert: truncated postfix expression');
        var r = stack.pop(), l = stack.pop();
        stack.push({ type: 'binary', op: s2, left: l, right: r });
      } else if (FUNCTIONS.indexOf(s2) >= 0) {
        if (stack.length < 1) fail('convert: truncated postfix expression');
        stack.push({ type: 'call', name: s2, arg: stack.pop() });
      } else {
        stack.push(atom(s2));
      }
    }
    if (stack.length !== 1) fail('convert: malformed postfix expression');
    return stack[0];
  }

  function decimalToFraction(dec) {
    // continued-fraction approximation, denominator capped at 1,000,000
    if (dec === 0) return Rational(0, 1);
    var sign = dec < 0 ? -1 : 1;
    var x = Math.abs(dec);
    var h1 = 1, h2 = 0, k1 = 0, k2 = 1, b = x;
    for (var i = 0; i < 64; i++) {
      var a = Math.floor(b);
      var h = a * h1 + h2, k = a * k1 + k2;
      if (k > 1000000) break;
      h2 = h1; h1 = h; k2 = k1; k1 = k;
      var frac = b - a;
      if (frac < 1e-12) break;
      b = 1 / frac;
    }
    return Rational(sign * h1, k1);
  }

  /* ---------------- visualization ---------------- */
  function svgEscape(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function visualize(expr) {
    var W = 400, H = 400, SCALE = 18, CX = 200, CY = 200;
    function px(x) { return CX + x * SCALE; }
    function py(y) { return CY - y * SCALE; }
    function open(title) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H +
        '" viewBox="0 0 ' + W + ' ' + H + '" role="img"><title>' + svgEscape(title) +
        '</title><rect x="0" y="0" width="' + W + '" height="' + H + '" fill="white"/>' +
        '<line x1="0" y1="' + CY + '" x2="' + W + '" y2="' + CY + '" stroke="#888" stroke-width="1"/>' +
        '<line x1="' + CX + '" y1="0" x2="' + CX + '" y2="' + H + '" stroke="#888" stroke-width="1"/>';
    }
    var close = '</svg>';
    // geometric figure object
    if (expr && typeof expr === 'object') {
      var shape = String(expr.shape || '').toLowerCase();
      var body = open('Geometric figure: ' + shape);
      if (shape === 'circle') {
        var r = needFiniteNumber(expr.r, 'circle r');
        if (r <= 0) fail('visualize: circle radius must be positive');
        var ccx = expr.cx || 0, ccy = expr.cy || 0;
        body += '<circle cx="' + px(ccx) + '" cy="' + py(ccy) + '" r="' + r * SCALE +
          '" fill="none" stroke="black" stroke-width="2"/>';
      } else if (shape === 'rectangle') {
        var w = needFiniteNumber(expr.width, 'rectangle width'), h = needFiniteNumber(expr.height, 'rectangle height');
        var rx = expr.x || 0, ry = expr.y || 0;
        body += '<rect x="' + px(rx) + '" y="' + py(ry + h) + '" width="' + w * SCALE + '" height="' + h * SCALE + '" fill="none" stroke="black" stroke-width="2"/>';
      } else if (shape === 'triangle') {
        if (!Array.isArray(expr.points) || expr.points.length !== 3) fail('visualize: triangle needs points [[x1,y1],[x2,y2],[x3,y3]]');
        var pts = expr.points.map(function (p) { return px(p[0]) + ',' + py(p[1]); }).join(' ');
        body += '<polygon points="' + pts + '" fill="none" stroke="black" stroke-width="2"/>';
      } else if (shape === 'line') {
        body += '<line x1="' + px(expr.x1 || 0) + '" y1="' + py(expr.y1 || 0) + '" x2="' + px(expr.x2 || 1) + '" y2="' + py(expr.y2 || 0) + '" stroke="black" stroke-width="2"/>';
      } else if (shape === 'point') {
        body += '<circle cx="' + px(expr.x || 0) + '" cy="' + py(expr.y || 0) + '" r="4" fill="black"/>';
      } else {
        fail('visualize: unknown shape "' + String(expr.shape) + '". Supported shapes: circle, rectangle, triangle, line, point.');
      }
      return body + close;
    }
    // function plot
    if (typeof expr !== 'string') fail('visualize: pass a function string in x, or a figure object {shape, ...}');
    var tree = parseFormula(expr);
    var vars = variablesIn(tree);
    if (vars.length === 0) fail('visualize: expression "' + expr + '" has no variable to plot');
    if (vars.length > 1 || vars[0] !== 'x') {
      fail('visualize: 2D plots support a single variable named x; got variables: ' + vars.join(', '));
    }
    var body = open('Plot of y = ' + expr);
    var segments = [], current = [];
    var N = 400;
    for (var i = 0; i <= N; i++) {
      var x = -10 + 20 * i / N, y;
      try { y = evalTree(tree, { x: x }); } catch (e) { y = NaN; }
      if (!isFiniteNumber(y) || y < -11 || y > 11) {
        if (current.length > 1) segments.push(current);
        current = [];
        continue;
      }
      current.push(px(x).toFixed(1) + ',' + py(Math.max(-10, Math.min(10, y))).toFixed(1));
    }
    if (current.length > 1) segments.push(current);
    segments.forEach(function (seg) {
      body += '<polyline points="' + seg.join(' ') + '" fill="none" stroke="blue" stroke-width="2"/>';
    });
    body += '<text x="8" y="18" font-size="14" fill="black">y = ' + svgEscape(expr) + '</text>';
    return body + close;
  }

  /* ---------------- simulation ---------------- */
  function simulate(model, params) {
    if (typeof model !== 'string') fail('simulate: model must be a string');
    params = params || {};
    var m = model.toLowerCase().replace(/[-_ ]/g, '');
    function intParam(name, def, min, max) {
      var v = params[name] === undefined ? def : params[name];
      if (!Number.isInteger(v) || v < min || v > max) {
        fail('simulate: ' + name + ' must be an integer between ' + min + ' and ' + max + ', got ' + String(v));
      }
      return v;
    }
    function numParam(name, def) {
      var v = params[name] === undefined ? def : params[name];
      return needFiniteNumber(v, 'simulate ' + name);
    }
    if (m === 'logisticmap' || m === 'logistic') {
      var r = numParam('r', 3.7), x0 = numParam('x0', 0.5);
      var steps = intParam('steps', 50, 1, 10000);
      if (r <= 0 || r > 4) fail('simulate: logistic map r must be in (0, 4], got ' + r);
      if (x0 <= 0 || x0 >= 1) fail('simulate: logistic map x0 must be in (0, 1), got ' + x0);
      var series = [], x = x0;
      for (var i = 0; i < steps; i++) { series.push({ step: i, x: x }); x = r * x * (1 - x); }
      return { model: 'logistic-map', params: { r: r, x0: x0, steps: steps }, series: series };
    }
    if (m === 'projectile' || m === 'projectilemotion') {
      var v0 = numParam('v0', 10), angle = numParam('angle', 45);
      var g = numParam('g', 9.81), dt = numParam('dt', 0.1);
      var n = intParam('steps', 100, 1, 10000);
      if (v0 <= 0) fail('simulate: projectile v0 must be positive');
      if (angle <= 0 || angle >= 90) fail('simulate: projectile angle must be between 0 and 90 degrees (exclusive)');
      if (g <= 0) fail('simulate: projectile g must be positive');
      if (dt <= 0) fail('simulate: projectile dt must be positive');
      var th = angle * Math.PI / 180;
      var vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
      var s2 = [], t = 0, px2 = 0, py2 = 0;
      for (var j = 0; j < n; j++) {
        s2.push({ step: j, t: t, x: px2, y: py2 });
        t += dt; px2 = vx * t; py2 = vy * t - 0.5 * g * t * t;
        if (py2 < 0) { s2.push({ step: j + 1, t: t, x: px2, y: 0 }); break; }
      }
      return { model: 'projectile-motion', params: { v0: v0, angle: angle, g: g, dt: dt, steps: n }, series: s2 };
    }
    if (m === 'exponentialgrowth' || m === 'exponential') {
      var rate = numParam('rate', 0.1), ex0 = numParam('x0', 1);
      var es = intParam('steps', 20, 1, 10000);
      var eseries = [];
      for (var k = 0; k < es; k++) eseries.push({ step: k, x: ex0 * Math.pow(1 + rate, k) });
      return { model: 'exponential-growth', params: { rate: rate, x0: ex0, steps: es }, series: eseries };
    }
    if (m === 'compoundinterest' || m === 'compound') {
      var principal = numParam('principal', 1000), irate = numParam('rate', 0.05);
      var periods = intParam('periods', 10, 1, 10000);
      var cseries = [];
      for (var c = 0; c <= periods; c++) cseries.push({ step: c, balance: principal * Math.pow(1 + irate, c) });
      return { model: 'compound-interest', params: { principal: principal, rate: irate, periods: periods }, series: cseries };
    }
    if (m === 'harmonicoscillator' || m === 'harmonic') {
      var omega = numParam('omega', 1), hx0 = numParam('x0', 1), hv0 = numParam('v0', 0);
      var hdt = numParam('dt', 0.01);
      var hs = intParam('steps', 100, 1, 10000);
      if (omega <= 0) fail('simulate: harmonic oscillator omega must be positive');
      if (hdt <= 0) fail('simulate: harmonic oscillator dt must be positive');
      var hx = hx0, hv = hv0, hseries = [];
      for (var h = 0; h < hs; h++) {
        hseries.push({ step: h, t: h * hdt, x: hx, v: hv });
        var acc = -omega * omega * hx;
        hv += acc * hdt; hx += hv * hdt;
      }
      return { model: 'harmonic-oscillator', params: { omega: omega, x0: hx0, v0: hv0, dt: hdt, steps: hs }, series: hseries };
    }
    fail('simulate: unknown model "' + model + '". Supported: logistic-map, projectile-motion, exponential-growth, compound-interest, harmonic-oscillator.');
  }

  /* ---------------- symbolic differentiation (internal, for solve) ---------------- */
  function isConstNum(node, val) {
    return node.type === 'number' && (val === undefined || node.value === val);
  }
  function simplify(node) {
    if (node.type === 'binary') {
      var l = simplify(node.left), r = simplify(node.right);
      if (l.type === 'number' && r.type === 'number') {
        try { return { type: 'number', value: evalTree({ type: 'binary', op: node.op, left: l, right: r }, {}) }; } catch (e) { /* fall through */ }
      }
      if (node.op === '+') {
        if (isConstNum(l, 0)) return r;
        if (isConstNum(r, 0)) return l;
      }
      if (node.op === '-') {
        if (isConstNum(r, 0)) return l;
        if (isConstNum(l, 0)) return { type: 'unary', op: '-', arg: r };
      }
      if (node.op === '*') {
        if (isConstNum(l, 0) || isConstNum(r, 0)) return { type: 'number', value: 0 };
        if (isConstNum(l, 1)) return r;
        if (isConstNum(r, 1)) return l;
      }
      if (node.op === '/') {
        if (isConstNum(l, 0)) return { type: 'number', value: 0 };
        if (isConstNum(r, 1)) return l;
      }
      if (node.op === '^') {
        if (isConstNum(r, 0)) return { type: 'number', value: 1 };
        if (isConstNum(r, 1)) return l;
        if (isConstNum(l, 0)) return { type: 'number', value: 0 };
        if (isConstNum(l, 1)) return { type: 'number', value: 1 };
      }
      return { type: 'binary', op: node.op, left: l, right: r };
    }
    if (node.type === 'unary') {
      var a = simplify(node.arg);
      if (a.type === 'number') return { type: 'number', value: -a.value };
      return { type: 'unary', op: '-', arg: a };
    }
    if (node.type === 'call') return { type: 'call', name: node.name, arg: simplify(node.arg) };
    return node;
  }

  function diff(node, v) {
    switch (node.type) {
      case 'number': case 'constant': return { type: 'number', value: 0 };
      case 'variable': return { type: 'number', value: node.name === v ? 1 : 0 };
      case 'unary': return simplify({ type: 'unary', op: '-', arg: diff(node.arg, v) });
      case 'call': {
        var d = diff(node.arg, v);
        switch (node.name) {
          case 'sin': return simplify({ type: 'binary', op: '*', left: { type: 'call', name: 'cos', arg: node.arg }, right: d });
          case 'cos': return simplify({ type: 'binary', op: '*', left: { type: 'unary', op: '-', arg: { type: 'call', name: 'sin', arg: node.arg } }, right: d });
          case 'exp': return simplify({ type: 'binary', op: '*', left: node, right: d });
          case 'log': case 'ln': return simplify({ type: 'binary', op: '/', left: d, right: node.arg });
          case 'sqrt': return simplify({ type: 'binary', op: '/', left: d, right: { type: 'binary', op: '*', left: { type: 'number', value: 2 }, right: node } });
          case 'tan': {
            var cos = { type: 'call', name: 'cos', arg: node.arg };
            return simplify({ type: 'binary', op: '/', left: d, right: { type: 'binary', op: '^', left: cos, right: { type: 'number', value: 2 } } });
          }
          default: fail('solve derivative: cannot differentiate "' + node.name + '" symbolically');
        }
      }
      case 'binary': {
        var u = node.left, w = node.right, du = diff(u, v), dw = diff(w, v);
        switch (node.op) {
          case '+': return simplify({ type: 'binary', op: '+', left: du, right: dw });
          case '-': return simplify({ type: 'binary', op: '-', left: du, right: dw });
          case '*': return simplify({ type: 'binary', op: '+',
            left: { type: 'binary', op: '*', left: du, right: w },
            right: { type: 'binary', op: '*', left: u, right: dw } });
          case '/': return simplify({ type: 'binary', op: '/',
            left: { type: 'binary', op: '-',
              left: { type: 'binary', op: '*', left: du, right: w },
              right: { type: 'binary', op: '*', left: u, right: dw } },
            right: { type: 'binary', op: '^', left: w, right: { type: 'number', value: 2 } } });
          case '^': {
            if (w.type === 'number') {
              return simplify({ type: 'binary', op: '*',
                left: { type: 'binary', op: '*', left: w, right: { type: 'binary', op: '^', left: u, right: { type: 'number', value: w.value - 1 } } },
                right: du });
            }
            if (u.type === 'number' || u.type === 'constant') {
              return simplify({ type: 'binary', op: '*',
                left: { type: 'binary', op: '*', left: node, right: { type: 'call', name: 'log', arg: u } },
                right: dw });
            }
            // general case: d(u^w) = u^w * (w' ln u + w u'/u)
            return simplify({ type: 'binary', op: '*', left: node,
              right: { type: 'binary', op: '+',
                left: { type: 'binary', op: '*', left: dw, right: { type: 'call', name: 'log', arg: u } },
                right: { type: 'binary', op: '*', left: w, right: { type: 'binary', op: '/', left: du, right: u } } } });
          }
          default: fail('solve derivative: unknown operator "' + node.op + '"');
        }
      }
      default: fail('solve derivative: unknown node type "' + node.type + '"');
    }
  }

  function determinant(matrix) {
    var n = matrix.length;
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    var det = 0;
    for (var j = 0; j < n; j++) {
      var minor = [];
      for (var i = 1; i < n; i++) {
        var row = [];
        for (var k = 0; k < n; k++) if (k !== j) row.push(matrix[i][k]);
        minor.push(row);
      }
      det += (j % 2 === 0 ? 1 : -1) * matrix[0][j] * determinant(minor);
    }
    return det;
  }

  function validateMatrix(m) {
    if (!Array.isArray(m) || m.length === 0) fail('solve determinant: matrix must be a non-empty array of rows');
    var n = m.length;
    for (var i = 0; i < n; i++) {
      if (!Array.isArray(m[i]) || m[i].length !== n) fail('solve determinant: matrix must be square');
      for (var j = 0; j < n; j++) needFiniteNumber(m[i][j], 'solve determinant matrix entry');
    }
    return n;
  }

  /* ---------------- universal solver ---------------- */
  var SOLVE_TYPES = ['linear-equation', 'quadratic', 'derivative',
    'integral-estimate', 'determinant', 'system-2x2', 'gcd', 'statistics',
    'evaluate', 'factorial'];

  function solve(problem) {
    if (!problem || typeof problem !== 'object' || typeof problem.type !== 'string') {
      fail('solve: problem must be {type, data}. Supported types: ' + SOLVE_TYPES.join(', ') + '.');
    }
    var type = problem.type, data = problem.data || {};
    if (type === 'linear-equation') {
      var a = needFiniteNumber(data.a, 'linear-equation a'), b = needFiniteNumber(data.b, 'linear-equation b');
      if (a === 0) fail('solve linear-equation: a must not be 0 (otherwise there is no unique solution)');
      return { type: type, method: 'isolate the unknown: x = -b/a', result: -b / a,
        steps: ['a*x + b = 0', 'a*x = ' + (-b), 'x = ' + (-b / a)] };
    }
    if (type === 'quadratic') {
      var qa = needFiniteNumber(data.a, 'quadratic a'), qb = needFiniteNumber(data.b, 'quadratic b'), qc = needFiniteNumber(data.c, 'quadratic c');
      if (qa === 0) fail('solve quadratic: a must not be 0 (that is a linear equation, not a quadratic)');
      var disc = qb * qb - 4 * qa * qc;
      if (disc >= 0) {
        var sq = Math.sqrt(disc);
        return { type: type, method: 'quadratic formula', discriminant: disc,
          result: [(-qb + sq) / (2 * qa), (-qb - sq) / (2 * qa)],
          steps: ['discriminant = b^2 - 4ac = ' + disc, 'x = (-b ± sqrt(discriminant)) / 2a'] };
      }
      var re = -qb / (2 * qa), im = Math.sqrt(-disc) / (2 * qa);
      return { type: type, method: 'quadratic formula (complex roots)', discriminant: disc,
        result: [{ re: re, im: im }, { re: re, im: -im }],
        steps: ['discriminant = b^2 - 4ac = ' + disc + ' (negative, so the roots are complex)'] };
    }
    if (type === 'derivative') {
      if (typeof data.expr !== 'string') fail('solve derivative: data.expr must be a formula string');
      var v = data.variable || 'x';
      var tree = parseFormula(data.expr);
      var dTree = simplify(diff(tree, v));
      var dStr = treeToString(dTree);
      var out = { type: type, method: 'symbolic differentiation (' + v + ')',
        derivative: dStr, result: dStr };
      if (data.at !== undefined) {
        var vars = {}; vars[v] = needFiniteNumber(data.at, 'derivative at');
        out.valueAt = evalTree(dTree, vars);
        out.result = out.valueAt;
      }
      return out;
    }
    if (type === 'integral-estimate') {
      if (typeof data.expr !== 'string') fail('solve integral-estimate: data.expr must be a formula string');
      var ia = needFiniteNumber(data.a, 'integral-estimate a'), ib = needFiniteNumber(data.b, 'integral-estimate b');
      var n = data.n === undefined ? 1000 : data.n;
      if (!Number.isInteger(n) || n < 2) fail('solve integral-estimate: n must be an integer >= 2');
      if (n % 2 === 1) n += 1;
      var itree = parseFormula(data.expr);
      var h = (ib - ia) / n, sum = 0;
      for (var i = 0; i <= n; i++) {
        var xi = ia + i * h, fxi;
        try { fxi = evalTree(itree, { x: xi }); } catch (e) { fail('solve integral-estimate: function undefined at x = ' + xi + ' (' + e.message + ')'); }
        if (!isFiniteNumber(fxi)) fail('solve integral-estimate: function is not finite at x = ' + xi);
        var w = (i === 0 || i === n) ? 1 : (i % 2 === 1 ? 4 : 2);
        sum += w * fxi;
      }
      return { type: type, method: "Simpson's rule with n = " + n + ' subintervals',
        result: sum * h / 3, interval: [ia, ib], n: n };
    }
    if (type === 'determinant') {
      if (!Array.isArray(data.matrix)) fail('solve determinant: data.matrix must be a 2D array');
      validateMatrix(data.matrix);
      return { type: type, method: 'cofactor expansion', result: determinant(data.matrix) };
    }
    if (type === 'system-2x2') {
      var a1 = needFiniteNumber(data.a1, 'system-2x2 a1'), b1 = needFiniteNumber(data.b1, 'system-2x2 b1'), c1 = needFiniteNumber(data.c1, 'system-2x2 c1');
      var a2 = needFiniteNumber(data.a2, 'system-2x2 a2'), b2 = needFiniteNumber(data.b2, 'system-2x2 b2'), c2 = needFiniteNumber(data.c2, 'system-2x2 c2');
      var det = a1 * b2 - a2 * b1;
      if (det === 0) fail('solve system-2x2: the system is singular (determinant 0); no unique solution exists');
      return { type: type, method: "Cramer's rule",
        result: { x: (c1 * b2 - c2 * b1) / det, y: (a1 * c2 - a2 * c1) / det } };
    }
    if (type === 'gcd') {
      var ga = data.a, gb = data.b;
      if (!Number.isInteger(ga) || !Number.isInteger(gb)) fail('solve gcd: a and b must be integers');
      var x = Math.abs(ga), y = Math.abs(gb);
      if (x === 0 && y === 0) fail('solve gcd: gcd(0, 0) is undefined');
      while (y !== 0) { var t = x % y; x = y; y = t; }
      return { type: type, method: 'Euclidean algorithm', result: x };
    }
    if (type === 'statistics') {
      if (!Array.isArray(data.values) || data.values.length === 0) fail('solve statistics: data.values must be a non-empty array of numbers');
      var vals = data.values.slice();
      vals.forEach(function (v) { needFiniteNumber(v, 'statistics value'); });
      vals.sort(function (p, q) { return p - q; });
      var count = vals.length;
      var mean = vals.reduce(function (s, v) { return s + v; }, 0) / count;
      var median = count % 2 === 1 ? vals[(count - 1) / 2] : (vals[count / 2 - 1] + vals[count / 2]) / 2;
      var variance = vals.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0) / count;
      var sampleVariance = count > 1 ? variance * count / (count - 1) : 0;
      return { type: type, method: 'descriptive statistics',
        result: { count: count, mean: mean, median: median, min: vals[0], max: vals[count - 1],
          variance: variance, sampleVariance: sampleVariance,
          standardDeviation: Math.sqrt(variance), sampleStandardDeviation: Math.sqrt(sampleVariance) } };
    }
    if (type === 'evaluate') {
      if (typeof data.expr !== 'string') fail('solve evaluate: data.expr must be a formula string');
      var etree = parseFormula(data.expr);
      return { type: type, method: 'direct evaluation', result: evalTree(etree, data.variables || {}) };
    }
    if (type === 'factorial') {
      var fn = data.n;
      if (!Number.isInteger(fn) || fn < 0 || fn > 170) fail('solve factorial: n must be an integer between 0 and 170');
      var f = 1;
      for (var k = 2; k <= fn; k++) f *= k;
      return { type: type, method: 'iterative multiplication', result: f };
    }
    fail('solve: unknown problem type "' + type + '". Supported types: ' + SOLVE_TYPES.join(', ') + '.');
  }

  /* ---------------- recursive generator engine ---------------- */
  function slugify(name) {
    return String(name).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'unnamed-operation';
  }

  function treeToJS(node) {
    if (node.type === 'number') return String(node.value);
    if (node.type === 'variable') return node.name;
    if (node.type === 'constant') return String(node.value);
    if (node.type === 'call') {
      var fn = { sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan', asin: 'Math.asin',
        acos: 'Math.acos', atan: 'Math.atan', log: 'Math.log', ln: 'Math.log',
        log10: 'Math.log10', sqrt: 'Math.sqrt', exp: 'Math.exp', abs: 'Math.abs' }[node.name];
      return fn + '(' + treeToJS(node.arg) + ')';
    }
    if (node.type === 'unary') return '(-' + treeToJS(node.arg) + ')';
    if (node.type === 'binary') {
      if (node.op === '^') return 'Math.pow(' + treeToJS(node.left) + ', ' + treeToJS(node.right) + ')';
      return '(' + treeToJS(node.left) + ' ' + node.op + ' ' + treeToJS(node.right) + ')';
    }
    return 'NaN';
  }

  function newGenerator(spec) {
    if (!spec || typeof spec !== 'object') fail('newGenerator: spec must be an object {name, definition, examples}');
    if (typeof spec.name !== 'string' || spec.name.trim() === '') fail('newGenerator: spec.name must be a non-empty string');
    if (typeof spec.definition !== 'string' || spec.definition.trim() === '') fail('newGenerator: spec.definition must be a non-empty string');
    var name = spec.name.trim();
    var slug = slugify(name);
    var definition = spec.definition.trim();
    var examples = Array.isArray(spec.examples) ? spec.examples : [];
    // Try to interpret the definition as a formula (possibly after "f(x) = ").
    var formulaText = definition;
    var m = /^[^=]*=\s*(.+)$/.exec(definition);
    if (m) formulaText = m[1];
    var tree = null, vars = [], parseError = null;
    try { tree = parseFormula(formulaText); vars = variablesIn(tree); } catch (e) { parseError = e.message; }
    var evaluable = tree !== null && vars.length >= 1 && vars.length <= 2;
    var domain = evaluable ? (vars.length === 1 ? 'real numbers (single input ' + vars[0] + ')' : 'pairs of real numbers (' + vars.join(', ') + ')') : 'not determined from the definition — refine by hand';
    var codomain = evaluable ? 'real numbers' : 'not determined from the definition — refine by hand';
    var computedExamples = [];
    var tests = [];
    examples.forEach(function (ex, i) {
      var entry = { input: ex.input === undefined ? ex : ex.input, expected: ex.expected === undefined ? ex.output : ex.expected };
      var computed = null, computedOk = false;
      if (evaluable && tree) {
        try {
          var env = {};
          if (vars.length === 1) env[vars[0]] = entry.input;
          else if (Array.isArray(entry.input) && entry.input.length === 2) { env[vars[0]] = entry.input[0]; env[vars[1]] = entry.input[1]; }
          else if (entry.input && typeof entry.input === 'object') { env = entry.input; }
          if (Object.keys(env).length === vars.length) {
            computed = evalTree(tree, env);
            computedOk = true;
          }
        } catch (e) { computed = null; }
      }
      if (computedOk) {
        entry.computed = computed;
        entry.matchesExample = entry.expected === undefined || entry.expected === null ? null : deepEqual(computed, entry.expected, 1e-9);
      }
      computedExamples.push(entry);
      tests.push({
        description: 'example ' + (i + 1) + ': ' + name + '(' + JSON.stringify(entry.input) + ')',
        input: entry.input,
        expected: entry.expected !== undefined ? entry.expected : computed,
        computed: computedOk ? computed : null,
        status: computedOk ? (entry.expected === undefined ? 'computed (no expected value supplied)' : (deepEqual(computed, entry.expected, 1e-9) ? 'pass' : 'FAIL — computed value differs from the supplied example')) : 'cannot compute from the definition as written'
      });
    });
    // empirical property checks (observations, not proofs) when evaluable
    var properties = [];
    if (evaluable && tree && vars.length === 2) {
      var comm = true, assoc = true, idFound = null;
      try {
        var pairs = [[2, 3], [3, 5], [1, 4], [0, 7]];
        pairs.forEach(function (pr) {
          var envA = {}, envB = {};
          envA[vars[0]] = pr[0]; envA[vars[1]] = pr[1];
          envB[vars[0]] = pr[1]; envB[vars[1]] = pr[0];
          if (Math.abs(evalTree(tree, envA) - evalTree(tree, envB)) > 1e-9) comm = false;
        });
        var triples = [[1, 2, 3], [2, 3, 4]];
        triples.forEach(function (tr) {
          var e1 = {}, e2 = {};
          e1[vars[0]] = evalTree(tree, (function () { var o = {}; o[vars[0]] = tr[0]; o[vars[1]] = tr[1]; return o; })());
          e1[vars[1]] = tr[2];
          e2[vars[0]] = tr[0];
          e2[vars[1]] = evalTree(tree, (function () { var o = {}; o[vars[0]] = tr[1]; o[vars[1]] = tr[2]; return o; })());
          if (Math.abs(evalTree(tree, e1) - evalTree(tree, e2)) > 1e-9) assoc = false;
        });
        for (var cand = 0; cand <= 2; cand++) {
          var okId = true;
          [2, 5, 9].forEach(function (v) {
            var env = {}; env[vars[0]] = v; env[vars[1]] = cand;
            if (Math.abs(evalTree(tree, env) - v) > 1e-9) okId = false;
          });
          if (okId) { idFound = cand; break; }
        }
      } catch (e) { comm = false; assoc = false; }
      properties.push({ name: 'commutative', status: comm ? 'observed on sampled pairs' : 'not observed on sampled pairs',
        note: 'Empirical check only — not a proof.' });
      properties.push({ name: 'associative', status: assoc ? 'observed on sampled triples' : 'not observed on sampled triples',
        note: 'Empirical check only — not a proof.' });
      properties.push({ name: 'identity element', status: idFound === null ? 'none found among 0, 1, 2' : 'observed identity ' + idFound + ' on sampled values',
        note: 'Empirical check only — not a proof.' });
    } else if (evaluable && tree && vars.length === 1) {
      properties.push({ name: 'single-variable operation', status: 'definition parses as a function of ' + vars[0],
        note: 'Commutativity/associativity do not apply to a single-variable operation.' });
    } else {
      properties.push({ name: 'properties', status: 'not derivable',
        note: 'The definition did not parse as a formula' + (parseError ? ' (' + parseError + ')' : '') + '; properties must be established by hand and proved, not assumed.' });
    }
    var code = null;
    if (evaluable && tree) {
      var fnName = slug.replace(/-/g, '_');
      var params = vars.join(', ');
      code = 'function ' + fnName + '(' + params + ') {\n  return ' + treeToJS(tree) + ';\n}';
    }
    var formal = {
      name: name,
      slug: slug,
      version: '1.0.0',
      definition: definition,
      formula: evaluable ? treeToString(tree) : null,
      variables: vars,
      domain: domain,
      codomain: codomain,
      properties: properties,
      examples: computedExamples,
      tests: tests,
      code: code,
      notes: [
        'Generated by the recursive generator engine (math-engines.js newGenerator).',
        'Properties marked "observed" are empirical checks on sampled values, not proofs.',
        'Where the definition did not parse as a formula, the specification is structural only and must be completed by hand.'
      ]
    };
    return formal;
  }

  /* ---------------- exports ---------------- */
  return {
    parseFormula: parseFormula,
    symbolTable: symbolTable,
    Rational: Rational,
    exactAdd: exactAdd,
    exactMul: exactMul,
    exactDiv: exactDiv,
    exactPow: exactPow,
    toPrecision: toPrecision,
    errorBound: errorBound,
    prove: prove,
    checkProof: checkProof,
    verifyIndependent: verifyIndependent,
    knowledgeGraph: knowledgeGraph,
    discoverPatterns: discoverPatterns,
    reproduce: reproduce,
    compatible: compatible,
    uncertainty: uncertainty,
    benchmark: benchmark,
    convert: convert,
    visualize: visualize,
    simulate: simulate,
    solve: solve,
    newGenerator: newGenerator,
    version: '1.0.0'
  };
}));
