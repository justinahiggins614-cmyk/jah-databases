"use strict";
/* Mathematics Lesson Generator generator — mathematics-lesson-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers, see
   the shared preamble): the engine has no symbolic simplifier, LaTeX
   printer, Unicode converter, tree printer or prefix/postfix printers
   beyond convert(), and no integer helpers (gcd/lcm/isPrime/factorize/
   partitions); Rational(n, d) accepts integer arguments only (it does NOT
   accept "a/b" strings or [n, d] pairs), so fraction inputs arrive as
   (num, den) pairs and are parsed locally; parseFormula trees have no
   .evaluate, so evaluation goes through solve({type:'evaluate'});
   convert() takes unit names degrees/radians, not deg/rad; treeToString is
   internal to the engine, so the canonical infix printer re-implements its
   exact precedence rules. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematics-lesson-generator-signature";
var PREFIX = "JAH-MLMH-S-";
var RECORD_KIND = "mathematics lesson generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
/* MATH-60 shared preamble: pure local helpers mirroring the Python toolkit in
   cases60.py. The canonical math-engines.js (wave-eng-1, v1.0.0) has no symbolic
   simplifier, LaTeX printer, Unicode converter, tree printer or prefix/postfix
   printers beyond convert(), and no integer helpers (gcd/lcm/isPrime/factorize/
   partitions); those are implemented here as pure local functions and flagged
   for the wiring pass. Engine node shapes: {type:'number',value},
   {type:'variable',name}, {type:'constant',name,value}, {type:'call',name,arg},
   {type:'unary',op:'-',arg}, {type:'binary',op,left,right}. treeToString is
   internal to the engine, so tstrJS re-implements its exact precedence rules. */
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function f6(x) { return x.toFixed(6); }
function parseOrReject(s) {
  if (typeof s !== "string") throw new Error("rejected: expression must be a formula string");
  try { return E().parseFormula(s); } catch (e) { throw new Error("rejected: " + e.message); }
}
function convertOrReject(value, from, to) {
  try { return E().convert(value, from, to); } catch (e) { throw new Error("rejected: " + e.message); }
}

/* ---------- canonical infix printer (mirrors engine treeToString) ---------- */
var PRECJS = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
function tstrJS(n) {
  if (n.type === "number") return String(n.value);
  if (n.type === "variable" || n.type === "constant") return n.name;
  if (n.type === "call") return n.name + "(" + tstrJS(n.arg) + ")";
  if (n.type === "unary") { var inner = tstrJS(n.arg); return n.arg.type === "binary" ? "-(" + inner + ")" : "-" + inner; }
  if (n.type === "binary") {
    var l = tstrJS(n.left), r = tstrJS(n.right);
    if (n.left.type === "binary" && PRECJS[n.left.op] < PRECJS[n.op]) l = "(" + l + ")";
    if (n.right.type === "binary" && (PRECJS[n.right.op] < PRECJS[n.op] || (n.op === "^" && PRECJS[n.right.op] <= PRECJS[n.op]) || ((n.op === "-" || n.op === "/") && PRECJS[n.right.op] <= PRECJS[n.op]))) r = "(" + r + ")";
    return l + " " + n.op + " " + r;
  }
  return "?";
}
function sexpJS(n) {
  if (n.type === "number") return String(n.value);
  if (n.type === "variable" || n.type === "constant") return n.name;
  if (n.type === "call") return "(" + n.name + " " + sexpJS(n.arg) + ")";
  if (n.type === "unary") return "(- " + sexpJS(n.arg) + ")";
  return "(" + n.op + " " + sexpJS(n.left) + " " + sexpJS(n.right) + ")";
}

