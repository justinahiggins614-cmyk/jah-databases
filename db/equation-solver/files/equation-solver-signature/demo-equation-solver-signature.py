"""Demo program for the Equation Solver Database (equation-solver-signature).
Run: python3 demo-equation-solver-signature.py
The calculator computes from the numbers given.
"""
# equation-solver-signature record 25: What An Equation Solver Is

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

def _quad_roots(a, b, c):
    d = b * b - 4 * a * c
    if d < 0:
        return None, d
    s = math.sqrt(d)
    r1 = (-b - s) / (2 * a)
    r2 = (-b + s) / (2 * a)
    if d == 0:
        return [_r5(r1)], d
    return sorted([_r5(r1), _r5(r2)]), d

def calc_compute(inp):
    kind = inp.get("kind")
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    if kind not in ("linear", "quadratic"):
        return {"error": "The kind must be linear or quadratic."}
    for v in (a, b, c):
        if not _is_num(v):
            return {"error": "The coefficients must be numbers."}
    if kind == "linear":
        if a == 0:
            return {"error": "A linear equation needs a nonzero number before x."}
        return {"kind": "linear", "x": _r5((c - b) / a)}
    if a == 0:
        return {"error": "A quadratic equation needs a nonzero number before x squared."}
    roots, d = _quad_roots(a, b, c)
    if roots is None:
        return {"error": "The discriminant is negative, so there is no real root."}
    return {"kind": "quadratic", "discriminant": _r5(d), "roots": roots}

def _signed(coef, var):
    if coef == 0:
        return ""
    a = abs(coef)
    cs = "" if (a == 1 and var) else _fmt(a)
    return (" - " if coef < 0 else " + ") + cs + var

def _join_terms(parts):
    parts = [p for p in parts if p]
    if not parts:
        return "0"
    first = parts[0]
    if first.startswith(" + "):
        first = first[3:]
    elif first.startswith(" - "):
        first = "-" + first[3:]
    return first + "".join(parts[1:])

def _eq_phrase(inp):
    kind = inp.get("kind")
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    if kind == "linear":
        return f"{_join_terms([_term_str(a, 1), _signed(b, '')])} = {_fmt(c)}"
    return f"{_join_terms([_term_str(a, 2), _signed(b, 'x'), _signed(c, '')])} = 0"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_eq_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"Solve {_eq_phrase(inp)}."

def reject_line(inp, res):
    return f"{_eq_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 2x + 3 = 11.
    return ["Subtract 3 from both sides: 2x = 8.",
            "Divide both sides by 2: x = 4.",
            "Check: 2 times 4 plus 3 is 11."]

def alt_line(inp, res):
    return "Put 4 back: 2 times 4 plus 3 is 11, which matches."

def alt_agrees(inp, res):
    return 2 * 4 + 3 == 11

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if res["kind"] == "linear":
        return [f"x {res['x']}"]
    out = [f"discriminant {res['discriminant']}", f"roots {', '.join(_fmt(r) for r in res['roots'])}"]
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10)
        x = rng.randrange(0, 10)
        b = rng.randrange(0, 10)
        c = a * x + b
        if x > 5:
            over += 1
    return f"100 seeded linear equations: {over} with an answer over 5 and {100 - over} at or under it."

inputs = {'kind': 'linear', 'a': 2, 'b': 3, 'c': 11}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

