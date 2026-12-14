from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

import re
GREEK_U = {"alpha": "\u03b1", "beta": "\u03b2", "gamma": "\u03b3", "delta": "\u03b4", "epsilon": "\u03b5", "zeta": "\u03b6", "eta": "\u03b7", "theta": "\u03b8", "iota": "\u03b9", "kappa": "\u03ba", "lambda": "\u03bb", "mu": "\u03bc", "nu": "\u03bd", "xi": "\u03be", "pi": "\u03c0", "rho": "\u03c1", "sigma": "\u03c3", "tau": "\u03c4", "upsilon": "\u03c5", "phi": "\u03c6", "chi": "\u03c7", "psi": "\u03c8", "omega": "\u03c9"}
WORD_U = dict(GREEK_U)
WORD_U.update({"sqrt": "\u221a", "infinity": "\u221e", "sum": "\u2211", "product": "\u220f", "integral": "\u222b", "partial": "\u2202", "nabla": "\u2207", "not in": "\u2209", "subset": "\u2286", "union": "\u222a", "intersection": "\u2229", "and": "\u2227", "or": "\u2228", "not": "\u00ac", "forall": "\u2200", "exists": "\u2203", "in": "\u2208"})
SUP = {"0": "\u2070", "1": "\u00b9", "2": "\u00b2", "3": "\u00b3", "4": "\u2074", "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079", "-": "\u207b", "+": "\u207a", "n": "\u207f"}
SUB = {"0": "\u2080", "1": "\u2081", "2": "\u2082", "3": "\u2083", "4": "\u2084", "5": "\u2085", "6": "\u2086", "7": "\u2087", "8": "\u2088", "9": "\u2089", "a": "\u2090", "e": "\u2091", "o": "\u2092", "x": "\u2093", "n": "\u2099", "i": "\u1d62", "j": "\u2c7c", "k": "\u2096", "h": "\u2095", "m": "\u2098", "p": "\u209a", "r": "\u1d63", "s": "\u209b", "t": "\u209c", "u": "\u1d64", "v": "\u1d65", "+": "\u208a", "-": "\u208b"}
SUP_REV = {v: k for k, v in SUP.items()}
SUB_REV = {v: k for k, v in SUB.items()}
WORD_REV = {v: k for k, v in WORD_U.items()}
VULG = {"1/2": "\u00bd", "1/3": "\u2153", "2/3": "\u2154", "1/4": "\u00bc", "3/4": "\u00be", "1/5": "\u2155", "2/5": "\u2156", "3/5": "\u2157", "4/5": "\u2158", "1/6": "\u2159", "5/6": "\u215a", "1/8": "\u215b", "3/8": "\u215c", "5/8": "\u215d", "7/8": "\u215e"}
VULG_REV = {v: k for k, v in VULG.items()}
def to_unicode(s):
    def sup_repl(m):
        inner = m.group(1) if m.group(1) is not None else m.group(2)
        return "".join(SUP.get(c, c) for c in inner)
    s = re.sub(r"\^\{([^}]*)\}|\^([0-9A-Za-z+-]+)", sup_repl, s)
    def sub_repl(m):
        inner = m.group(1) if m.group(1) is not None else m.group(2)
        return "".join(SUB.get(c, c) for c in inner)
    s = re.sub(r"_\{([^}]*)\}|_([0-9A-Za-z+-]+)", sub_repl, s)
    for w, u in sorted(WORD_U.items(), key=lambda kv: -len(kv[0])):
        s = re.sub(r"(?<![A-Za-z])" + re.escape(w) + r"(?![A-Za-z])", u, s)
    for a, b in [(">=", "\u2265"), ("<=", "\u2264"), ("!=", "\u2260"), ("->", "\u2192"), ("<-", "\u2190"), ("=>", "\u21d2"), ("+-", "\u00b1"), ("-+", "\u2213")]:
        s = s.replace(a, b)
    s = s.replace("*", "\u00d7")
    return s
def from_unicode(s):
    out = []
    in_sup = False
    in_sub = False
    for ch in s:
        if ch in SUP_REV:
            if not in_sup:
                out.append("^")
                in_sup = True
            in_sub = False
            out.append(SUP_REV[ch])
            continue
        if ch in SUB_REV:
            if not in_sub:
                out.append("_")
                in_sub = True
            in_sup = False
            out.append(SUB_REV[ch])
            continue
        in_sup = False
        in_sub = False
        if ch in VULG_REV:
            out.append(VULG_REV[ch])
            continue
        if ch == "\u2044":
            out.append("/")
            continue
        if ch == "\u00d7":
            out.append("*")
            continue
        if ch == "\u2265":
            out.append(">=")
            continue
        if ch == "\u2264":
            out.append("<=")
            continue
        if ch == "\u2260":
            out.append("!=")
            continue
        if ch == "\u2192":
            out.append("->")
            continue
        if ch == "\u2190":
            out.append("<-")
            continue
        if ch == "\u21d2":
            out.append("=>")
            continue
        if ch == "\u00b1":
            out.append("+-")
            continue
        if ch == "\u2213":
            out.append("-+")
            continue
        if ch in WORD_REV:
            out.append(WORD_REV[ch])
            continue
        out.append(ch)
    return "".join(out)
def unicode_fraction(s):
    def repl(m):
        key = m.group(1) + "/" + m.group(2)
        return VULG.get(key, m.group(1) + "\u2044" + m.group(2))
    return re.sub(r"(\d+)/(\d+)", repl, s)
print(to_unicode('alpha + beta * pi'))