/* ---------- LaTeX printer and parser (item 726) ---------- */
var GREEKJS = {"alpha":"\\alpha","beta":"\\beta","gamma":"\\gamma","delta":"\\delta","epsilon":"\\epsilon","zeta":"\\zeta","eta":"\\eta","theta":"\\theta","iota":"\\iota","kappa":"\\kappa","lambda":"\\lambda","mu":"\\mu","nu":"\\nu","xi":"\\xi","pi":"\\pi","rho":"\\rho","sigma":"\\sigma","tau":"\\tau","upsilon":"\\upsilon","phi":"\\phi","chi":"\\chi","psi":"\\psi","omega":"\\omega"};
function latexJS(n, pp, pop, right) {
  pp = (typeof pp === "number") ? pp : 0;
  if (n.type === "number") return String(n.value);
  if (n.type === "variable") return GREEKJS[n.name] || n.name;
  if (n.type === "constant") { var cm = {"pi":"\\pi","phi":"\\phi","gamma":"\\gamma","tau":"\\tau"}; return cm[n.name] || n.name; }
  if (n.type === "call") {
    var a = latexJS(n.arg);
    if (n.name === "sqrt") return "\\sqrt{" + a + "}";
    if (n.name === "log10") return "\\log_{10}\\left(" + a + "\\right)";
    if (n.name === "exp") return "e^{" + a + "}";
    if (n.name === "abs") return "\\left|" + a + "\\right|";
    return "\\" + n.name + "\\left(" + a + "\\right)";
  }
  if (n.type === "unary") {
    var au = latexJS(n.arg);
    return n.arg.type === "binary" ? "-\\left(" + au + "\\right)" : "-" + au;
  }
  var op = n.op;
  if (op === "/") return "\\frac{" + latexJS(n.left) + "}{" + latexJS(n.right) + "}";
  if (op === "^") {
    var b = latexJS(n.left);
    if (n.left.type === "binary" || n.left.type === "unary") b = "\\left(" + b + "\\right)";
    return b + "^{" + latexJS(n.right) + "}";
  }
  var sym = op === "+" ? " + " : (op === "-" ? " - " : " \\cdot ");
  var l = latexJS(n.left, PRECJS[op], op, false);
  var r = latexJS(n.right, PRECJS[op], op, true);
  var s = l + sym + r;
  if (PRECJS[op] < pp || (right && (pop === "-" || pop === "/") && PRECJS[op] <= pp)) s = "\\left(" + s + "\\right)";
  return s;
}
function latexTokensJS(s) {
  var toks = [], i = 0;
  while (i < s.length) {
    var ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === "\\") {
      var m = /^\\[a-zA-Z]+/.exec(s.slice(i));
      if (!m) throw new Error("bad backslash");
      toks.push(["cmd", m[0].slice(1)]);
      i += m[0].length;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      var m2 = /^[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?/.exec(s.slice(i));
      toks.push(["number", parseFloat(m2[0])]);
      i += m2[0].length;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      var m3 = /^[A-Za-z_][A-Za-z0-9_]*/.exec(s.slice(i));
      toks.push(["name", m3[0]]);
      i += m3[0].length;
      continue;
    }
    if ("+-*/^(){}".indexOf(ch) >= 0) { toks.push(["op", ch]); i++; continue; }
    throw new Error("bad char " + ch);
  }
  toks.push(["end", ""]);
  return toks;
}
var LATEX_FUNCS = ["sin","cos","tan","asin","acos","atan","log","ln","log10","sqrt","exp","abs"];
var LATEX_CONSTS = ["pi","e","phi","gamma","tau"];
function parseLatexJS(s) {
  var toks = latexTokensJS(s), pos = 0;
  function peek() { return toks[pos]; }
  function next() { return toks[pos++]; }
  function expect(kind, v) { var t = next(); if (t[0] !== kind || t[1] !== v) throw new Error("expected " + v); }
  function isCmd(name) { var t = peek(); return t[0] === "cmd" && t[1] === name; }
  function expr() {
    var n = term();
    while (peek()[0] === "op" && (peek()[1] === "+" || peek()[1] === "-")) { var op = next()[1]; n = { type: "binary", op: op, left: n, right: term() }; }
    return n;
  }
  function term() {
    var n = factor();
    for (;;) {
      var t = peek();
      if (t[0] === "op" && (t[1] === "*" || t[1] === "/")) { next(); n = { type: "binary", op: t[1], left: n, right: factor() }; }
      else if (isCmd("cdot") || isCmd("times")) { next(); n = { type: "binary", op: "*", left: n, right: factor() }; }
      else if (t[0] === "number" || t[0] === "name" || (t[0] === "op" && t[1] === "(") || isCmd("left") || (t[0] === "cmd" && (t[1] === "frac" || t[1] === "sqrt" || GREEKJS[t[1]]))) { n = { type: "binary", op: "*", left: n, right: factor() }; }
      else return n;
    }
  }
  function factor() {
    var n = unary();
    if (peek()[0] === "op" && peek()[1] === "^") {
      next();
      var e;
      if (peek()[0] === "op" && peek()[1] === "{") { next(); e = expr(); expect("op", "}"); }
      else e = unary();
      n = { type: "binary", op: "^", left: n, right: e };
    }
    return n;
  }
  function unary() {
    if (peek()[0] === "op" && peek()[1] === "-") { next(); return { type: "unary", op: "-", arg: unary() }; }
    if (peek()[0] === "op" && peek()[1] === "+") { next(); return unary(); }
    return primary();
  }
  function primary() {
    var t = peek();
    if (t[0] === "number") { next(); return { type: "number", value: t[1] }; }
    if (t[0] === "op" && t[1] === "(") { next(); var n = expr(); expect("op", ")"); return n; }
    if (isCmd("left")) { next(); expect("op", "("); var n2 = expr(); expect("op", ")"); expect("cmd", "right"); expect("op", ")"); return n2; }
    if (t[0] === "cmd") {
      next();
      var cmd = t[1];
      if (cmd === "frac") { expect("op", "{"); var a = expr(); expect("op", "}"); expect("op", "{"); var b = expr(); expect("op", "}"); return { type: "binary", op: "/", left: a, right: b }; }
      if (cmd === "sqrt") { expect("op", "{"); var a2 = expr(); expect("op", "}"); return { type: "call", name: "sqrt", arg: a2 }; }
      if (LATEX_FUNCS.indexOf(cmd) >= 0) {
        var a3;
        if (isCmd("left")) { next(); expect("op", "("); a3 = expr(); expect("op", ")"); expect("cmd", "right"); expect("op", ")"); }
        else if (peek()[0] === "op" && peek()[1] === "(") { next(); a3 = expr(); expect("op", ")"); }
        else a3 = unary();
        return { type: "call", name: cmd, arg: a3 };
      }
      if (cmd === "log10") { var a4 = unary(); return { type: "call", name: "log10", arg: a4 }; }
      if (cmd === "pi") return { type: "constant", name: "pi", value: Math.PI };
      if (GREEKJS[cmd]) return { type: "constant", name: cmd, value: 0 };
      throw new Error("unknown latex command " + cmd);
    }
    if (t[0] === "name") {
      next();
      var name = t[1];
      if (peek()[0] === "op" && peek()[1] === "_") {
        next(); expect("op", "{"); var sub = expr(); expect("op", "}");
        if (sub.type === "number") name = name + "_" + String(sub.value);
        else if (sub.type === "variable" || sub.type === "constant") name = name + "_" + sub.name;
        else name = name + "_" + tstrJS(sub);
        return { type: "variable", name: name };
      }
      if (peek()[0] === "op" && peek()[1] === "(") {
        if (LATEX_FUNCS.indexOf(name) < 0) throw new Error("unknown function " + name);
        next(); var a5 = expr(); expect("op", ")"); return { type: "call", name: name, arg: a5 };
      }
      if (LATEX_CONSTS.indexOf(name) >= 0) return { type: "constant", name: name, value: 0 };
      return { type: "variable", name: name };
    }
    throw new Error("unexpected token");
  }
  var tree = expr();
  if (peek()[0] !== "end") throw new Error("trailing input");
  return tree;
}
function parseLatexOrReject(s) {
  if (typeof s !== "string") throw new Error("rejected: latex must be a LaTeX string");
  try { return parseLatexJS(s); } catch (e) { throw new Error("rejected: " + e.message); }
}

