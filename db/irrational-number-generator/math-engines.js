/* math-engines.js — Shared mathematics engines for the Universal Mathematics
 * Generator System (program home: ~/workspace/hidden_files/
 * universal-mathematics-generators-2026-12-04/).
 *
 * INTERIM — replace with canonical wave-eng-1/math-engines.js at the program
 * wiring pass. The canonical wave-eng-1 file is on disk but incomplete (it
 * ends mid-function and fails node --check), so this interim file implements
 * ONLY the functions this chunk (wave-math-3) uses, with the same names and
 * signatures as the canonical interface in BUILD-GUIDE-MATH.md. Functions the
 * canonical engine provides but this chunk does not use (prove, checkProof,
 * simulate, solve, newGenerator, benchmark, uncertainty, compatible) are NOT
 * implemented here; the wiring pass replaces this whole file with the
 * canonical engine, which provides them.
 *
 * Implemented here: parseFormula, evaluateFormula, symbolTable, Rational,
 * exactAdd, exactMul, exactDiv, exactPow, toPrecision, errorBound,
 * verifyIndependent, knowledgeGraph, discoverPatterns, reproduce, convert,
 * visualize, plus shared number-theory helpers this chunk needs
 * (gcd, lcm, isPrime, factorize, modPow, modInverse).
 *
 * Dependency-free JavaScript, UMD-style: works in Node via require() AND in
 * the browser via <script> (no Node-only APIs, no external dependencies).
 * Version 1.0.0-interim, 2026-12-04.
 */
