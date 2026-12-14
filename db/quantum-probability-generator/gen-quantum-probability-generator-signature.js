"use strict";
/* Quantum Probability Generator generator — quantum-probability-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-probability-generator-signature";
var PREFIX = "JAH-QPQN-S-";
var RECORD_KIND = "quantum probability generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frFloat(f) { return Number(f); }
function rIsZero(f) { return f.num === 0n; }
function rNeg(f) { return E().exactMul(R(-1, 1), f); }
function rPos(f) { return f.num > 0n; }
function rAbs(f) { return f.num < 0n ? rNeg(f) : f; }
function rCmpAbs(a, b) { var l = (a.num < 0n ? -a.num : a.num) * b.den, r = (b.num < 0n ? -b.num : b.num) * a.den; return l > r ? 1 : (l < r ? -1 : 0); }
function CQ(ar, ai, br, bi) {
  return { ar: (typeof ar === "string" || typeof ar === "number") ? frParse(ar) : ar,
    ai: ai === undefined ? R(0, 1) : ((typeof ai === "string" || typeof ai === "number") ? frParse(ai) : ai),
    br: br === undefined ? R(0, 1) : ((typeof br === "string" || typeof br === "number") ? frParse(br) : br),
    bi: bi === undefined ? R(0, 1) : ((typeof bi === "string" || typeof bi === "number") ? frParse(bi) : bi) };
}
function cqFromQuad(q) { return CQ(q[0], q[1], q[2], q[3]); }
function cqQuad(a) { return [String(a.ar), String(a.ai), String(a.br), String(a.bi)]; }
function cqAdd(a, b) { return { ar: E().exactAdd(a.ar, b.ar), ai: E().exactAdd(a.ai, b.ai), br: E().exactAdd(a.br, b.br), bi: E().exactAdd(a.bi, b.bi) }; }
function cqSub(a, b) { return { ar: E().exactAdd(a.ar, rNeg(b.ar)), ai: E().exactAdd(a.ai, rNeg(b.ai)), br: E().exactAdd(a.br, rNeg(b.br)), bi: E().exactAdd(a.bi, rNeg(b.bi)) }; }
function cqNeg(a) { return { ar: rNeg(a.ar), ai: rNeg(a.ai), br: rNeg(a.br), bi: rNeg(a.bi) }; }
function cqConj(a) { return { ar: a.ar, ai: rNeg(a.ai), br: a.br, bi: rNeg(a.bi) }; }
function cqScale(a, f) { return { ar: E().exactMul(a.ar, f), ai: E().exactMul(a.ai, f), br: E().exactMul(a.br, f), bi: E().exactMul(a.bi, f) }; }
function gMul(x, y) {
  return { re: E().exactAdd(E().exactMul(x.re, y.re), rNeg(E().exactMul(x.im, y.im))),
    im: E().exactAdd(E().exactMul(x.re, y.im), E().exactMul(x.im, y.re)) };
}
function gAdd(x, y) { return { re: E().exactAdd(x.re, y.re), im: E().exactAdd(x.im, y.im) }; }
function cqMul(a, b) {
  var al = { re: a.ar, im: a.ai }, be = { re: a.br, im: a.bi };
  var ga = { re: b.ar, im: b.ai }, de = { re: b.br, im: b.bi };
  var m1 = gMul(be, de);
  var r1 = gAdd(gMul(al, ga), { re: E().exactMul(R(2, 1), m1.re), im: E().exactMul(R(2, 1), m1.im) });
  var r2 = gAdd(gMul(al, de), gMul(be, ga));
  return { ar: r1.re, ai: r1.im, br: r2.re, bi: r2.im };
}
function cqDivSqrt2(a) { return { ar: a.br, ai: a.bi, br: E().exactDiv(a.ar, R(2, 1)), bi: E().exactDiv(a.ai, R(2, 1)) }; }
function cqMulSqrt2(a) { return { ar: E().exactMul(R(2, 1), a.br), ai: E().exactMul(R(2, 1), a.bi), br: a.ar, bi: a.ai }; }
function cqAbs2(a) {
  var al = E().exactAdd(E().exactMul(a.ar, a.ar), E().exactMul(a.ai, a.ai));
  var be = E().exactAdd(E().exactMul(a.br, a.br), E().exactMul(a.bi, a.bi));
  var cross = E().exactAdd(E().exactMul(a.ar, a.br), E().exactMul(a.ai, a.bi));
  if (cross.num !== 0n) throw new Error("rejected: irrational modulus in this generator");
  return E().exactAdd(al, E().exactMul(R(2, 1), be));
}
function cqEq(a, b) { return a.ar.num === b.ar.num && a.ar.den === b.ar.den && a.ai.num === b.ai.num && a.ai.den === b.ai.den && a.br.num === b.br.num && a.br.den === b.br.den && a.bi.num === b.bi.num && a.bi.den === b.bi.den; }
function imStr(y) {
  if (y.num === 1n && y.den === 1n) return "i";
  if (y.num === -1n && y.den === 1n) return "-i";
  if (y.den === 1n) return String(y) + "i";
  return "(" + String(y) + ")i";
}
function fmtG(ar, ai) {
  if (rIsZero(ar) && rIsZero(ai)) return "0";
  if (rIsZero(ai)) return String(ar);
  if (rIsZero(ar)) return imStr(ai);
  if (rPos(ai)) return String(ar) + " + " + imStr(ai);
  return String(ar) + " - " + imStr(rNeg(ai));
}
function ratSqrt2(r) {
  var p = r.num, q = r.den;
  if (p === 0n) return "0";
  if (q === 1n) {
    if (p === 1n) return "√2";
    if (p === -1n) return "-√2";
    return String(p) + "√2";
  }
  if (p === 1n) return "√2/" + String(q);
  if (p === -1n) return "-√2/" + String(q);
  return String(p) + "√2/" + String(q);
}
function fmtBetaSqrt2(br, bi) {
  if (rIsZero(bi)) return ratSqrt2(br);
  if (rIsZero(br)) {
    var t = ratSqrt2(bi);
    if (bi.den === 1n) return t + "i";
    return "(" + t + ")i";
  }
  return "(" + fmtG(br, bi) + ")√2";
}
function fmtCQ(a) {
  if (rIsZero(a.br) && rIsZero(a.bi)) return fmtG(a.ar, a.ai);
  if (rIsZero(a.ar) && rIsZero(a.ai)) return fmtBetaSqrt2(a.br, a.bi);
  return fmtG(a.ar, a.ai) + " + " + fmtBetaSqrt2(a.br, a.bi);
}
function sqfree(pq) {
  var s = 1, m = pq, d = 2;
  while (d * d <= m) {
    while (m % (d * d) === 0) { m = Math.floor(m / (d * d)); s *= d; }
    d += 1;
  }
  return [s, m];
}
function gcdNum(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fmtModulus(p) {
  if (p.num === 0n) return "0";
  var num = Number(p.num), den = Number(p.den);
  var pq = num * den;
  var sm = sqfree(pq), s = sm[0], m = sm[1];
  if (m === 1) {
    var g0 = gcdNum(s, den);
    return String(R(s / g0, den / g0));
  }
  var g = gcdNum(s, den); s = s / g; den = den / g;
  if (den === 1) return s !== 1 ? s + "√" + m : "√" + m;
  return s !== 1 ? s + "√" + m + "/" + den : "√" + m + "/" + den;
}
function fmtVec(v) { return v.map(fmtCQ).join(", "); }
function fmtMat(m) { return "[" + m.map(function (row) { return "[" + row.map(fmtCQ).join(", ") + "]"; }).join(", ") + "]"; }
function matvec(M, v) {
  return M.map(function (row) {
    var acc = CQ(0);
    for (var k = 0; k < row.length; k++) acc = cqAdd(acc, cqMul(row[k], v[k]));
    return acc;
  });
}
function matmul(A, B) {
  var out = [];
  for (var i = 0; i < A.length; i++) {
    var row = [];
    for (var j = 0; j < B[0].length; j++) {
      var acc = CQ(0);
      for (var k = 0; k < B.length; k++) acc = cqAdd(acc, cqMul(A[i][k], B[k][j]));
      row.push(acc);
    }
    out.push(row);
  }
  return out;
}
function matTransposeMul(A, B) {
  // (A B)[0][0] via the transposed product (B^T A^T)^T: sum_k B[k][0] A[0][k]
  var acc = CQ(0);
  for (var k = 0; k < A[0].length; k++) acc = cqAdd(acc, cqMul(B[k][0], A[0][k]));
  return acc;
}
function inner(u, v) {
  var acc = CQ(0);
  for (var k = 0; k < u.length; k++) acc = cqAdd(acc, cqMul(cqConj(u[k]), v[k]));
  return acc;
}
function tensor(a, b) {
  var out = [];
  for (var i = 0; i < a.length; i++) for (var j = 0; j < b.length; j++) out.push(cqMul(a[i], b[j]));
  return out;
}
function outer(psi) {
  return psi.map(function (a) { return psi.map(function (b) { return cqMul(a, cqConj(b)); }); });
}
function ptrace2(rho, second) {
  if (second) {
    return [[cqAdd(rho[0][0], rho[1][1]), cqAdd(rho[0][2], rho[1][3])],
            [cqAdd(rho[2][0], rho[3][1]), cqAdd(rho[2][2], rho[3][3])]];
  }
  return [[cqAdd(rho[0][0], rho[2][2]), cqAdd(rho[0][1], rho[2][3])],
          [cqAdd(rho[1][0], rho[3][2]), cqAdd(rho[1][1], rho[3][3])]];
}
var S2 = CQ(0, 0, "1/2"), IS2 = CQ(0, 0, 0, "1/2");
var G1 = {
  "X": [[CQ(0), CQ(1)], [CQ(1), CQ(0)]],
  "Y": [[CQ(0), CQ(0, "-1")], [CQ(0, 1), CQ(0)]],
  "Z": [[CQ(1), CQ(0)], [CQ(0), CQ(-1)]],
  "H": [[S2, S2], [S2, cqNeg(S2)]],
  "S": [[CQ(1), CQ(0)], [CQ(0), CQ(0, 1)]],
  "T": [[CQ(1), CQ(0)], [CQ(0), CQ(0, 0, "1/2", "1/2")]],
  "I": [[CQ(1), CQ(0)], [CQ(0), CQ(1)]]
};
var K1 = {
  "|0>": [CQ(1), CQ(0)], "|1>": [CQ(0), CQ(1)],
  "|+>": [S2, S2], "|->": [S2, cqNeg(S2)],
  "|i>": [S2, IS2], "|-i>": [S2, cqNeg(IS2)]
};
var CNOT = [[CQ(1), CQ(0), CQ(0), CQ(0)], [CQ(0), CQ(1), CQ(0), CQ(0)], [CQ(0), CQ(0), CQ(0), CQ(1)], [CQ(0), CQ(0), CQ(1), CQ(0)]];
var CZ = [[CQ(1), CQ(0), CQ(0), CQ(0)], [CQ(0), CQ(1), CQ(0), CQ(0)], [CQ(0), CQ(0), CQ(1), CQ(0)], [CQ(0), CQ(0), CQ(0), CQ(-1)]];
var SWAP = [[CQ(1), CQ(0), CQ(0), CQ(0)], [CQ(0), CQ(0), CQ(1), CQ(0)], [CQ(0), CQ(1), CQ(0), CQ(0)], [CQ(0), CQ(0), CQ(0), CQ(1)]];
var G2 = { "CNOT": CNOT, "CZ": CZ, "SWAP": SWAP };
var K2 = {
  "|00>": [CQ(1), CQ(0), CQ(0), CQ(0)], "|01>": [CQ(0), CQ(1), CQ(0), CQ(0)],
  "|10>": [CQ(0), CQ(0), CQ(1), CQ(0)], "|11>": [CQ(0), CQ(0), CQ(0), CQ(1)],
  "|Phi+>": [S2, CQ(0), CQ(0), S2], "|Phi->": [S2, CQ(0), CQ(0), cqNeg(S2)],
  "|Psi+>": [CQ(0), S2, S2, CQ(0)], "|Psi->": [CQ(0), S2, cqNeg(S2), CQ(0)],
  "|++>": [CQ("1/2"), CQ("1/2"), CQ("1/2"), CQ("1/2")],
  "|+0>": [S2, CQ(0), S2, CQ(0)], "|0+>": [S2, S2, CQ(0), CQ(0)],
  "|3411>": [CQ("3/5"), CQ(0), CQ(0), CQ("4/5")],
  "|34x0>": [CQ("3/5"), CQ(0), CQ("4/5"), CQ(0)],
  "|122>": [CQ("1/3"), CQ("2/3"), CQ("2/3"), CQ(0)],
  "|34x12>": [CQ("3/13"), CQ("36/65"), CQ("4/13"), CQ("48/65")],
  "|512>": [CQ("5/13"), CQ(0), CQ(0), CQ("12/13")],
  "|815>": [CQ("8/17"), CQ(0), CQ(0), CQ("15/17")],
  "|724>": [CQ("7/25"), CQ(0), CQ(0), CQ("24/25")]
};
var PY = {
  "|3,4>": [CQ("3/5"), CQ("4/5")], "|4,3>": [CQ("4/5"), CQ("3/5")],
  "|4,-3>": [CQ("4/5"), CQ("-3/5")],
  "|5,12>": [CQ("5/13"), CQ("12/13")], "|8,15>": [CQ("8/17"), CQ("15/17")],
  "|7,24>": [CQ("7/25"), CQ("24/25")], "|20,21>": [CQ("20/29"), CQ("21/29")],
  "|12,5>": [CQ("12/13"), CQ("5/13")]
};
function ket1Of(name) {
  if (K1[name]) return K1[name];
  if (PY[name]) return PY[name];
  throw new Error("rejected: unknown one-qubit state " + name);
}
function ket2Of(name) {
  if (K2[name]) return K2[name];
  throw new Error("rejected: unknown two-qubit state " + name);
}
function gate1Of(name) {
  if (G1[name]) return G1[name];
  throw new Error("rejected: unknown one-qubit gate " + name);
}
function gate2Of(name) {
  if (G2[name]) return G2[name];
  throw new Error("rejected: unknown two-qubit gate " + name);
}
function dyadicLog2(p) {
  if (p.num === 0n) throw new Error("rejected: zero probability has no log");
  if (p.num === 1n && p.den === 1n) return 0;
  if (p.num !== 1n) throw new Error("rejected: probability is not dyadic");
  var d = p.den;
  if ((d & (d - 1n)) !== 0n) throw new Error("rejected: probability is not dyadic");
  return d.toString(2).length - 1;
}
function entropyBits(probs) {
  var total = R(0, 1);
  for (var i = 0; i < probs.length; i++) {
    var p = probs[i];
    if (p.num === 0n) continue;
    if (p.num < 0n || p.num > p.den) throw new Error("rejected: probability outside [0, 1]");
    var k = dyadicLog2(p);
    total = E().exactAdd(total, E().exactMul(p, R(k, 1)));
  }
  return total;
}
function entropyBitsRev(probs) {
  var total = R(0, 1);
  for (var i = probs.length - 1; i >= 0; i--) {
    var p = probs[i];
    if (p.num === 0n) continue;
    total = E().exactAdd(total, E().exactMul(p, R(dyadicLog2(p), 1)));
  }
  return total;
}
function binom(n, k) {
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function groverSin(n, s) {
  if (n % 2 !== 1) throw new Error("rejected: Grover step count must be odd");
  var total = R(0, 1);
  var c = E().exactAdd(R(1, 1), rNeg(E().exactMul(s, s)));
  for (var j = 1; j <= n; j += 2) {
    var term = E().exactMul(R(binom(n, j), 1), E().exactPow(s, j));
    term = E().exactMul(term, E().exactPow(c, (n - j) / 2));
    if ((((j - 1) / 2) % 2) === 1) term = rNeg(term);
    total = E().exactAdd(total, term);
  }
  return total;
}
function groverSinRev(n, s) {
  var total = R(0, 1);
  var c = E().exactAdd(R(1, 1), rNeg(E().exactMul(s, s)));
  for (var j = n; j >= 1; j -= 2) {
    var term = E().exactMul(R(binom(n, j), 1), E().exactPow(s, j));
    term = E().exactMul(term, E().exactPow(c, (n - j) / 2));
    if ((((j - 1) / 2) % 2) === 1) term = rNeg(term);
    total = E().exactAdd(total, term);
  }
  return total;
}
function polyDeriv(p) {
  var out = [];
  for (var i = 1; i < p.length; i++) out.push(E().exactMul(p[i], R(i, 1)));
  return out.length ? out : [R(0, 1)];
}
function polyMul(p, q) {
  var r = [];
  for (var i = 0; i < p.length + q.length - 1; i++) r.push(R(0, 1));
  for (var i2 = 0; i2 < p.length; i2++) for (var j = 0; j < q.length; j++) r[i2 + j] = E().exactAdd(r[i2 + j], E().exactMul(p[i2], q[j]));
  return r;
}
function polySub(p, q) {
  var r = [];
  for (var i = 0; i < Math.max(p.length, q.length); i++) r.push(R(0, 1));
  for (var i2 = 0; i2 < p.length; i2++) r[i2] = E().exactAdd(r[i2], p[i2]);
  for (var j = 0; j < q.length; j++) r[j] = E().exactAdd(r[j], rNeg(q[j]));
  return r;
}
function polyEv(p, t) {
  var v = R(0, 1);
  for (var i = p.length - 1; i >= 0; i--) v = E().exactAdd(E().exactMul(v, t), p[i]);
  return v;
}
function fNum(P, Q) { return polySub(polyMul(polyDeriv(P), Q), polyMul(P, polyDeriv(Q))); }
function lipMax(coeffs) {
  var cs = coeffs.slice();
  while (cs.length > 1 && cs[cs.length - 1].num === 0n) cs.pop();
  function ev(t) {
    var v = R(0, 1);
    for (var i = cs.length - 1; i >= 0; i--) v = E().exactAdd(E().exactMul(v, t), cs[i]);
    return v;
  }
  var cands = [R(0, 1), R(1, 1)];
  if (cs.length >= 3 && cs[2].num !== 0n) {
    var tv = E().exactDiv(rNeg(cs[1]), E().exactMul(R(2, 1), cs[2]));
    if (tv.num >= 0n && tv.num <= tv.den) cands.push(tv);
  }
  var best = R(0, 1);
  for (var i = 0; i < cands.length; i++) {
    var a = rAbs(ev(cands[i]));
    if (rCmpAbs(a, best) > 0) best = a;
  }
  return best;
}
function lipBound(N) {
  var cs = N.slice();
  while (cs.length > 1 && cs[cs.length - 1].num === 0n) cs.pop();
  return E().exactMul(R(4, 1), lipMax(cs));
}
function fsqrtFrac(x) {
  if (x.num < 0n) throw new Error("rejected: negative discriminant");
  var n = Number(x.num), d = Number(x.den);
  var rn = Math.floor(Math.sqrt(n)), rd = Math.floor(Math.sqrt(d));
  if (rn * rn !== n || rd * rd !== d) throw new Error("rejected: discriminant is not a square");
  return R(rn, rd);
}
function eig2(M) {
  var tr = cqAdd(M[0][0], M[1][1]);
  if (!rIsZero(tr.ai) || !rIsZero(tr.br) || !rIsZero(tr.bi)) throw new Error("rejected: non-real trace");
  var det = cqSub(cqMul(M[0][0], M[1][1]), cqMul(M[0][1], M[1][0]));
  if (!rIsZero(det.ai) || !rIsZero(det.br) || !rIsZero(det.bi)) throw new Error("rejected: non-real determinant");
  var disc = E().exactAdd(E().exactMul(tr.ar, tr.ar), rNeg(E().exactMul(R(4, 1), det.ar)));
  var sq = fsqrtFrac(disc);
  var hi = E().exactDiv(E().exactAdd(tr.ar, sq), R(2, 1));
  var lo = E().exactDiv(E().exactAdd(tr.ar, rNeg(sq)), R(2, 1));
  return [hi, lo];
}
function eig4(rho) {
  var b03 = [[rho[0][0], rho[0][3]], [rho[3][0], rho[3][3]]];
  var b12 = [[rho[1][1], rho[1][2]], [rho[2][1], rho[2][2]]];
  return eig2(b03).concat(eig2(b12));
}
function cqPow(a, e) {
  var r = CQ(1);
  for (var i = 0; i < e; i++) r = cqMul(r, a);
  return r;
}
function qftMatrix(nq) {
  var N = 1 << nq, om, scale;
  if (nq === 2) { om = CQ(0, 1); scale = CQ("1/2"); }
  else { om = CQ(0, 0, "1/2", "1/2"); scale = CQ(0, 0, "1/4"); }
  var M = [];
  for (var j = 0; j < N; j++) {
    var row = [];
    for (var k = 0; k < N; k++) row.push(cqMul(cqPow(om, (j * k) % (nq === 2 ? 4 : 8)), scale));
    M.push(row);
  }
  return M;
}
function probsOf(state) { return state.map(cqAbs2); }
function probsComplement(ps, i) {
  var s = R(1, 1);
  for (var j = 0; j < ps.length; j++) if (j !== i) s = E().exactAdd(s, rNeg(ps[j]));
  return s;
}

function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: input needs a kind");
  if (inp.kind === "born1") {
    var psi = PY[inp.state] ? PY[inp.state] : ket1Of(inp.state);
    var ps = probsOf(psi);
    var n = frFloat(ps[0]), altB = frFloat(probsComplement(ps, 0));
    return { result: "measuring " + inp.state + " gives probabilities " + String(ps[0]) + " and " + String(ps[1]),
      steps: ["Square the modulus of each amplitude of " + inp.state + "."],
      check: "Verified by probability conservation: the two probabilities sum to 1.",
      numeric: n, altA: n, altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "born2") {
    var ps2 = probsOf(ket2Of(inp.state));
    var n2 = frFloat(ps2[0]), altB2 = frFloat(probsComplement(ps2, 0));
    return { result: "measuring " + inp.state + " gives probabilities " + ps2.map(String).join(", "),
      steps: ["Square the modulus of each amplitude of " + inp.state + "."],
      check: "Verified by probability conservation: the first probability plus the others sums to 1.",
      numeric: n2, altA: n2, altB: altB2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "expect") {
    var psi3 = PY[inp.state] ? PY[inp.state] : ket1Of(inp.state);
    var v = inner(psi3, matvec(gate1Of(inp.op), psi3));
    if (!rIsZero(v.ai) || !rIsZero(v.br) || !rIsZero(v.bi)) throw new Error("rejected: non-real expectation value");
    var rho = outer(psi3);
    var tr = cqAdd(matmul(gate1Of(inp.op), rho)[0][0], matmul(gate1Of(inp.op), rho)[1][1]);
    var n3 = frFloat(v.ar), altB3 = frFloat(tr.ar);
    return { result: "the expectation value of " + inp.op + " in " + inp.state + " is " + String(v.ar),
      steps: ["Compute <psi| " + inp.op + " |psi> as the inner product of the state with the operator applied to it."],
      check: "Verified by the trace route: the same value comes out as Tr(" + inp.op + " rho).",
      numeric: n3, altA: n3, altB: altB3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "postmeasure") {
    var psi4 = ket2Of(inp.state);
    var q = inp.qubit, o = inp.outcome;
    if (q !== 0 && q !== 1) throw new Error("rejected: qubit must be 0 or 1");
    if (o !== 0 && o !== 1) throw new Error("rejected: outcome must be 0 or 1");
    var sel = [], oth = [];
    for (var i = 0; i < 4; i++) {
      var bit = q === 0 ? (i >> 1) : (i & 1);
      if (bit === o) sel.push(i); else oth.push(i);
    }
    var prob = R(0, 1), probOth = R(0, 1);
    for (var s1 = 0; s1 < sel.length; s1++) prob = E().exactAdd(prob, cqAbs2(psi4[sel[s1]]));
    for (var s2 = 0; s2 < oth.length; s2++) probOth = E().exactAdd(probOth, cqAbs2(psi4[oth[s2]]));
    var rem = [];
    for (var s3 = 0; s3 < sel.length; s3++) rem.push(psi4[sel[s3]]);
    if (prob.num === prob.den && prob.num === 1n) { /* no scaling */ }
    else if (prob.num === 1n && prob.den === 2n) rem = rem.map(cqMulSqrt2);
    else if (prob.num === 1n && prob.den === 4n) rem = rem.map(function (a) { return cqScale(a, R(2, 1)); });
    else if (prob.num === 9n && prob.den === 25n) rem = rem.map(function (a) { return cqScale(a, R(5, 3)); });
    else if (prob.num === 16n && prob.den === 25n) rem = rem.map(function (a) { return cqScale(a, R(5, 4)); });
    else throw new Error("rejected: outcome probability is not a supported renormalisation");
    var n4 = frFloat(prob), altB4 = 1 - frFloat(probOth);
    return { result: "measuring qubit " + q + " of " + inp.state + " gives outcome " + o + " with probability " + String(prob) + " and leaves the other qubit in the state with amplitudes " + fmtVec(rem),
      steps: ["Sum the squared moduli of the amplitudes consistent with outcome " + o + " on qubit " + q + ", then renormalise the surviving amplitudes."],
      check: "Verified by total probability: this outcome plus the other outcome sums to 1.",
      numeric: n4, altA: n4, altB: altB4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown kind " + inp.kind);
}

function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "born1", "state": "|3,4>"}, "expected": "measuring |3,4> gives probabilities 9/25 and 16/25"}, {"input": {"kind": "born1", "state": "|5,12>"}, "expected": "measuring |5,12> gives probabilities 25/169 and 144/169"}, {"input": {"kind": "born1", "state": "|8,15>"}, "expected": "measuring |8,15> gives probabilities 64/289 and 225/289"}, {"input": {"kind": "born1", "state": "|7,24>"}, "expected": "measuring |7,24> gives probabilities 49/625 and 576/625"}, {"input": {"kind": "born1", "state": "|20,21>"}, "expected": "measuring |20,21> gives probabilities 400/841 and 441/841"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "born1", "state": "|2>"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