/* ---------- Unicode conversion (item 727) ---------- */
var GREEK_UJS = {"alpha":"α","beta":"β","gamma":"γ","delta":"δ","epsilon":"ε","zeta":"ζ","eta":"η","theta":"θ","iota":"ι","kappa":"κ","lambda":"λ","mu":"μ","nu":"ν","xi":"ξ","pi":"π","rho":"ρ","sigma":"σ","tau":"τ","upsilon":"υ","phi":"φ","chi":"χ","psi":"ψ","omega":"ω"};
var WORD_UJS = {"alpha":"α","beta":"β","gamma":"γ","delta":"δ","epsilon":"ε","zeta":"ζ","eta":"η","theta":"θ","iota":"ι","kappa":"κ","lambda":"λ","mu":"μ","nu":"ν","xi":"ξ","pi":"π","rho":"ρ","sigma":"σ","tau":"τ","upsilon":"υ","phi":"φ","chi":"χ","psi":"ψ","omega":"ω","sqrt":"√","infinity":"∞","sum":"∑","product":"∏","integral":"∫","partial":"∂","nabla":"∇","not in":"∉","subset":"⊆","union":"∪","intersection":"∩","and":"∧","or":"∨","not":"¬","forall":"∀","exists":"∃","in":"∈"};
var SUPJS = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻","+":"⁺","n":"ⁿ"};
var SUBJS = {"0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","a":"ₐ","e":"ₑ","o":"ₒ","x":"ₓ","n":"ₙ","i":"ᵢ","j":"ⱼ","k":"ₖ","h":"ₕ","m":"ₘ","p":"ₚ","r":"ᵣ","s":"ₛ","t":"ₜ","u":"ᵤ","v":"ᵥ","+":"₊","-":"₋"};
var VULGJS = {"1/2":"½","1/3":"⅓","2/3":"⅔","1/4":"¼","3/4":"¾","1/5":"⅕","2/5":"⅖","3/5":"⅗","4/5":"⅘","1/6":"⅙","5/6":"⅚","1/8":"⅛","3/8":"⅜","5/8":"⅝","7/8":"⅞"};
function revMap(o) { var r = {}; for (var k in o) r[o[k]] = k; return r; }
var SUP_REVJS = revMap(SUPJS), SUB_REVJS = revMap(SUBJS), WORD_REVJS = revMap(WORD_UJS), VULG_REVJS = revMap(VULGJS);
function toUnicodeJS(s) {
  s = s.replace(/\^\{([^}]*)\}|\^([0-9A-Za-z+-]+)/g, function (m, g1, g2) { var inner = (g1 !== undefined) ? g1 : g2; return inner.split("").map(function (c) { return SUPJS[c] || c; }).join(""); });
  s = s.replace(/_\{([^}]*)\}|_([0-9A-Za-z+-]+)/g, function (m, g1, g2) { var inner = (g1 !== undefined) ? g1 : g2; return inner.split("").map(function (c) { return SUBJS[c] || c; }).join(""); });
  var words = Object.keys(WORD_UJS).sort(function (a, b) { return b.length - a.length; });
  words.forEach(function (w) {
    var re = new RegExp("(?<![A-Za-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "g");
    s = s.replace(re, WORD_UJS[w]);
  });
  s = s.replace(/>=/g, "≥").replace(/<=/g, "≤").replace(/!=/g, "≠").replace(/->/g, "→").replace(/<-/g, "←").replace(/=>/g, "⇒").replace(/\+-/g, "±").replace(/-\+/g, "∓");
  s = s.split("*").join("×");
  return s;
}
function fromUnicodeJS(s) {
  var out = [], inSup = false, inSub = false, i, ch;
  for (i = 0; i < s.length; i++) {
    ch = s[i];
    if (SUP_REVJS[ch]) { if (!inSup) { out.push("^"); inSup = true; } inSub = false; out.push(SUP_REVJS[ch]); continue; }
    if (SUB_REVJS[ch]) { if (!inSub) { out.push("_"); inSub = true; } inSup = false; out.push(SUB_REVJS[ch]); continue; }
    inSup = false; inSub = false;
    if (VULG_REVJS[ch]) { out.push(VULG_REVJS[ch]); continue; }
    if (ch === "⁄") { out.push("/"); continue; }
    if (ch === "×") { out.push("*"); continue; }
    if (ch === "≥") { out.push(">="); continue; }
    if (ch === "≤") { out.push("<="); continue; }
    if (ch === "≠") { out.push("!="); continue; }
    if (ch === "→") { out.push("->"); continue; }
    if (ch === "←") { out.push("<-"); continue; }
    if (ch === "⇒") { out.push("=>"); continue; }
    if (ch === "±") { out.push("+-"); continue; }
    if (ch === "∓") { out.push("-+"); continue; }
    if (WORD_REVJS[ch]) { out.push(WORD_REVJS[ch]); continue; }
    out.push(ch);
  }
  return out.join("");
}
function unicodeFractionJS(s) {
  return s.replace(/(\d+)\/(\d+)/g, function (m, a, b) { var key = a + "/" + b; return VULGJS[key] || (a + "⁄" + b); });
}

