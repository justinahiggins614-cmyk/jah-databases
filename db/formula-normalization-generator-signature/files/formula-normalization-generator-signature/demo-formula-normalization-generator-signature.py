from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

import re
FUNCS = ["sin", "cos", "tan", "asin", "acos", "atan", "log", "ln", "log10", "sqrt", "exp", "abs"]
CONSTS = {"pi", "e", "phi", "gamma", "tau", "\u03c0", "\u03c6", "\u03b3", "\u03c4"}
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
def fmt_num(v):
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float) and v == int(v):
        return str(int(v))
    return repr(v)
def tokenize(s):
    s = s.replace("\u00d7", "*").replace("\u00f7", "/").replace("\u2212", "-").replace("\u221a", "sqrt")
    toks = []
    i = 0
    while i < len(s):
        ch = s[i]
        if ch.isspace():
            i += 1
            continue
        if ch.isdigit() or ch == ".":
            m = re.match(r"[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?", s[i:])
            if not m:
                raise ValueError("malformed number")
            txt = m.group(0)
            toks.append(("number", int(txt) if re.match(r"^[+-]?[0-9]+$", txt) else float(txt)))
            i += len(txt)
            continue
        if ch.isalpha() or ch == "_" or "\u03b1" <= ch <= "\u03c9" or ch in "\u03c0\u03c6\u03b3\u03c4":
            m = re.match(r"[A-Za-z_\u03b1-\u03c9\u0391-\u03a9\u03c0\u03c6\u03b3\u03c4][A-Za-z0-9_\u03b1-\u03c9\u0391-\u03a9\u03c0\u03c6\u03b3\u03c4]*", s[i:])
            toks.append(("name", m.group(0)))
            i += len(m.group(0))
            continue
        if ch in "+-*/^(),":
            toks.append(("op", ch))
            i += 1
            continue
        raise ValueError("unexpected character " + ch)
    toks.append(("end", ""))
    return toks
class P:
    def __init__(self, toks):
        self.t = toks
        self.i = 0
    def peek(self):
        return self.t[self.i]
    def next(self):
        v = self.t[self.i]
        self.i += 1
        return v
    def expect(self, v):
        t = self.next()
        if t != ("op", v):
            raise ValueError("expected " + v)
    def expr(self):
        n = self.term()
        while self.peek()[0] == "op" and self.peek()[1] in "+-":
            op = self.next()[1]
            n = ("bin", op, n, self.term())
        return n
    def term(self):
        n = self.factor()
        while True:
            t = self.peek()
            if t[0] == "op" and t[1] in "*/":
                self.next()
                n = ("bin", t[1], n, self.factor())
            elif t[0] in ("number", "name") or (t[0] == "op" and t[1] == "("):
                n = ("bin", "*", n, self.factor())
            else:
                return n
    def factor(self):
        n = self.unary()
        if self.peek() == ("op", "^"):
            self.next()
            n = ("bin", "^", n, self.factor())
        return n
    def unary(self):
        if self.peek() == ("op", "-"):
            self.next()
            return ("un", self.unary())
        if self.peek() == ("op", "+"):
            self.next()
            return self.unary()
        return self.primary()
    def primary(self):
        t = self.peek()
        if t[0] == "number":
            self.next()
            return ("num", t[1])
        if t == ("op", "("):
            self.next()
            n = self.expr()
            self.expect(")")
            return n
        if t[0] == "name":
            self.next()
            name = t[1]
            if self.peek() == ("op", "("):
                if name not in FUNCS:
                    raise ValueError("unknown function " + name)
                self.next()
                a = self.expr()
                self.expect(")")
                return ("call", name, a)
            if name in CONSTS:
                return ("const", name)
            if name in FUNCS:
                raise ValueError("function without parens")
            return ("var", name)
        raise ValueError("unexpected token")
def parse(s):
    p = P(tokenize(s))
    n = p.expr()
    if p.peek()[0] != "end":
        raise ValueError("trailing input")
    return n
def tstr(n):
    k = n[0]
    if k == "num":
        return fmt_num(n[1])
    if k in ("var", "const"):
        return n[1]
    if k == "call":
        return n[1] + "(" + tstr(n[2]) + ")"
    if k == "un":
        inner = tstr(n[1])
        return "-(" + inner + ")" if n[1][0] == "bin" else "-" + inner
    op = n[1]
    l = tstr(n[2])
    r = tstr(n[3])
    if n[2][0] == "bin" and PREC[n[2][1]] < PREC[op]:
        l = "(" + l + ")"
    if n[3][0] == "bin" and (PREC[n[3][1]] < PREC[op] or (op == "^" and PREC[n[3][1]] <= PREC[op]) or (op in ("-", "/") and PREC[n[3][1]] <= PREC[op])):
        r = "(" + r + ")"
    return l + " " + op + " " + r
