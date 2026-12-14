"""Demo program for the Rational Expression Calculator Database (rational-expression-calculator-signature).
Run: python3 demo-rational-expression-calculator-signature.py
The calculator computes from the numbers given.
"""
# rational-expression-calculator-signature record 1: What A Rational Expression Calculator Is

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

def _trim(p):
    p = list(p)
    while p and p[0] == 0:
        p.pop(0)
    return p

def _pdivmod(p, d):
    p = [Fraction(x) for x in p]
    d = [Fraction(x) for x in d]
    if len(p) < len(d):
        return [Fraction(0)], p
    q = [Fraction(0)] * (len(p) - len(d) + 1)
    r = p[:]
    while len(r) >= len(d) and r:
        f = r[0] / d[0]
        k = len(r) - len(d)
        q[len(q) - 1 - k] = f
        for i in range(len(d)):
            r[i] = r[i] - f * d[i]
        r = _trim(r)
    return _trim(q) or [Fraction(0)], r

def _pgcd(a, b):
    a = _trim([Fraction(x) for x in a])
    b = _trim([Fraction(x) for x in b])
    if not a or not b:
        return [Fraction(1)]
    while b:
        _, r = _pdivmod(a, b)
        a, b = b, r
    lead = a[0]
    return [x / lead for x in a]

def _pdiv_exact(p, d):
    q, r = _pdivmod(p, d)
    assert not r
    return q

def _to_num(fr):
    if fr.denominator == 1:
        return fr.numerator
    return float(fr)

def _real_roots_deg2(coeffs):
    # real zeros of a degree 0..2 polynomial, highest first
    cs = _trim([Fraction(x) for x in coeffs])
    if len(cs) <= 1:
        return []
    if len(cs) == 2:
        return [_r5(-float(cs[1]) / float(cs[0]))]
    a, b, c = float(cs[0]), float(cs[1]), float(cs[2])
    d = b * b - 4 * a * c
    if d < 0:
        return []
    s = math.sqrt(d)
    if d == 0:
        return [_r5(-b / (2 * a))]
    return sorted([_r5((-b - s) / (2 * a)), _r5((-b + s) / (2 * a))])

def _terms_of(coeffs):
    return [[c, len(coeffs) - 1 - i] for i, c in enumerate(coeffs)]

def calc_compute(inp):
    mode = inp.get("mode")
    num = inp.get("num")
    den = inp.get("den")
    if mode not in ("evaluate", "simplify"):
        return {"error": "The mode must be evaluate or simplify."}
    for coeffs in (num, den):
        if not isinstance(coeffs, list) or not (1 <= len(coeffs) <= 4):
            return {"error": "The top and the bottom must each be a list of one to four numbers."}
        for v in coeffs:
            if not _is_num(v):
                return {"error": "The coefficients must be numbers."}
    if den[0] == 0 or all(v == 0 for v in den):
        return {"error": "The bottom must not be zero."}
    if all(v == 0 for v in num):
        return {"error": "The top must not be zero."}
    excluded = _real_roots_deg2(den)
    if mode == "simplify":
        g = _pgcd(num, den)
        if len(g) <= 1:
            n2 = [_to_num(Fraction(x)) for x in num]
            d2 = [_to_num(Fraction(x)) for x in den]
        else:
            n2 = [_to_num(x) for x in _pdiv_exact(num, g)]
            d2 = [_to_num(x) for x in _pdiv_exact(den, g)]
        return {"num": n2, "den": d2, "excluded": excluded,
                "expression": _poly_str(_terms_of(n2)) + " over " + _poly_str(_terms_of(d2))}
    x = inp.get("x")
    if not _is_num(x):
        return {"error": "The value of x must be a number."}
    nv = _poly_eval(_terms_of(num), x)
    dv = _poly_eval(_terms_of(den), x)
    if dv == 0:
        return {"error": "The bottom is zero at this x, so the value is undefined."}
    return {"num": list(num), "den": list(den), "value": _r5(nv / dv),
            "excluded": excluded, "num_at_x": _r5(nv), "den_at_x": _r5(dv)}

def _expr_phrase(inp):
    return f"{_poly_str(_terms_of(inp.get('num')))} over {_poly_str(_terms_of(inp.get('den')))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if inp.get("mode") == "simplify":
        return f"{_expr_phrase(inp)} simplifies to {', '.join(segments(res))}."
    return f"{_expr_phrase(inp)} at x = {_fmt(inp.get('x'))} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    if inp.get("mode") == "simplify":
        return f"Simplify {_expr_phrase(inp)}."
    return f"Evaluate {_expr_phrase(inp)} at x = {_fmt(inp.get('x'))}."

def reject_line(inp, res):
    if inp.get("mode") == "simplify":
        return f"{_expr_phrase(inp)} is rejected: {res['error']}"
    return f"{_expr_phrase(inp)} at x = {_fmt(inp.get('x'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (x^2 + 2x + 1)/(x + 1) at x = 2.
    return ["Top at 2: 4 + 4 + 1 is 9.",
            "Bottom at 2: 2 + 1 is 3.",
            "9 divided by 3 is 3."]

def alt_line(inp, res):
    return "Simplify first: the top over the bottom is x plus 1, and at 2 that is 3."

def alt_agrees(inp, res):
    # Simplify the textbook expression, then evaluate the simplified form at 2.
    g = _pgcd(inp["num"], inp["den"])
    n2 = [_to_num(x) for x in _pdiv_exact(inp["num"], g)]
    d2 = [_to_num(x) for x in _pdiv_exact(inp["den"], g)]
    v = _poly_eval(_terms_of(n2), 2) / _poly_eval(_terms_of(d2), 2)
    return abs(v - res["value"]) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "value" in res:
        return [f"value {res['value']}", f"top at x {res['num_at_x']}", f"bottom at x {res['den_at_x']}"]
    ex = ", ".join(_fmt(v) for v in res["excluded"]) if res["excluded"] else "none"
    return [f"top {res['expression'].split(' over ')[0]}",
            f"bottom {res['expression'].split(' over ')[1]}",
            f"excluded {ex}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        b = rng.randrange(0, 6)
        x = rng.randrange(0, 6)
        if (a * x + b) / (x + 1) > 3:
            over += 1
    return f"100 seeded rational values: {over} over 3 and {100 - over} at or under it."

inputs = {'mode': 'evaluate', 'num': [1, 2, 1], 'den': [1, 1], 'x': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

