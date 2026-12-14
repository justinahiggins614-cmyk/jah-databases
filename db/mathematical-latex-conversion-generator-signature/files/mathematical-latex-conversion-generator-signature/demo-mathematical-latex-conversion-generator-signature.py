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

GREEK = {"alpha": r"\alpha", "beta": r"\beta", "gamma": r"\gamma", "delta": r"\delta", "epsilon": r"\epsilon", "zeta": r"\zeta", "eta": r"\eta", "theta": r"\theta", "iota": r"\iota", "kappa": r"\kappa", "lambda": r"\lambda", "mu": r"\mu", "nu": r"\nu", "xi": r"\xi", "pi": r"\pi", "rho": r"\rho", "sigma": r"\sigma", "tau": r"\tau", "upsilon": r"\upsilon", "phi": r"\phi", "chi": r"\chi", "psi": r"\psi", "omega": r"\omega"}
def latex(n, pp=0, pop=None, right=False):
    k = n[0]
    if k == "num":
        return fmt_num(n[1])
    if k == "var":
        return GREEK.get(n[1], n[1])
    if k == "const":
        return {"pi": r"\pi", "phi": r"\phi", "gamma": r"\gamma", "tau": r"\tau"}.get(n[1], n[1])
    if k == "call":
        a = latex(n[2])
        if n[1] == "sqrt":
            return r"\sqrt{" + a + "}"
        if n[1] == "log10":
            return r"\log_{10}\left(" + a + r"\right)"
        if n[1] == "exp":
            return "e^{" + a + "}"
        if n[1] == "abs":
            return r"\left|" + a + r"\right|"
        return "\\" + n[1] + r"\left(" + a + r"\right)"
    if k == "un":
        a = latex(n[1])
        return r"-\left(" + a + r"\right)" if n[1][0] == "bin" else "-" + a
    op = n[1]
    if op == "/":
        return r"\frac{" + latex(n[2]) + "}{" + latex(n[3]) + "}"
    if op == "^":
        b = latex(n[2])
        if n[2][0] in ("bin", "un"):
            b = r"\left(" + b + r"\right)"
        return b + "^{" + latex(n[3]) + "}"
    sym = {"+": " + ", "-": " - ", "*": r" \cdot "}[op]
    l = latex(n[2], PREC[op], op, False)
    r = latex(n[3], PREC[op], op, True)
    s = l + sym + r
    if PREC[op] < pp or (right and pop in ("-", "/") and PREC[op] <= pp):
        s = r"\left(" + s + r"\right)"
    return s
def latex_tokens(s):
    toks = []
    i = 0
    while i < len(s):
        ch = s[i]
        if ch.isspace():
            i += 1
            continue
        if ch == "\\":
            m = re.match(r"\\[a-zA-Z]+", s[i:])
            if not m:
                raise ValueError("bad backslash")
            toks.append(("cmd", m.group(0)[1:]))
            i += len(m.group(0))
            continue
        if ch.isdigit() or ch == ".":
            m = re.match(r"[0-9]*\.?[0-9]+(?:[eE][+-]?[0-9]+)?", s[i:])
            txt = m.group(0)
            toks.append(("number", int(txt) if re.match(r"^[+-]?[0-9]+$", txt) else float(txt)))
            i += len(txt)
            continue
        if ch.isalpha() or ch == "_":
            m = re.match(r"[A-Za-z_][A-Za-z0-9_]*", s[i:])
            toks.append(("name", m.group(0)))
            i += len(m.group(0))
            continue
        if ch in "+-*/^(){}":
            toks.append(("op", ch))
            i += 1
            continue
        raise ValueError("bad char " + ch)
    toks.append(("end", ""))
    return toks
GREEK_NAMES = set(GREEK.keys())
class LP:
    def __init__(self, toks):
        self.t = toks
        self.i = 0
    def peek(self):
        return self.t[self.i]
    def next(self):
        v = self.t[self.i]
        self.i += 1
        return v
    def expect(self, kind, v):
        t = self.next()
        if t != (kind, v):
            raise ValueError("expected " + str(v))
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
            elif t == ("cmd", "cdot") or t == ("cmd", "times"):
                self.next()
                n = ("bin", "*", n, self.factor())
            elif t[0] in ("number", "name") or (t[0] == "op" and t[1] == "(") or t == ("cmd", "left") or (t[0] == "cmd" and t[1] in ("frac", "sqrt", "pi") + tuple(GREEK_NAMES)):
                n = ("bin", "*", n, self.factor())
            else:
                return n
    def factor(self):
        n = self.unary()
        if self.peek() == ("op", "^"):
            self.next()
            if self.peek() == ("op", "{"):
                self.next()
                e = self.expr()
                self.expect("op", "}")
            else:
                e = self.unary()
            n = ("bin", "^", n, e)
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
            self.expect("op", ")")
            return n
        if t == ("cmd", "left"):
            self.next()
            self.expect("op", "(")
            n = self.expr()
            self.expect("op", ")")
            self.expect("cmd", "right")
            self.expect("op", ")")
            return n
        if t[0] == "cmd":
            self.next()
            cmd = t[1]
            if cmd == "frac":
                self.expect("op", "{")
                a = self.expr()
                self.expect("op", "}")
                self.expect("op", "{")
                b = self.expr()
                self.expect("op", "}")
                return ("bin", "/", a, b)
            if cmd == "sqrt":
                self.expect("op", "{")
                a = self.expr()
                self.expect("op", "}")
                return ("call", "sqrt", a)
            if cmd in ("sin", "cos", "tan", "asin", "acos", "atan", "log", "ln", "exp", "abs"):
                if self.peek() == ("cmd", "left"):
                    self.next()
                    self.expect("op", "(")
                    a = self.expr()
                    self.expect("op", ")")
                    self.expect("cmd", "right")
                    self.expect("op", ")")
                elif self.peek() == ("op", "("):
                    self.next()
                    a = self.expr()
                    self.expect("op", ")")
                else:
                    a = self.unary()
                return ("call", cmd, a)
            if cmd == "log10":
                a = self.unary()
                return ("call", "log10", a)
            if cmd == "pi":
                return ("const", "pi")
            if cmd in GREEK_NAMES:
                return ("const", cmd)
            raise ValueError("unknown latex command " + cmd)
        if t[0] == "name":
            self.next()
            name = t[1]
            if self.peek() == ("op", "_"):
                self.next()
                self.expect("op", "{")
                sub = self.expr()
                self.expect("op", "}")
                if sub[0] == "num":
                    name = name + "_" + fmt_num(sub[1])
                elif sub[0] in ("var", "const"):
                    name = name + "_" + sub[1]
                else:
                    name = name + "_" + tstr(sub)
                return ("var", name)
            if self.peek() == ("op", "("):
                if name not in FUNCS:
                    raise ValueError("unknown function " + name)
                self.next()
                a = self.expr()
                self.expect("op", ")")
                return ("call", name, a)
            if name in CONSTS:
                return ("const", name)
            return ("var", name)
        raise ValueError("unexpected token")
def parse_latex(s):
    p = LP(latex_tokens(s))
    n = p.expr()
    if p.peek()[0] != "end":
        raise ValueError("trailing input")
    return n
print(latex(parse("x^2 + 2*x + 1")))