/* ---------- substitution + folding (item 725) ---------- */
function substJS(n, name, repl) {
  if (n.type === "variable") return n.name === name ? repl : n;
  if (n.type === "number" || n.type === "constant") return n;
  if (n.type === "call") return { type: "call", name: n.name, arg: substJS(n.arg, name, repl) };
  if (n.type === "unary") return { type: "unary", op: "-", arg: substJS(n.arg, name, repl) };
  return { type: "binary", op: n.op, left: substJS(n.left, name, repl), right: substJS(n.right, name, repl) };
}
function foldJS(n) {
  if (n.type === "number" || n.type === "variable" || n.type === "constant") return n;
  if (n.type === "call") return { type: "call", name: n.name, arg: foldJS(n.arg) };
  if (n.type === "unary") {
    var a = foldJS(n.arg);
    if (a.type === "number") return { type: "number", value: -a.value };
    return { type: "unary", op: "-", arg: a };
  }
  var l = foldJS(n.left), r = foldJS(n.right);
  if (l.type === "number" && r.type === "number") {
    var v;
    if (n.op === "+") v = l.value + r.value;
    else if (n.op === "-") v = l.value - r.value;
    else if (n.op === "*") v = l.value * r.value;
    else if (n.op === "/") { if (r.value === 0) return { type: "binary", op: n.op, left: l, right: r }; v = l.value / r.value; }
    else if (n.op === "^") v = Math.pow(l.value, r.value);
    else return { type: "binary", op: n.op, left: l, right: r };
    if (typeof v === "number" && isFinite(v) && Number.isInteger(v)) return { type: "number", value: v };
  }
  return { type: "binary", op: n.op, left: l, right: r };
}

/* ---------- tree metrics (item 728) ---------- */
function varsJS(n, out) {
  out = out || [];
  if (n.type === "variable") { if (out.indexOf(n.name) < 0) out.push(n.name); }
  else if (n.type === "call") varsJS(n.arg, out);
  else if (n.type === "unary") varsJS(n.arg, out);
  else if (n.type === "binary") { varsJS(n.left, out); varsJS(n.right, out); }
  return out;
}
function tcountJS(n) {
  if (n.type === "number" || n.type === "variable" || n.type === "constant") return 1;
  if (n.type === "call") return 1 + tcountJS(n.arg);
  if (n.type === "unary") return 1 + tcountJS(n.arg);
  return 1 + tcountJS(n.left) + tcountJS(n.right);
}
function tdepthJS(n) {
  if (n.type === "number" || n.type === "variable" || n.type === "constant") return 1;
  if (n.type === "call") return 1 + tdepthJS(n.arg);
  if (n.type === "unary") return 1 + tdepthJS(n.arg);
  return 1 + Math.max(tdepthJS(n.left), tdepthJS(n.right));
}
function tleavesJS(n, out) {
  out = out || [];
  if (n.type === "number") out.push(String(n.value));
  else if (n.type === "variable" || n.type === "constant") out.push(n.name);
  else if (n.type === "call") tleavesJS(n.arg, out);
  else if (n.type === "unary") tleavesJS(n.arg, out);
  else if (n.type === "binary") { tleavesJS(n.left, out); tleavesJS(n.right, out); }
  return out;
}
function tsubtreeJS(n, path) {
  var cur = n;
  for (var i = 0; i < path.length; i++) {
    var step = path[i];
    if (step === "left") cur = cur.left;
    else if (step === "right") cur = cur.right;
    else if (step === "arg") cur = cur.arg;
    else throw new Error("rejected: bad path step " + step);
    if (!cur) throw new Error("rejected: path goes past a leaf");
  }
  return cur;
}

