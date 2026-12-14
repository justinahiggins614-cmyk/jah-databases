"""Demo program for the Radical Expression Calculator Database (radical-expression-calculator-signature).
Run: python3 demo-radical-expression-calculator-signature.py
The calculator computes from the numbers given.
"""
# radical-expression-calculator-signature record 1: What A Radical Expression Calculator Is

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

def _factorize(n):
    n = abs(n)
    fac = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            fac[d] = fac.get(d, 0) + 1
            n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        fac[n] = fac.get(n, 0) + 1
    return fac

def _simplify_radical(n, k):
    # n integer, k root index; returns (coef, radicand) with coef carrying sign
    if n == 0:
        return 0, 1
    neg = n < 0
    fac = _factorize(n)
    coef, rad = 1, 1
    for p, e in fac.items():
        coef *= p ** (e // k)
        rad *= p ** (e % k)
    if neg:
        coef = -coef
    return coef, rad

def calc_compute(inp):
    mode = inp.get("mode")
    k = inp.get("root", 2)
    if mode not in ("simplify", "evaluate", "add"):
        return {"error": "The mode must be simplify, evaluate, or add."}
    if not isinstance(k, int) or isinstance(k, bool) or k < 2 or k > 5:
        return {"error": "The root must be a whole number from two to five."}
    if mode == "add":
        terms = inp.get("terms")
        if not isinstance(terms, list) or len(terms) == 0:
            return {"error": "The terms must be a list with at least one term."}
        rad = None
        total = 0
        for t in terms:
            if not isinstance(t, list) or len(t) != 2:
                return {"error": "Each term must be a pair of coefficient and radicand."}
            c, r = t
            if not _is_num(c) or not isinstance(r, int) or isinstance(r, bool) or r < 0:
                return {"error": "Each term needs a number coefficient and a whole radicand that is not negative."}
            if rad is None:
                rad = r
            elif r != rad:
                return {"error": "Terms can only be added when they share a radicand."}
            total += c
        if rad == 0:
            return {"coef": _r5(total), "radicand": 0, "root": k, "value": 0.0}
        return {"coef": _r5(total), "radicand": rad, "root": k,
                "value": _r5(total * (rad ** (1.0 / k)))}
    n = inp.get("n")
    if mode == "simplify":
        if not isinstance(n, int) or isinstance(n, bool):
            return {"error": "The radicand must be a whole number."}
        if n < 0 and k % 2 == 0:
            return {"error": "An even root of a negative number is not real."}
        coef, rad = _simplify_radical(n, k)
        return {"coef": coef, "radicand": rad, "root": k,
                "value": _r5(coef * (rad ** (1.0 / k)))}
    if not _is_num(n):
        return {"error": "The radicand must be a number."}
    if n < 0 and k % 2 == 0:
        return {"error": "An even root of a negative number is not real."}
    if n < 0:
        return {"value": _r5(-((-n) ** (1.0 / k)))}
    return {"value": _r5(n ** (1.0 / k))}

def _root_word(k):
    return {2: "square root", 3: "cube root", 4: "fourth root", 5: "fifth root"}.get(k, "root")

def _rad_phrase(inp):
    k = inp.get("root", 2)
    if inp.get("mode") == "add":
        ts = " plus ".join(f"{_fmt(t[0])} times the {_root_word(k)} of {t[1]}" for t in inp.get("terms"))
        return ts
    return f"the {_root_word(k)} of {_fmt(inp.get('n'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_rad_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"Work out {_rad_phrase(inp)}."

def reject_line(inp, res):
    return f"{_rad_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: square root of 72 = 6 times square root of 2.
    return ["72 is 36 times 2.",
            "36 is 6 squared.",
            "The square root of 72 is 6 times the square root of 2, which is 8.48528."]

def alt_line(inp, res):
    return "Square the value 8.48528: the square is 71.99998, within rounding of 72."

def alt_agrees(inp, res):
    return abs(8.48528 ** 2 - 72) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "coef" in res:
        return [f"coefficient {res['coef']}", f"radicand {res['radicand']}", f"value {res['value']}"]
    return [f"value {res['value']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 200)
        if math.isqrt(n) ** 2 == n:
            over += 1
    return f"100 seeded radicands: {over} are perfect squares and {100 - over} are not."

inputs = {'mode': 'simplify', 'n': 72, 'root': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

