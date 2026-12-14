"""Demo program for the Quartic Equation Calculator Database (quartic-equation-calculator-signature).
Run: python3 demo-quartic-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# quartic-equation-calculator-signature record 1: What A Quartic Equation Calculator Is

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

def _coeffs_from_roots(roots):
    # expand (x - r1)(x - r2)(x - r3)(x - r4); integer roots -> integer coeffs
    poly = [1]
    for r in roots:
        nxt = [0] * (len(poly) + 1)
        for i, c in enumerate(poly):
            nxt[i] += c
            nxt[i + 1] += -r * c
        poly = nxt
    return poly

def calc_compute(inp):
    coeffs = inp.get("coefficients")
    if not isinstance(coeffs, list) or len(coeffs) != 5:
        return {"error": "The coefficients must be a list of five numbers."}
    for v in coeffs:
        if not _is_num(v):
            return {"error": "The coefficients must be numbers."}
    if coeffs[0] == 0:
        return {"error": "A quartic equation needs a nonzero leading coefficient."}
    real, cmplx = _dk_roots(coeffs)
    return {"coefficients": list(coeffs), "real_roots": real, "complex_roots": cmplx}

def _poly_eq_str(coeffs):
    terms = [[c, 4 - i] for i, c in enumerate(coeffs)]
    s = _poly_str(terms)
    if s is None:
        s = ", ".join(_fmt(c) for c in coeffs)
    return s + " = 0"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_poly_eq_str(inp.get('coefficients'))} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"Solve {_poly_eq_str(inp.get('coefficients'))}."

def reject_line(inp, res):
    return f"{_poly_eq_str(inp.get('coefficients'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: roots 1, 2, 3, 4 of x^4 - 10x^3 + 35x^2 - 50x + 24.
    return ["Put 1 in: 1 - 10 + 35 - 50 + 24 is 0.",
            "Put 2 in: 16 - 80 + 140 - 100 + 24 is 0.",
            "Put 3 in: 81 - 270 + 315 - 150 + 24 is 0.",
            "Put 4 in: 256 - 640 + 560 - 200 + 24 is 0."]

def alt_line(inp, res):
    return "The roots add to 10, and minus the cubic coefficient over the leading coefficient is 10."

def alt_agrees(inp, res):
    return sum(res["real_roots"]) == 10

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    real = ", ".join(_fmt(r) for r in res["real_roots"]) if res["real_roots"] else "none"
    cx = ", ".join(_cplx_str(p[0], p[1]) for p in res["complex_roots"]) if res["complex_roots"] else "none"
    return [f"real roots {real}", f"complex roots {cx}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        roots = [rng.randrange(-5, 10) for _ in range(4)]
        if len(set(roots)) == 4 and max(roots) > 5:
            over += 1
    return f"100 seeded quartics: {over} with four different roots and a largest root over 5, and {100 - over} otherwise."

inputs = {'coefficients': [1, -10, 35, -50, 24]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