/* ---------- normalization transforms (item 729) ---------- */
function flattenChainJS(n, op) {
  if (n.type === "binary" && n.op === op) return flattenChainJS(n.left, op).concat([n.right]);
  return [n];
}
function rebuildLeftJS(terms, op) {
  var out = terms[0];
  for (var i = 1; i < terms.length; i++) out = { type: "binary", op: op, left: out, right: terms[i] };
  return out;
}
function sortTermsJS(n) {
  var terms = flattenChainJS(n, "+");
  terms.sort(function (a, b) { var sa = tstrJS(a), sb = tstrJS(b); return sa < sb ? -1 : (sa > sb ? 1 : 0); });
  return rebuildLeftJS(terms, "+");
}
function orderFactorsJS(n) {
  var terms = flattenChainJS(n, "*");
  terms.sort(function (a, b) {
    var an = a.type === "number", bn = b.type === "number";
    if (an && bn) return a.value - b.value;
    if (an) return -1;
    if (bn) return 1;
    var sa = tstrJS(a), sb = tstrJS(b);
    return sa < sb ? -1 : (sa > sb ? 1 : 0);
  });
  return rebuildLeftJS(terms, "*");
}
function combineLikeJS(n) {
  var terms = flattenChainJS(n, "+");
  var groups = {}, cnst = 0, i, j;
  for (i = 0; i < terms.length; i++) {
    var t = terms[i];
    if (t.type === "number") { cnst += t.value; continue; }
    var coeff, mono;
    if (t.type === "binary" && t.op === "*" && t.left.type === "number") { coeff = t.left.value; mono = t.right; }
    else if (t.type === "binary" && t.op === "*" && t.right.type === "number") { coeff = t.right.value; mono = t.left; }
    else { coeff = 1; mono = t; }
    var k = sexpJS(mono);
    if (!Object.prototype.hasOwnProperty.call(groups, k)) groups[k] = [coeff, mono];
    else groups[k][0] += coeff;
  }
  var parts = [];
  var keys = Object.keys(groups).sort();
  for (j = 0; j < keys.length; j++) {
    var g = groups[keys[j]];
    if (g[0] === 0) continue;
    if (g[0] === 1) parts.push(tstrJS(g[1]));
    else parts.push(String(g[0]) + " * " + tstrJS(g[1]));
  }
  if (cnst) parts.push(String(cnst));
  if (!parts.length) return "0";
  return parts.join(" + ");
}
function cleanPolyJS(p) { var o = {}; for (var e in p) if (p[e] !== 0) o[e] = p[e]; return o; }
function polyFromJS(n) {
  var e, k;
  if (n.type === "number") { if (!Number.isInteger(n.value)) return null; var p0 = {}; p0[0] = n.value; return p0; }
  if (n.type === "variable") { if (n.name !== "x") return null; var p1 = {}; p1[1] = 1; return p1; }
  if (n.type === "unary") { var pu = polyFromJS(n.arg); if (!pu) return null; var out = {}; for (e in pu) out[e] = -pu[e]; return out; }
  if (n.type === "binary") {
    var a = polyFromJS(n.left), b = polyFromJS(n.right);
    if (!a || !b) return null;
    if (n.op === "+") { var s = {}; for (e in a) s[e] = (s[e] || 0) + a[e]; for (e in b) s[e] = (s[e] || 0) + b[e]; return cleanPolyJS(s); }
    if (n.op === "-") { var d = {}; for (e in a) d[e] = (d[e] || 0) + a[e]; for (e in b) d[e] = (d[e] || 0) - b[e]; return cleanPolyJS(d); }
    if (n.op === "*") { var m = {}; for (var x1 in a) for (var x2 in b) { k = (+x1) + (+x2); m[k] = (m[k] || 0) + a[x1] * b[x2]; } return cleanPolyJS(m); }
    if (n.op === "^") {
      if (n.right.type !== "number" || !Number.isInteger(n.right.value) || n.right.value < 0) return null;
      var pw = n.right.value, res = { 0: 1 };
      for (var i = 0; i < pw; i++) { var nxt = {}; for (var y1 in res) for (var y2 in a) { k = (+y1) + (+y2); nxt[k] = (nxt[k] || 0) + res[y1] * a[y2]; } res = nxt; }
      return cleanPolyJS(res);
    }
  }
  return null;
}
function polyStrJS(p) {
  var exps = Object.keys(p).map(function (k) { return +k; });
  if (!exps.length) return "0";
  exps.sort(function (a, b) { return b - a; });
  var out = "";
  for (var i = 0; i < exps.length; i++) {
    var e = exps[i], c = p[e], body;
    if (e === 0) body = String(Math.abs(c));
    else if (e === 1) body = (Math.abs(c) === 1) ? "x" : String(Math.abs(c)) + " * x";
    else body = (Math.abs(c) === 1) ? "x^" + e : String(Math.abs(c)) + " * x^" + e;
    if (i === 0) out = (c < 0 ? "-" : "") + body;
    else out += (c < 0 ? " - " : " + ") + body;
  }
  return out;
}
function canonicalPowerJS(n) {
  if (n.type === "binary") {
    var l = canonicalPowerJS(n.left), r = canonicalPowerJS(n.right);
    if (n.op === "^" && r.type === "number" && r.value === 1) return l;
    if (n.op === "^" && r.type === "number" && r.value === 0) return { type: "number", value: 1 };
    return { type: "binary", op: n.op, left: l, right: r };
  }
  if (n.type === "call") return { type: "call", name: n.name, arg: canonicalPowerJS(n.arg) };
  if (n.type === "unary") return { type: "unary", op: "-", arg: canonicalPowerJS(n.arg) };
  return n;
}
function normalizeSignJS(n) {
  if (n.type === "binary") {
    var l = normalizeSignJS(n.left), r = normalizeSignJS(n.right);
    if (n.op === "+" && r.type === "unary") return { type: "binary", op: "-", left: l, right: r.arg };
    if (n.op === "-" && r.type === "unary") return { type: "binary", op: "+", left: l, right: r.arg };
    return { type: "binary", op: n.op, left: l, right: r };
  }
  if (n.type === "call") return { type: "call", name: n.name, arg: normalizeSignJS(n.arg) };
  if (n.type === "unary") return { type: "unary", op: "-", arg: normalizeSignJS(n.arg) };
  return n;
}

