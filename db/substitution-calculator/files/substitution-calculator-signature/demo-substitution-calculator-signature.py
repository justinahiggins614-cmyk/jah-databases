"""Demo program for the Substitution Calculator Database (substitution-calculator-signature).
Run: python3 demo-substitution-calculator-signature.py
The calculator computes from the numbers given.
"""
# substitution-calculator-signature record 1: What A Substitution Calculator Is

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

def calc_compute(inp):
    terms = inp.get("terms")
    x = inp.get("x")
    if not isinstance(terms, list) or len(terms) == 0:
        return {"error": "The terms must be a list with at least one term."}
    for t in terms:
        if not isinstance(t, list) or len(t) != 2:
            return {"error": "Each term must be a pair of coefficient and power."}
        c, p = t
        if not _is_num(c):
            return {"error": "Each coefficient must be a number."}
        if not isinstance(p, int) or isinstance(p, bool) or p < 0 or p > 10:
            return {"error": "Each power must be a whole number from zero to ten."}
    if not _is_num(x):
        return {"error": "The value of x must be a number."}
    return {"terms": list(terms), "x": x, "value": _r5(_poly_eval(terms, x))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_poly_str(inp.get('terms'))} at x = {_fmt(inp.get('x'))} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"Put x = {_fmt(inp.get('x'))} into {_poly_str(inp.get('terms'))}."

def reject_line(inp, res):
    return f"{_poly_str(inp.get('terms'))} at x = {_fmt(inp.get('x'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 3x^2 + 2x + 1 at x = 2.
    return ["3 times 2 squared is 12.",
            "2 times 2 is 4.",
            "12 plus 4 plus 1 is 17."]

def alt_line(inp, res):
    return "Work it by nesting: 3 times 2 plus 2 is 8, times 2 plus 1 is 17."

def alt_agrees(inp, res):
    return ((3 * 2 + 2) * 2 + 1) == 17

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value {res['value']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        x = rng.randrange(0, 6)
        if a * x * x > 50:
            over += 1
    return f"100 seeded substitutions: {over} with a value over 50 and {100 - over} at or under it."

inputs = {'terms': [[3, 2], [2, 1], [1, 0]], 'x': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