(function (root, factory) {
  if (typeof module === 'object' && module !== null && typeof module.exports === 'object') {
    module.exports = factory();
  } else {
    root.MathEngines = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function fail(msg) { throw new Error(msg); }
  function isFiniteNumber(x) { return typeof x === 'number' && Number.isFinite(x); }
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
   *          factor := power ('^' power)*
   *          power := ('-'|'+')? atom
   *          atom := number | constant | variable | function '(' expr ')' | '(' expr ')'
   * AST nodes: {type:'number',value} {type:'constant',name,value}
   * {type:'variable',name} {type:'unary',op:'-',arg} {type:'binary',op,left,right}
   * {type:'call',name,arg}
   */
  var CONSTANTS = { pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, gamma: 0.5772156649015329, tau: 2 * Math.PI };
  var FUNCTIONS = ['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'exp', 'abs'];
  function parseFormula(expr) {
    if (typeof expr !== 'string' || expr.trim() === '') fail('parseFormula: expr must be a non-empty string');
    var s = expr.replace(/\s+/g, '');
    var pos = 0;
    function peek() { return s.charAt(pos); }
    function next() { return s.charAt(pos++); }
    function parseExpr() {
      var left = parseTerm();
      while (peek() === '+' || peek() === '-') {
        var op = next();
        left = { type: 'binary', op: op, left: left, right: parseTerm() };
      }
      return left;
    }
    function parseTerm() {
      var left = parseFactor();
      while (true) {
        var c = peek();
        if (c === '*' || c === '/') {
          var op = next();
          left = { type: 'binary', op: op, left: left, right: parseFactor() };
        } else if (c && (c >= '0' && c <= '9' || c === '.' || c === '(' || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'))) {
          // implicit multiplication: 2x, 2(3), xy
          left = { type: 'binary', op: '*', left: left, right: parseFactor() };
        } else break;
      }
      return left;
    }
    function parseFactor() {
      var base = parsePower();
      if (peek() === '^') { next(); return { type: 'binary', op: '^', left: base, right: parseFactor() }; }
      return base;
    }
    function parsePower() {
      if (peek() === '-') { next(); return { type: 'unary', op: '-', arg: parsePower() }; }
      if (peek() === '+') { next(); return parsePower(); }
      return parseAtom();
    }
    function parseAtom() {
      var c = peek();
      if (c === '(') { next(); var e = parseExpr(); if (peek() !== ')') fail('parseFormula: missing closing parenthesis'); next(); return e; }
      if ((c >= '0' && c <= '9') || c === '.') {
        var num = '';
        while ((peek() >= '0' && peek() <= '9') || peek() === '.') num += next();
        if (num === '.' || num === '') fail('parseFormula: bad number');
        return { type: 'number', value: parseFloat(num) };
      }
      if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_') {
        var name = '';
        while ((peek() >= 'a' && peek() <= 'z') || (peek() >= 'A' && peek() <= 'Z') || (peek() >= '0' && peek() <= '9') || peek() === '_') name += next();
        if (peek() === '(') {
          next();
          var arg = parseExpr();
          if (peek() !== ')') fail('parseFormula: missing closing parenthesis after function');
          next();
          if (FUNCTIONS.indexOf(name) < 0) fail('parseFormula: unknown function ' + name);
          return { type: 'call', name: name, arg: arg };
        }
        if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) {
          return { type: 'constant', name: name, value: CONSTANTS[name] };
        }
        if (name === 'i') return { type: 'constant', name: 'i', value: null };
        return { type: 'variable', name: name };
      }
      fail('parseFormula: unexpected character ' + JSON.stringify(c) + ' at position ' + pos);
    }
    var tree = parseExpr();
    if (pos !== s.length) fail('parseFormula: trailing characters at position ' + pos);
    return tree;
  }
  function evaluateFormula(ast, vars) {
    vars = vars || {};
    if (!ast || typeof ast !== 'object') fail('evaluateFormula: ast must be an object');
    switch (ast.type) {
      case 'number': return ast.value;
      case 'constant':
        if (ast.name === 'i') fail('evaluateFormula: imaginary unit i has no real value');
        return ast.value;
      case 'variable':
        if (!(ast.name in vars)) fail('evaluateFormula: no value for variable ' + ast.name);
        return needFiniteNumber(vars[ast.name], 'variable ' + ast.name);
      case 'unary': return -evaluateFormula(ast.arg, vars);
      case 'binary': {
        var l = evaluateFormula(ast.left, vars), r = evaluateFormula(ast.right, vars);
        if (ast.op === '+') return l + r;
        if (ast.op === '-') return l - r;
        if (ast.op === '*') return l * r;
        if (ast.op === '/') { if (r === 0) fail('evaluateFormula: division by zero'); return l / r; }
        if (ast.op === '^') return Math.pow(l, r);
        fail('evaluateFormula: unknown operator ' + ast.op);
        break;
      }
      case 'call': {
        var v = evaluateFormula(ast.arg, vars);
        if (ast.name === 'sqrt') { if (v < 0) fail('evaluateFormula: square root of a negative number'); return Math.sqrt(v); }
        if (ast.name === 'sin') return Math.sin(v);
        if (ast.name === 'cos') return Math.cos(v);
        if (ast.name === 'tan') return Math.tan(v);
        if (ast.name === 'log' || ast.name === 'ln') { if (v <= 0) fail('evaluateFormula: logarithm of a non-positive number'); return Math.log(v); }
        if (ast.name === 'exp') return Math.exp(v);
        if (ast.name === 'abs') return Math.abs(v);
        fail('evaluateFormula: unknown function ' + ast.name);
        break;
      }
      default: fail('evaluateFormula: unknown node type ' + ast.type);
    }
  }

  /* ---------------- symbol table (symbolTable) ---------------- */
  function symbolTable() {
    var greek = [
      { symbol: 'α', name: 'alpha', kind: 'greek-letter' },
      { symbol: 'β', name: 'beta', kind: 'greek-letter' },
      { symbol: 'γ', name: 'gamma', kind: 'greek-letter' },
      { symbol: 'δ', name: 'delta', kind: 'greek-letter' },
      { symbol: 'ε', name: 'epsilon', kind: 'greek-letter' },
      { symbol: 'θ', name: 'theta', kind: 'greek-letter' },
      { symbol: 'λ', name: 'lambda', kind: 'greek-letter' },
      { symbol: 'μ', name: 'mu', kind: 'greek-letter' },
      { symbol: 'π', name: 'pi', kind: 'greek-letter' },
      { symbol: 'φ', name: 'phi', kind: 'greek-letter' },
      { symbol: 'ψ', name: 'psi', kind: 'greek-letter' },
      { symbol: 'ω', name: 'omega', kind: 'greek-letter' }
    ];
    var operators = [
      { symbol: '+', name: 'plus', kind: 'operator' },
      { symbol: '−', name: 'minus', kind: 'operator' },
      { symbol: '×', name: 'times', kind: 'operator' },
      { symbol: '÷', name: 'divided by', kind: 'operator' },
      { symbol: '√', name: 'square root', kind: 'operator' },
      { symbol: '^', name: 'to the power of', kind: 'operator' },
      { symbol: '≡', name: 'congruent to', kind: 'operator' },
      { symbol: '∑', name: 'sum', kind: 'operator' },
      { symbol: '∫', name: 'integral', kind: 'operator' },
      { symbol: '∞', name: 'infinity', kind: 'operator' }
    ];
    var constants = [
      { symbol: 'π', name: 'pi', kind: 'constant', value: Math.PI },
      { symbol: 'e', name: 'euler-number', kind: 'constant', value: Math.E },
      { symbol: 'φ', name: 'golden-ratio', kind: 'constant', value: (1 + Math.sqrt(5)) / 2 },
      { symbol: 'γ', name: 'euler-mascheroni', kind: 'constant', value: 0.5772156649015329 },
      { symbol: 'i', name: 'imaginary-unit', kind: 'constant', value: null }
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
    if (x !== null && typeof x === 'object' && 'num' in x && 'den' in x) return Rational(x.num, x.den);
    if (Array.isArray(x) && x.length === 2) return Rational(x[0], x[1]);
    if (typeof x === 'string' && /^[+-]?[0-9]+\s*\/\s*[+-]?[0-9]+$/.test(x)) {
      var parts = x.split('/'); return Rational(parts[0].trim(), parts[1].trim());
    }
    if (typeof x === 'number' || typeof x === 'bigint' || typeof x === 'string') return Rational(x, 1);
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
    return {
      __rational: true, num: num, den: den,
      toString: function () { return den === 1n ? num.toString() : num.toString() + '/' + den.toString(); },
      toJSON: function () { return this.toString(); },
      valueOf: function () { return Number(num) / Number(den); }
    };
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
    return { method: m || 'unknown', value: value, bound: null,
      note: 'Cannot derive an error bound for method ' + JSON.stringify(method) + ' without its parameters.' };
  }

  /* ---------------- independent verification ---------------- */
  function methodToFn(m, what) {
    if (typeof m === 'function') return { name: m.name || what, fn: m };
    if (m && typeof m === 'object' && typeof m.fn === 'function') return { name: m.name || what, fn: m.fn };
    fail('verifyIndependent: ' + what + ' must be a function or {name, fn}');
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
    function E(id, name, division, kind, statement, links) {
      return { id: id, name: name, division: division, kind: kind, statement: statement, links: links };
    }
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
      E('KG-006', 'Irrational numbers', 'Number systems and number theory', 'definition',
        'Real numbers that are not rational; their decimal expansions never end and never repeat.',
        ['KG-004', 'KG-003', 'KG-031']),
      E('KG-007', 'Prime numbers', 'Number systems and number theory', 'definition',
        'Whole numbers greater than 1 whose only divisors are 1 and themselves.',
        ['KG-001', 'KG-003', 'KG-008']),
      E('KG-008', 'Composite numbers', 'Number systems and number theory', 'definition',
        'Whole numbers greater than 1 that are not prime; each is a product of primes.',
        ['KG-002', 'KG-007', 'KG-009']),
      E('KG-009', 'Greatest common divisor', 'Number systems and number theory', 'definition',
        'The largest whole number dividing two or more numbers exactly; found by Euclid\'s algorithm.',
        ['KG-008', 'KG-010', 'KG-002']),
      E('KG-010', 'Least common multiple', 'Number systems and number theory', 'definition',
        'The smallest positive whole number that is a multiple of two or more numbers.',
        ['KG-009', 'KG-002', 'KG-008']),
      E('KG-011', 'Modular arithmetic', 'Number systems and number theory', 'definition',
        'Arithmetic with remainders after division by a fixed modulus; a and b are congruent when they leave the same remainder.',
        ['KG-002', 'KG-009', 'KG-010']),
      E('KG-012', 'Algebraic numbers', 'Number systems and number theory', 'definition',
        'Numbers that are roots of a non-zero polynomial with integer coefficients.',
        ['KG-003', 'KG-004', 'KG-013']),
      E('KG-013', 'Transcendental numbers', 'Number systems and number theory', 'definition',
        'Numbers that are not algebraic; pi and e are transcendental.',
        ['KG-004', 'KG-012', 'KG-006']),
      E('KG-014', 'Imaginary numbers', 'Number systems and number theory', 'definition',
        'Real multiples of i, the square root of -1; the square root of a negative number is imaginary.',
        ['KG-005', 'KG-004', 'KG-006'])
    ];
    return {
      entries: entries,
      get: function (id) {
        for (var i = 0; i < entries.length; i++) if (entries[i].id === id) return entries[i];
        return null;
      },
      find: function (name) {
        var n = String(name || '').toLowerCase();
        return entries.filter(function (e) { return e.name.toLowerCase().indexOf(n) !== -1; });
      },
      links: function (id) {
        var e = this.get(id);
        if (!e) return [];
        return e.links.map(function (lid) { return entries.filter(function (x) { return x.id === lid; })[0]; }).filter(Boolean);
      }
    };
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
    checks.push('constant');
    if (seq.every(function (v) { return allClose(v, seq[0]); })) {
      return { found: true, checks: checks,
        pattern: { kind: 'constant', description: 'Every term equals ' + seq[0] + '.',
          parameters: { value: seq[0] }, formula: 'a(n) = ' + seq[0], next: [seq[0], seq[0], seq[0]] } };
    }
    checks.push('arithmetic');
    var d1 = [];
    for (var i = 1; i < seq.length; i++) d1.push(seq[i] - seq[i - 1]);
    if (d1.every(function (v) { return allClose(v, d1[0]); })) {
      var d = d1[0];
      return { found: true, checks: checks,
        pattern: { kind: 'arithmetic', description: 'Arithmetic progression with common difference ' + d + '.',
          parameters: { first: seq[0], difference: d }, formula: 'a(n) = ' + seq[0] + ' + ' + d + ' * n',
          next: nextValues(function (n) { return seq[0] + d * n; }, 3) } };
    }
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
    checks.push('quadratic');
    var d2 = [];
    for (var j = 1; j < d1.length; j++) d2.push(d1[j] - d1[j - 1]);
    if (d2.length >= 2 && d2.every(function (v) { return allClose(v, d2[0]); })) {
      var a2 = d2[0] / 2, b2 = d1[0] - a2, c0 = seq[0];
      return { found: true, checks: checks,
        pattern: { kind: 'quadratic', description: 'Quadratic sequence with constant second difference ' + d2[0] + '.',
          parameters: { a: a2, b: b2, c: c0 }, formula: 'a(n) = ' + a2 + 'n^2 + ' + b2 + 'n + ' + c0,
          next: nextValues(function (n) { return a2 * n * n + b2 * n + c0; }, 3) } };
    }
    return { found: false, pattern: null, checks: checks,
      reason: 'No constant, arithmetic, geometric, or quadratic pattern fits all ' + seq.length + ' terms.' };
  }

  /* ---------------- reproducibility ---------------- */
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
        recomputed = evaluateFormula(parseFormula(record.input.expr), record.input.variables || {});
      } else {
        return { match: false, method: record.method, version: record.version || null,
          recomputed: null, expected: record.output,
          note: 'Method "' + record.method + '" is not one this interim engine can recompute. Supported: convert, evaluate. (The canonical engine supports more.)' };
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

  /* ---------------- conversion ---------------- */
  var NUM_BASES = { binary: 2, octal: 8, decimal: 10, hexadecimal: 16 };
  var NUM_DIGITS = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^[0-9]+$/, 16: /^[0-9a-fA-F]+$/ };
  function convert(value, from, to) {
    if (typeof from !== 'string' || typeof to !== 'string') fail('convert: from and to must be strings');
    var f = from.toLowerCase().trim(), t = to.toLowerCase().trim();
    if (f === t) return value;
    if (NUM_BASES[f] && NUM_BASES[t]) {
      var raw = String(value).trim();
      var negative = false;
      if (raw.charAt(0) === '-') { negative = true; raw = raw.slice(1); }
      if (raw === '') fail('convert: empty value for ' + from + ' to ' + to);
      if (!NUM_DIGITS[NUM_BASES[f]].test(raw)) fail('convert: "' + String(value) + '" is not a valid ' + from + ' number');
      var n = parseInt(raw, NUM_BASES[f]);
      if (negative) n = -n;
      if (t === 'decimal') return n;
      return (negative ? '-' : '') + n.toString(NUM_BASES[t]).toUpperCase();
    }
    if ((f === 'degrees' || f === 'degree') && (t === 'radians' || t === 'radian')) {
      return needFiniteNumber(value, 'convert degrees value') * Math.PI / 180;
    }
    if ((f === 'radians' || f === 'radian') && (t === 'degrees' || t === 'degree')) {
      return needFiniteNumber(value, 'convert radians value') * 180 / Math.PI;
    }
    if (f === 'cartesian' && t === 'polar') {
      var p = value;
      if (!p || !isFiniteNumber(p.x) || !isFiniteNumber(p.y)) fail('convert: cartesian value must be {x, y}');
      return { r: Math.hypot(p.x, p.y), theta: Math.atan2(p.y, p.x) };
    }
    if (f === 'polar' && t === 'cartesian') {
      var q = value;
      if (!q || !isFiniteNumber(q.r) || !isFiniteNumber(q.theta)) fail('convert: polar value must be {r, theta}');
      return { x: q.r * Math.cos(q.theta), y: q.r * Math.sin(q.theta) };
    }
    if (f === 'fraction' && t === 'decimal') {
      var r = toRational(value, 'convert fraction value');
      return Number(r.num) / Number(r.den);
    }
    if (f === 'decimal' && t === 'fraction') {
      var dec = needFiniteNumber(value, 'convert decimal value');
      if (dec === 0) return Rational(0, 1);
      var sign = dec < 0 ? -1 : 1, x = Math.abs(dec);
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
    fail('convert: unsupported conversion ' + from + ' to ' + to);
  }

  /* ---------------- visualization ---------------- */
  function escXml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function visualize(expr) {
    var e = String(expr || '');
    if (/mod|congruent|clock/i.test(e)) {
      // clock diagram: a 12-hour clock with the remainder marked
      var m = e.match(/(\d+)\s*mod\s*(\d+)/i);
      var a = m ? +m[1] : 17, mod = m ? +m[2] : 12;
      var r = ((a % mod) + mod) % mod;
      var ang = (r / mod) * 2 * Math.PI - Math.PI / 2;
      var x = 100 + 70 * Math.cos(ang), y = 100 + 70 * Math.sin(ang);
      return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="none" stroke="black" stroke-width="2"/><line x1="100" y1="100" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="black" stroke-width="2"/><text x="100" y="195" text-anchor="middle">' + escXml(a) + ' mod ' + escXml(mod) + ' = ' + escXml(r) + '</text></svg>';
    }
    if (/\bi\b/.test(e) && /[+-]/.test(e)) {
      // Argand diagram: point (a, b) for a+bi
      var cm = e.match(/(-?\d+(?:\.\d+)?)\s*\+\s*(-?\d+(?:\.\d+)?)\s*i/);
      var ra = cm ? +cm[1] : 3, im = cm ? +cm[2] : 4;
      var px = 100 + ra * 12, py = 100 - im * 12;
      return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><line x1="10" y1="100" x2="190" y2="100" stroke="black" stroke-width="1"/><line x1="100" y1="10" x2="100" y2="190" stroke="black" stroke-width="1"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="black"/><text x="100" y="195" text-anchor="middle">' + escXml(ra) + ' + ' + escXml(im) + 'i</text></svg>';
    }
    if (/factor/i.test(e)) {
      var fm = e.match(/(\d+)/);
      var n = fm ? +fm[1] : 12;
      var fac = factorize(n);
      return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120" viewBox="0 0 200 120"><text x="100" y="20" text-anchor="middle">' + escXml(n) + '</text><text x="100" y="50" text-anchor="middle">' + escXml(fac.join(' x ')) + '</text><text x="100" y="80" text-anchor="middle">prime factors</text></svg>';
    }
    // default: number line
    var nm = e.match(/(-?\d+(?:\.\d+)?)/);
    var v = nm ? +nm[1] : 0;
    var vx = 20 + Math.max(0, Math.min(160, (v + 5) * 16));
    return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="60" viewBox="0 0 200 60"><line x1="10" y1="30" x2="190" y2="30" stroke="black" stroke-width="2"/><circle cx="' + vx.toFixed(1) + '" cy="30" r="5" fill="black"/><text x="100" y="55" text-anchor="middle">' + escXml(v) + '</text></svg>';
  }

  /* ---------------- shared number-theory helpers (interim extras) ----------------
   * These are small shared utilities this chunk's generators need. The
   * canonical engine may expose them differently; the wiring pass reconciles.
   */
  function gcd(a, b) {
    a = Math.trunc(a); b = Math.trunc(b);
    if (!Number.isInteger(a) || !Number.isInteger(b)) fail('gcd: inputs must be integers');
    if (a === 0 && b === 0) fail('gcd: gcd(0, 0) is undefined');
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { var t = a % b; a = b; b = t; }
    return a;
  }
  function lcm(a, b) {
    a = Math.trunc(a); b = Math.trunc(b);
    if (!Number.isInteger(a) || !Number.isInteger(b)) fail('lcm: inputs must be integers');
    if (a === 0 && b === 0) fail('lcm: lcm(0, 0) is undefined');
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / gcd(a, b) * b);
  }
  function isPrime(n) {
    n = Math.trunc(n);
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (var i = 5; i * i <= n; i += 6) { if (n % i === 0 || n % (i + 2) === 0) return false; }
    return true;
  }
  function factorize(n) {
    n = Math.trunc(n);
    if (!Number.isInteger(n) || n < 2) fail('factorize: input must be an integer greater than 1');
    var out = [], m = n;
    for (var d = 2; d * d <= m; d++) { while (m % d === 0) { out.push(d); m /= d; } }
    if (m > 1) out.push(m);
    return out;
  }
  function modPow(base, exp, mod) {
    if (!Number.isInteger(mod) || mod <= 0) fail('modPow: modulus must be a positive integer');
    var b = ((Math.trunc(base) % mod) + mod) % mod, e = Math.trunc(exp), r = 1 % mod;
    if (e < 0) { b = modInverse(b, mod); e = -e; }
    while (e > 0) { if (e % 2 === 1) r = (r * b) % mod; b = (b * b) % mod; e = Math.floor(e / 2); }
    return r;
  }
  function modInverse(a, m) {
    a = ((Math.trunc(a) % m) + m) % m;
    if (gcd(a, m) !== 1) fail('modInverse: ' + a + ' has no inverse modulo ' + m + ' (not coprime)');
    var t = 0, nt = 1, r = m, nr = a;
    while (nr !== 0) { var q = Math.floor(r / nr); var tt = t - q * nt; t = nt; nt = tt; var rr = r - q * nr; r = nr; nr = rr; }
    return ((t % m) + m) % m;
  }

  return {
    parseFormula: parseFormula,
    evaluateFormula: evaluateFormula,
    symbolTable: symbolTable,
    Rational: Rational,
    exactAdd: exactAdd,
    exactMul: exactMul,
    exactDiv: exactDiv,
    exactPow: exactPow,
    toPrecision: toPrecision,
    errorBound: errorBound,
    verifyIndependent: verifyIndependent,
    knowledgeGraph: knowledgeGraph,
    discoverPatterns: discoverPatterns,
    reproduce: reproduce,
    convert: convert,
    visualize: visualize,
    gcd: gcd,
    lcm: lcm,
    isPrime: isPrime,
    factorize: factorize,
    modPow: modPow,
    modInverse: modInverse
  };
}));