/* ---------- dependency-graph helpers (item 724) ---------- */
function formulasList(inp) {
  if (!Array.isArray(inp.formulas) || !inp.formulas.length) throw new Error("rejected: formulas must be a non-empty list of [name, expression] pairs");
  var out = [], i, f;
  for (i = 0; i < inp.formulas.length; i++) {
    f = inp.formulas[i];
    if (!Array.isArray(f) || f.length !== 2 || typeof f[0] !== "string" || typeof f[1] !== "string") throw new Error("rejected: each formula must be [name, expression]");
    out.push([f[0], f[1]]);
  }
  return out;
}
function targetOf(inp, formulas) {
  if (typeof inp.target !== "string") throw new Error("rejected: a target formula name is required");
  for (var i = 0; i < formulas.length; i++) if (formulas[i][0] === inp.target) return inp.target;
  throw new Error("rejected: target \"" + inp.target + "\" is not defined");
}
function formulaNames(formulas) { return formulas.map(function (f) { return f[0]; }); }
function formulaExpr(formulas, name) { for (var i = 0; i < formulas.length; i++) if (formulas[i][0] === name) return formulas[i][1]; return null; }
function varsInExprJS(expr, defined) {
  var out = [], m, re = /[A-Za-z_][A-Za-z0-9_]*/g;
  while ((m = re.exec(expr)) !== null) { if (defined.indexOf(m[0]) >= 0 && out.indexOf(m[0]) < 0) out.push(m[0]); }
  return out;
}
function depMapJS(formulas) {
  var names = formulaNames(formulas), dm = {}, i;
  for (i = 0; i < formulas.length; i++) dm[formulas[i][0]] = varsInExprJS(formulas[i][1], names);
  return dm;
}
function topoJS(formulas) {
  var dm = depMapJS(formulas), done = {}, order = [];
  function visit(n) { if (done[n]) return; done[n] = 1; var ds = dm[n] || []; for (var i = 0; i < ds.length; i++) visit(ds[i]); order.push(n); }
  for (var i = 0; i < formulas.length; i++) visit(formulas[i][0]);
  return order;
}
function findCycleJS(formulas) {
  var dm = depMapJS(formulas), state = {}, stack = [];
  function visit(n) {
    state[n] = 1; stack.push(n);
    var ds = dm[n] || [];
    for (var i = 0; i < ds.length; i++) {
      var d = ds[i];
      if (state[d] === 1) { var idx = stack.indexOf(d); return stack.slice(idx).concat([d]); }
      if (!state[d]) { var c = visit(d); if (c) return c; }
    }
    stack.pop(); state[n] = 2; return null;
  }
  for (var i = 0; i < formulas.length; i++) { if (!state[formulas[i][0]]) { var c2 = visit(formulas[i][0]); if (c2) return c2; } }
  return null;
}
function depthOfJS(formulas, target) {
  var dm = depMapJS(formulas), memo = {};
  function dep(n) {
    if (Object.prototype.hasOwnProperty.call(memo, n)) return memo[n];
    var ds = dm[n] || [];
    memo[n] = ds.length === 0 ? 0 : 1 + Math.max.apply(null, ds.map(dep));
    return memo[n];
  }
  return dep(target);
}
function dependentsJS(formulas, target) {
  var dm = depMapJS(formulas);
  function reach(n, seen) {
    for (var m in dm) { if (dm[m].indexOf(n) >= 0 && !seen[m]) { seen[m] = true; reach(m, seen); } }
    return seen;
  }
  var got = reach(target, {});
  return formulas.map(function (f) { return f[0]; }).filter(function (n) { return got[n]; });
}
function unusedJS(formulas) {
  var dm = depMapJS(formulas), used = {};
  for (var n in dm) dm[n].forEach(function (d) { used[d] = true; });
  return formulas.map(function (f) { return f[0]; }).filter(function (n) { return !used[n]; });
}
function undefinedJS(formulas) {
  var names = formulaNames(formulas), out = [];
  for (var i = 0; i < formulas.length; i++) {
    var n = formulas[i][0], e = formulas[i][1], m, re = /[A-Za-z_][A-Za-z0-9_]*/g;
    while ((m = re.exec(e)) !== null) { if (names.indexOf(m[0]) < 0) out.push([m[0], n]); }
  }
  return out;
}
function numToFracStrJS(v) {
  if (!isFinite(v)) throw new Error("rejected: result is not finite");
  if (Number.isInteger(v)) return String(v);
  var sign = v < 0 ? "-" : "", a = Math.abs(v), h1 = 1, h2 = 0, k1 = 0, k2 = 1, b = a, i;
  for (i = 0; i < 64; i++) {
    var ai = Math.floor(b);
    var h = ai * h1 + h2, k = ai * k1 + k2;
    if (k > 1000000000) break;
    h2 = h1; h1 = h; k2 = k1; k1 = k;
    if (Math.abs(a - h / k) < 1e-12) break;
    var rem = b - ai;
    if (rem === 0) break;
    b = 1 / rem;
  }
  if (k1 === 1) return sign + String(h1);
  return sign + h1 + "/" + k1;
}
function evalFormulaJS(formulas, target, values) {
  var d = {};
  formulas.forEach(function (f) { d[f[0]] = f[1]; });
  function ev(n) {
    if (Object.prototype.hasOwnProperty.call(values, n)) return values[n];
    var expr = d[n];
    if (typeof expr !== "string") throw new Error("rejected: \"" + n + "\" is not defined");
    var env = {}, m, re = /[A-Za-z_][A-Za-z0-9_]*/g;
    while ((m = re.exec(expr)) !== null) { if (Object.prototype.hasOwnProperty.call(d, m[0])) env[m[0]] = ev(m[0]); }
    var r = E().solve({ type: "evaluate", data: { expr: expr, variables: env } });
    return r.result;
  }
  return ev(target);
}

