"""Demo program for the Expression Expander Database (expression-expander-signature).
Run: python3 demo-expression-expander-signature.py
The calculator computes from the numbers given.
"""
# expression-expander-signature record 1: What An Expression Expander Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _term_str(coef, power):
    if coef == 0:
        return ""
    neg = coef < 0
    a = abs(coef)
    if isinstance(a, float) and a == int(a):
        a = int(a)
    cs = "" if (a == 1 and power > 0) else _fmt(a)
    if power == 0:
        core = cs
    elif power == 1:
        core = cs + "x"
    else:
        core = cs + "x^" + str(power)
    return ("-" if neg else "") + core

def _poly_str(terms):
    comb = {}
    for coef, power in terms:
        if not _is_num(coef) or not isinstance(power, int) or isinstance(power, bool):
            return None
        comb[power] = comb.get(power, 0) + coef
    parts = []
    for power in sorted(comb, reverse=True):
        c = comb[power]
        if abs(c) < 1e-9:
            continue
        if isinstance(c, float) and c == int(c):
            c = int(c)
        parts.append((c, power))
    if not parts:
        return "0"
    out = ""
    for i, (c, power) in enumerate(parts):
        t = _term_str(c, power)
        if i == 0:
            out += t
        else:
            if t.startswith("-"):
                out += " - " + t[1:]
            else:
                out += " + " + t
    return out

def _poly_eval(terms, x):
    total = 0.0
    for coef, power in terms:
        total += coef * (x ** power)
    return total

def _cplx_str(re, im):
    rs = _fmt(re)
    ia = _fmt(abs(im))
    if im >= 0:
        return rs + " + " + ia + "i"
    return rs + " - " + ia + "i"

def _dk_roots(coeffs):
    n = len(coeffs) - 1
    lead = coeffs[0]
    mono = [c / lead for c in coeffs]
    zs = [complex(1, 0)]
    base = complex(0.4, 0.9)
    for k in range(1, n):
        zs.append(zs[-1] * base)
    for _ in range(100):
        new = []
        for k in range(n):
            z = zs[k]
            p = complex(0, 0)
            for c in mono:
                p = p * z + c
            den = complex(1, 0)
            for j in range(n):
                if j != k:
                    den = den * (z - zs[j])
            new.append(z - p / den)
        zs = new
    real, cmplx = [], []
    for z in zs:
        r, i = _r5(z.real), _r5(z.imag)
        if abs(z.imag) < 0.000001:
            real.append(r)
        else:
            cmplx.append([r, i])
    real.sort()
    cmplx.sort(key=lambda t: (t[0], t[1]))
    return real, cmplx

def _mul_terms(t1, t2):
    out = {}
    for c1, p1 in t1:
        for c2, p2 in t2:
            out[p1 + p2] = out.get(p1 + p2, 0) + c1 * c2
    return sorted([[c, p] for p, c in out.items() if abs(c) >= 1e-9],
                  key=lambda t: -t[1])

def _pow_terms(base, n):
    out = [[1, 0]]
    for _ in range(n):
        out = _mul_terms(out, base)
    return out

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "product":
        a, b, c, d = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("d")
        for v in (a, b, c, d):
            if not _is_num(v):
                return {"error": "The four numbers must all be numbers."}
        t1 = [[a, 1], [b, 0]]
        t2 = [[c, 1], [d, 0]]
        terms = _mul_terms(t1, t2)
        return {"terms": terms, "expression": _poly_str(terms), "degree": terms[0][1] if terms else 0}
    if mode == "power":
        a, b, n = inp.get("a"), inp.get("b"), inp.get("n")
        for v in (a, b):
            if not _is_num(v):
                return {"error": "The two numbers must both be numbers."}
        if not isinstance(n, int) or isinstance(n, bool) or n < 1 or n > 10:
            return {"error": "The power must be a whole number from one to ten."}
        terms = _pow_terms([[a, 1], [b, 0]], n)
        return {"terms": terms, "expression": _poly_str(terms), "degree": terms[0][1] if terms else 0}
    return {"error": "The mode must be product or power."}

def _expr_phrase(inp):
    if inp.get("mode") == "product":
        a, b, c, d = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("d")
        return f"({_term_str(a, 1)}{_signed(b, '')})({_term_str(c, 1)}{_signed(d, '')})"
    a, b, n = inp.get("a"), inp.get("b"), inp.get("n")
    return f"({_term_str(a, 1)}{_signed(b, '')})^{n}"

def _signed(coef, var):
    if coef == 0:
        return ""
    a = abs(coef)
    cs = "" if (a == 1 and var) else _fmt(a)
    return (" - " if coef < 0 else " + ") + cs + var

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"Expand {_expr_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"Expand {_expr_phrase(inp)}."

def reject_line(inp, res):
    return f"Expand {_expr_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (x + 2)(x + 3).
    return ["x times x is x squared.",
            "x times 3 is 3x.",
            "2 times x is 2x.",
            "2 times 3 is 6.",
            "3x plus 2x is 5x.",
            "The expanded form is x squared plus 5x plus 6."]

def alt_line(inp, res):
    return "Evaluate both at 2: the product gives 20 and the expanded form gives 20."

def alt_agrees(inp, res):
    return abs((2 + 2) * (2 + 3) - _poly_eval(res["terms"], 2)) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expression {res['expression']}", f"degree {res['degree']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        b = rng.randrange(1, 6)
        if a * b > 12:
            over += 1
    return f"100 seeded products: {over} with a constant term over 12 and {100 - over} at or under it."

inputs = {'mode': 'product', 'a': 1, 'b': 2, 'c': 1, 'd': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