def sexp(n):
    k = n[0]
    if k == "num":
        return fmt_num(n[1])
    if k in ("var", "const"):
        return n[1]
    if k == "call":
        return "(" + n[1] + " " + sexp(n[2]) + ")"
    if k == "un":
        return "(- " + sexp(n[1]) + ")"
    return "(" + n[1] + " " + sexp(n[2]) + " " + sexp(n[3]) + ")"
def toprefix(n):
    k = n[0]
    if k == "num":
        return fmt_num(n[1])
    if k in ("var", "const"):
        return n[1]
    if k == "call":
        return n[1] + " " + toprefix(n[2])
    if k == "un":
        return "- " + toprefix(n[1])
    return n[1] + " " + toprefix(n[2]) + " " + toprefix(n[3])
def topostfix(n):
    k = n[0]
    if k == "num":
        return fmt_num(n[1])
    if k in ("var", "const"):
        return n[1]
    if k == "call":
        return topostfix(n[2]) + " " + n[1]
    if k == "un":
        return topostfix(n[1]) + " -"
    return topostfix(n[2]) + " " + topostfix(n[3]) + " " + n[1]
def atom(t):
    if re.match(r"^[+-]?[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?$", t):
        return ("num", int(t) if re.match(r"^[+-]?[0-9]+$", t) else float(t))
    if t in CONSTS:
        return ("const", t)
    if re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", t):
        return ("var", t)
    raise ValueError("unrecognized token " + t)
def parse_prefix(s):
    toks = s.split()
    idx = [0]
    def rec():
        if idx[0] >= len(toks):
            raise ValueError("truncated prefix")
        t = toks[idx[0]]
        idx[0] += 1
        if t in "+-*/^":
            return ("bin", t, rec(), rec())
        if t in FUNCS:
            return ("call", t, rec())
        return atom(t)
    n = rec()
    if idx[0] != len(toks):
        raise ValueError("extra tokens")
    return n
def parse_postfix(s):
    st = []
    for t in s.split():
        if t in "+-*/^":
            if len(st) < 2:
                raise ValueError("truncated postfix")
            r = st.pop()
            l = st.pop()
            st.append(("bin", t, l, r))
        elif t in FUNCS:
            if len(st) < 1:
                raise ValueError("truncated postfix")
            st.append(("call", t, st.pop()))
        else:
            st.append(atom(t))
    if len(st) != 1:
        raise ValueError("malformed postfix")
    return st[0]
def evaltree(n, env):
    k = n[0]
    if k == "num":
        return Fraction(n[1])
    if k == "var":
        return env[n[1]]
    if k == "const":
        return {"pi": Fraction(355, 113), "e": Fraction(2718281, 1000000), "phi": Fraction(1618033, 1000000), "gamma": Fraction(57721566, 100000000), "tau": Fraction(710, 113)}[n[1]]
    if k == "call":
        a = evaltree(n[2], env)
        if n[1] == "sqrt":
            r = math.isqrt(a.numerator * a.denominator)
            if r * r == a.numerator * a.denominator and a.denominator == 1:
                return Fraction(r)
            raise ValueError("sqrt not exact")
        if n[1] == "abs":
            return abs(a)
        raise ValueError("cannot evaluate " + n[1])
    if k == "un":
        return -evaltree(n[1], env)
    l = evaltree(n[2], env)
    r = evaltree(n[3], env)
    if n[1] == "+":
        return l + r
    if n[1] == "-":
        return l - r
    if n[1] == "*":
        return l * r
    if n[1] == "/":
        return l / r
    if n[1] == "^":
        if r.denominator != 1:
            raise ValueError("non-integer exponent")
        return l ** int(r)
    raise ValueError("bad op")

def fold(n):
    k = n[0]
    if k in ("num", "var", "const"):
        return n
    if k == "call":
        return ("call", n[1], fold(n[2]))
    if k == "un":
        a = fold(n[1])
        if a[0] == "num":
            v = -a[1]
            return ("num", int(v) if float(v) == int(v) else v)
        return ("un", a)
    l = fold(n[2])
    r = fold(n[3])
    if l[0] == "num" and r[0] == "num":
        if n[1] == "+":
            v = l[1] + r[1]
        elif n[1] == "-":
            v = l[1] - r[1]
        elif n[1] == "*":
            v = l[1] * r[1]
        elif n[1] == "/":
            if r[1] == 0:
                return ("bin", n[1], l, r)
            v = l[1] / r[1]
        elif n[1] == "^":
            v = l[1] ** r[1]
        else:
            return ("bin", n[1], l, r)
        if isinstance(v, (int, float)) and float(v) == int(v):
            return ("num", int(v))
    return ("bin", n[1], l, r)
def flatten_chain(n, op):
    if n[0] == "bin" and n[1] == op:
        return flatten_chain(n[2], op) + [n[3]]
    return [n]