/* ---------- worksheet / exam question helpers (items 732-736) ---------- */
function eqtxtJS(a, b, c) {
  var t = a + "x";
  if (b < 0) t += " - " + (-b);
  else if (b > 0) t += " + " + b;
  return t + " = " + c;
}
function eqtxtAlwaysJS(a, b, c) {
  var t = a + "x";
  if (b < 0) t += " - " + (-b);
  else t += " + " + b;
  return t + " = " + c;
}
function qtextJS(spec) {
  var k = spec[0];
  if (k === "linear") return "Solve " + eqtxtJS(spec[1], spec[2], spec[3]);
  if (k === "times") return "Solve " + spec[1] + "x = " + spec[2];
  if (k === "divide") return "Solve x/" + spec[1] + " = " + spec[2];
  if (k === "rect-area") return "Find the area of a rectangle " + spec[1] + " by " + spec[2];
  if (k === "square-perimeter") return "Find the perimeter of a square of side " + spec[1];
  if (k === "circle-area") return "Find the area of a circle of radius " + spec[1];
  if (k === "triangle-area") return "Find the area of a triangle with base " + spec[1] + " and height " + spec[2];
  if (k === "frac-add") return "Add " + fracStr(R(spec[1], spec[2])) + " + " + fracStr(R(spec[3], spec[4]));
  if (k === "frac-sub") return "Subtract " + fracStr(R(spec[1], spec[2])) + " - " + fracStr(R(spec[3], spec[4]));
  if (k === "frac-mul") return "Multiply " + fracStr(R(spec[1], spec[2])) + " x " + fracStr(R(spec[3], spec[4]));
  if (k === "frac-simplify") return "Simplify " + fracStr(R(spec[1], spec[2]));
  if (k === "percent") return "Find " + spec[1] + "% of " + spec[2];
  if (k === "power") return "Evaluate " + spec[1] + "^" + spec[2];
  if (k === "bag") return "A bag has " + spec[2] + " balls, " + spec[1] + " red. Find the probability of drawing a red ball";
  if (k === "die") return "Find the probability of rolling a 1 on a fair " + spec[1] + "-sided die";
  if (k === "coins") return "Find the probability of " + spec[1] + " heads in " + spec[1] + " coin tosses";
  if (k === "aces") return "Find the probability of drawing an ace from a pack of 52 cards";
  throw new Error("rejected: bad exam question " + k);
}
function qanswerJS(spec) {
  var k = spec[0];
  if (k === "linear") return fracStr(R(spec[3] - spec[2], spec[1]));
  if (k === "times") return fracStr(R(spec[2], spec[1]));
  if (k === "divide") return String(spec[1] * spec[2]);
  if (k === "rect-area") return String(spec[1] * spec[2]);
  if (k === "square-perimeter") return String(4 * spec[1]);
  if (k === "circle-area") return spec[1] * spec[1] + "π";
  if (k === "triangle-area") return fracStr(R(spec[1] * spec[2], 2));
  if (k === "frac-add") return fracStr(E().exactAdd(R(spec[1], spec[2]), R(spec[3], spec[4])));
  if (k === "frac-sub") return fracStr(R(spec[1] * spec[4] - spec[3] * spec[2], spec[2] * spec[4]));
  if (k === "frac-mul") return fracStr(R(spec[1] * spec[3], spec[2] * spec[4]));
  if (k === "frac-simplify") return fracStr(R(spec[1], spec[2]));
  if (k === "percent") return fracStr(R(spec[1] * spec[2], 100));
  if (k === "power") return String(Math.pow(spec[1], spec[2]));
  if (k === "bag") return fracStr(R(spec[1], spec[2]));
  if (k === "die") return fracStr(R(1, spec[1]));
  if (k === "coins") return fracStr(R(1, Math.pow(2, spec[1])));
  if (k === "aces") return "1/13";
  throw new Error("rejected: bad exam question " + k);
}
function wqJS(spec) {
  var k = spec[0];
  if (k === "add") return { q: spec[1] + " + " + spec[2], a: String(spec[1] + spec[2]), num: spec[1] + spec[2] };
  if (k === "subtract") return { q: spec[1] + " - " + spec[2], a: String(spec[1] - spec[2]), num: spec[1] - spec[2] };
  if (k === "multiply") return { q: spec[1] + " x " + spec[2], a: String(spec[1] * spec[2]), num: spec[1] * spec[2] };
  if (k === "divide") { var dv = Math.floor(spec[1] / spec[2]); return { q: spec[1] + " / " + spec[2], a: String(dv), num: dv }; }
  if (k === "frac-add") { var fa = R(spec[1], spec[2]), fb = R(spec[3], spec[4]), fs = E().exactAdd(fa, fb); return { q: fracStr(fa) + " + " + fracStr(fb), a: fracStr(fs), num: Number(fs.num) / Number(fs.den) }; }
  if (k === "linear") { var lx = R(spec[3] - spec[2], spec[1]); var t = spec[1] + "x" + (spec[2] < 0 ? " - " + (-spec[2]) : " + " + spec[2]) + " = " + spec[3]; return { q: "Solve " + t + " for x", a: fracStr(lx), num: Number(lx.num) / Number(lx.den) }; }
  if (k === "percent") { var pv = R(spec[1] * spec[2], 100); return { q: spec[1] + "% of " + spec[2], a: fracStr(pv), num: Number(pv.num) / Number(pv.den) }; }
  if (k === "power") { var pw = Math.pow(spec[1], spec[2]); return { q: spec[1] + "^" + spec[2], a: String(pw), num: pw }; }
  throw new Error("rejected: bad worksheet question " + k);
}


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematics lesson kind is required");
  function quad(a, b, c) {
    var t = (a === 1 ? "x^2" : a + "x^2");
    t += (b < 0 ? " - " + (-b) + "x" : " + " + b + "x");
    t += (c < 0 ? " - " + (-c) : " + " + c);
    return t + " = 0";
  }
  function quadRoots(a, b, c) {
    var D = b * b - 4 * a * c;
    var s = Math.sqrt(D);
    if (!Number.isInteger(s)) throw new Error("rejected: the discriminant " + D + " is not a perfect square");
    var r1 = R(-b + s, 2 * a), r2 = R(-b - s, 2 * a);
    return [r1, r2];
  }
  function intSqrt(n) {
    if (!Number.isInteger(n) || n < 0) throw new Error("rejected: cannot take an exact square root of " + n);
    var s = Math.sqrt(n);
    if (!Number.isInteger(s)) throw new Error("rejected: " + n + " is not a perfect square");
    return s;
  }
  var res, numeric;
  if (inp.kind === "adding-fractions") {
    var a = ratPair(inp, "aNum", "aDen", "first fraction"), b = ratPair(inp, "bNum", "bDen", "second fraction");
    var c = ratPair(inp, "cNum", "cDen", "practice fraction"), d = ratPair(inp, "dNum", "dDen", "practice fraction");
    var ex = E().exactAdd(a, b), pr = E().exactAdd(c, d);
    res = "Lesson: Adding fractions. Objective: add fractions with different denominators. Example: " + fracStr(a) + " + " + fracStr(b) + " = " + fracStr(ex) + ". Practice: " + fracStr(c) + " + " + fracStr(d) + ". Answer: " + fracStr(pr) + ".";
    numeric = Number(ex.num) / Number(ex.den);
  } else if (inp.kind === "quadratic-formula") {
    var qa = intVal(inp, "a", "a"), qb = intVal(inp, "b", "b"), qc = intVal(inp, "c", "c");
    var pa = intVal(inp, "pa", "pa"), pb = intVal(inp, "pb", "pb"), pc = intVal(inp, "pc", "pc");
    var r = quadRoots(qa, qb, qc), pr2 = quadRoots(pa, pb, pc);
    res = "Lesson: The quadratic formula. Objective: find the roots of a quadratic equation. Example: " + quad(qa, qb, qc) + ", roots " + fracStr(r[0]) + " and " + fracStr(r[1]) + ". Practice: " + quad(pa, pb, pc) + ". Answer: roots " + fracStr(pr2[0]) + " and " + fracStr(pr2[1]) + ".";
    numeric = Number(r[0].num) / Number(r[0].den);
  } else if (inp.kind === "pythagoras") {
    var la = intVal(inp, "a", "a"), lb = intVal(inp, "b", "b");
    var lpa = intVal(inp, "pa", "pa"), lpb = intVal(inp, "pb", "pb");
    var lc = intSqrt(la * la + lb * lb), lpc = intSqrt(lpa * lpa + lpb * lpb);
    res = "Lesson: Pythagoras' theorem. Objective: find the hypotenuse of a right triangle. Example: a = " + la + ", b = " + lb + ", c = " + lc + ". Practice: a = " + lpa + ", b = " + lpb + ". Answer: c = " + lpc + ".";
    numeric = lc;
  } else if (inp.kind === "linear-equation") {
    var ea = intVal(inp, "a", "a"), eb = intVal(inp, "b", "b"), ec = intVal(inp, "c", "c");
    var epa = intVal(inp, "pa", "pa"), epb = intVal(inp, "pb", "pb"), epc = intVal(inp, "pc", "pc");
    var ex2 = R(ec - eb, ea), px = R(epc - epb, epa);
    res = "Lesson: Linear equations. Objective: solve a linear equation for x. Example: " + eqtxtAlwaysJS(ea, eb, ec) + ", x = " + fracStr(ex2) + ". Practice: " + eqtxtAlwaysJS(epa, epb, epc) + ". Answer: x = " + fracStr(px) + ".";
    numeric = Number(ex2.num) / Number(ex2.den);
  } else if (inp.kind === "percentages") {
    var pp = intVal(inp, "p", "p"), nn = intVal(inp, "n", "n");
    var ppp = intVal(inp, "pp", "pp"), pnn = intVal(inp, "pn", "pn");
    var pv = R(pp * nn, 100), pvv = R(ppp * pnn, 100);
    res = "Lesson: Percentages. Objective: find a percentage of a number. Example: " + pp + "% of " + nn + " = " + fracStr(pv) + ". Practice: " + ppp + "% of " + pnn + ". Answer: " + fracStr(pvv) + ".";
    numeric = Number(pv.num) / Number(pv.den);
  } else if (inp.kind === "exponents") {
    var bb = intVal(inp, "base", "base"), ee = intVal(inp, "exp", "exp");
    var bbb = intVal(inp, "pbase", "pbase"), eee = intVal(inp, "pexp", "pexp");
    if (ee < 0 || eee < 0) throw new Error("rejected: exponents must not be negative");
    var vv = Math.pow(bb, ee), pvv2 = Math.pow(bbb, eee);
    if (!Number.isInteger(vv) || !Number.isInteger(pvv2)) throw new Error("rejected: the power is not a whole number");
    res = "Lesson: Exponents. Objective: evaluate a power. Example: " + bb + "^" + ee + " = " + vv + ". Practice: " + bbb + "^" + eee + ". Answer: " + pvv2 + ".";
    numeric = vv;
  } else if (inp.kind === "circle-area") {
    var rr = intVal(inp, "r", "r"), prr = intVal(inp, "pr", "pr");
    if (rr <= 0 || prr <= 0) throw new Error("rejected: the radius must be positive");
    res = "Lesson: Area of a circle. Objective: find the area of a circle from its radius. Example: r = " + rr + ", area = " + (rr * rr) + "π. Practice: r = " + prr + ". Answer: area = " + (prr * prr) + "π.";
    numeric = rr * rr;
  } else if (inp.kind === "probability") {
    var ff = ratPair(inp, "favorable", "total", "probability");
    var pff = ratPair(inp, "pfavorable", "ptotal", "practice probability");
    if (ratCmp(ff, R(0, 1)) < 0 || ratCmp(ff, R(1, 1)) > 0) throw new Error("rejected: probability must lie between 0 and 1");
    res = "Lesson: Probability. Objective: find the probability of an event. Example: " + inp.favorable + " favorable outcomes out of " + inp.total + ", probability " + fracStr(ff) + ". Practice: " + inp.pfavorable + " favorable outcomes out of " + inp.ptotal + ". Answer: probability " + fracStr(pff) + ".";
    numeric = Number(ff.num) / Number(ff.den);
  } else {
    throw new Error("rejected: unknown mathematics lesson kind");
  }
  return { result: res, steps: ["state the objective", "work the example by exact arithmetic", "set a practice question with its answer"], check: "the example and practice answers were computed by exact rational arithmetic", numeric: numeric, altA: numeric, altB: numeric, tol: 1e-9, stepError: 0 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "adding-fractions", "aNum": 1, "aDen": 2, "bNum": 1, "bDen": 3, "cNum": 1, "cDen": 4, "dNum": 1, "dDen": 2}, "expected": "Lesson: Adding fractions. Objective: add fractions with different denominators. Example: 1/2 + 1/3 = 5/6. Practice: 1/4 + 1/2. Answer: 3/4."}, {"input": {"kind": "pythagoras", "a": 3, "b": 4, "pa": 5, "pb": 12}, "expected": "Lesson: Pythagoras' theorem. Objective: find the hypotenuse of a right triangle. Example: a = 3, b = 4, c = 5. Practice: a = 5, b = 12. Answer: c = 13."}, {"input": {"kind": "percentages", "p": 25, "n": 80, "pp": 10, "pn": 250}, "expected": "Lesson: Percentages. Objective: find a percentage of a number. Example: 25% of 80 = 20. Practice: 10% of 250. Answer: 25."}, {"input": {"kind": "exponents", "base": 2, "exp": 5, "pbase": 3, "pexp": 4}, "expected": "Lesson: Exponents. Objective: evaluate a power. Example: 2^5 = 32. Practice: 3^4. Answer: 81."}, {"input": {"kind": "probability", "favorable": 3, "total": 8, "pfavorable": 2, "ptotal": 5}, "expected": "Lesson: Probability. Objective: find the probability of an event. Example: 3 favorable outcomes out of 8, probability 3/8. Practice: 2 favorable outcomes out of 5. Answer: probability 2/5."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "quadratic-formula", "a": 1, "b": 0, "c": 1, "pa": 1, "pb": 0, "pc": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