def rebuild_left(terms, op):
    out = terms[0]
    for t in terms[1:]:
        out = ("bin", op, out, t)
    return out
def sort_terms(n):
    terms = flatten_chain(n, "+")
    terms = sorted(terms, key=lambda t: tstr(t))
    return rebuild_left(terms, "+")
def order_factors(n):
    terms = flatten_chain(n, "*")
    def keyf(t):
        if t[0] == "num":
            return (0, float(t[1]), "")
        return (1, 0.0, tstr(t))
    terms = sorted(terms, key=keyf)
    return rebuild_left(terms, "*")
def combine_like(n):
    terms = flatten_chain(n, "+")
    groups = {}
    order = []
    const = 0
    for t in terms:
        if t[0] == "num":
            const += t[1]
            continue
        if t[0] == "bin" and t[1] == "*" and t[2][0] == "num":
            coeff = t[2][1]
            mono = t[3]
        elif t[0] == "bin" and t[1] == "*" and t[3][0] == "num":
            coeff = t[3][1]
            mono = t[2]
        else:
            coeff = 1
            mono = t
        k = sexp(mono)
        if k not in groups:
            groups[k] = [coeff, mono]
            order.append(k)
        else:
            groups[k][0] += coeff
    parts = []
    for k in sorted(groups.keys()):
        coeff, mono = groups[k]
        if coeff == 0:
            continue
        if coeff == 1:
            parts.append(tstr(mono))
        else:
            parts.append(fmt_num(coeff) + " * " + tstr(mono))
    if const:
        parts.append(fmt_num(const))
    if not parts:
        return "0"
    return " + ".join(parts)
def poly_from(n):
    k = n[0]
    if k == "num":
        return {0: int(n[1])} if float(n[1]) == int(n[1]) else None
    if k == "var":
        return {1: 1} if n[1] == "x" else None
    if k == "un":
        p = poly_from(n[1])
        return None if p is None else {e: -c for e, c in p.items()}
    if k == "bin":
        a = poly_from(n[2])
        b = poly_from(n[3])
        if a is None or b is None:
            return None
        if n[1] == "+":
            out = dict(a)
            for e, c in b.items():
                out[e] = out.get(e, 0) + c
            return {e: c for e, c in out.items() if c != 0}
        if n[1] == "-":
            out = dict(a)
            for e, c in b.items():
                out[e] = out.get(e, 0) - c
            return {e: c for e, c in out.items() if c != 0}
        if n[1] == "*":
            out = {}
            for e1, c1 in a.items():
                for e2, c2 in b.items():
                    out[e1 + e2] = out.get(e1 + e2, 0) + c1 * c2
            return {e: c for e, c in out.items() if c != 0}
        if n[1] == "^":
            if n[3][0] != "num" or float(n[3][1]) != int(n[3][1]) or int(n[3][1]) < 0:
                return None
            pw = int(n[3][1])
            out = {0: 1}
            for _ in range(pw):
                nxt = {}
                for e1, c1 in out.items():
                    for e2, c2 in a.items():
                        nxt[e1 + e2] = nxt.get(e1 + e2, 0) + c1 * c2
                out = nxt
            return {e: c for e, c in out.items() if c != 0}
    return None
def poly_str(p):
    if not p:
        return "0"
    terms = sorted(p.items(), key=lambda kv: -kv[0])
    out = ""
    for i, (e, c) in enumerate(terms):
        if e == 0:
            body = fmt_num(abs(c))
        elif e == 1:
            body = "x" if abs(c) == 1 else fmt_num(abs(c)) + " * x"
        else:
            body = "x^" + str(e) if abs(c) == 1 else fmt_num(abs(c)) + " * x^" + str(e)
        if i == 0:
            out = ("-" if c < 0 else "") + body
        else:
            out += (" - " if c < 0 else " + ") + body
    return out
def canonical_power(n):
    k = n[0]
    if k == "bin":
        l = canonical_power(n[2])
        r = canonical_power(n[3])
        if n[1] == "^" and r[0] == "num" and r[1] == 1:
            return l
        if n[1] == "^" and r[0] == "num" and r[1] == 0:
            return ("num", 1)
        return ("bin", n[1], l, r)
    if k == "call":
        return ("call", n[1], canonical_power(n[2]))
    if k == "un":
        return ("un", canonical_power(n[1]))
    return n
def normalize_sign(n):
    k = n[0]
    if k == "bin":
        l = normalize_sign(n[2])
        r = normalize_sign(n[3])
        if n[1] == "+" and r[0] == "un":
            return ("bin", "-", l, r[1])
        if n[1] == "-" and r[0] == "un":
            return ("bin", "+", l, r[1])
        return ("bin", n[1], l, r)
    if k == "call":
        return ("call", n[1], normalize_sign(n[2]))
    if k == "un":
        return ("un", normalize_sign(n[1]))
    return n
print(tstr(parse("(x + y) + z")))

