"""Demo program for the Multinomial Calculator Database (multinomial-calculator-signature).
Run: python3 demo-multinomial-calculator-signature.py
The calculator computes from the numbers given.
"""
# multinomial-calculator-signature record 1: What A Multinomial Calculator Is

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

def _multinomial(n, parts):
    c = 1
    rem = n
    for k in parts:
        c *= math.comb(rem, k)
        rem -= k
    return c

def calc_compute(inp):
    n = inp.get("n")
    parts = inp.get("parts")
    if not isinstance(n, int) or isinstance(n, bool) or n < 0:
        return {"error": "The total must be a whole number that is not negative."}
    if not isinstance(parts, list) or len(parts) == 0:
        return {"error": "The parts must be a list with at least one part."}
    for k in parts:
        if not isinstance(k, int) or isinstance(k, bool) or k < 0:
            return {"error": "Each part must be a whole number that is not negative."}
    if sum(parts) != n:
        return {"error": "The parts must add up to the total."}
    coef = _multinomial(n, parts)
    res = {"n": n, "parts": list(parts), "coefficient": coef}
    probs = inp.get("probs")
    if probs is not None:
        if not isinstance(probs, list) or len(probs) != len(parts):
            return {"error": "The probabilities must be a list as long as the parts."}
        for p in probs:
            if not _is_num(p) or p < 0 or p > 1:
                return {"error": "Each probability must be a number from zero to one."}
        if abs(sum(probs) - 1) > 0.000000001:
            return {"error": "The probabilities must add up to one."}
        prob = float(coef)
        for k, p in zip(parts, probs):
            prob *= p ** k
        res["probability"] = _r5(prob)
    return res

def _inputs_phrase(inp):
    ps = ", ".join(str(k) for k in inp.get("parts"))
    s = f"multinomial with total {inp.get('n')} and parts {ps}"
    if inp.get("probs") is not None:
        qs = ", ".join(_fmt(p) for p in inp.get("probs"))
        s += f" and probabilities {qs}"
    return s

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    ps = ", ".join(str(k) for k in inp.get("parts"))
    if inp.get("probs") is not None:
        return f"multinomial {inp.get('n')} with parts {ps} has probability {res['probability']}."
    return f"multinomial {inp.get('n')} with parts {ps} is {res['coefficient']}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("n")
    parts = inp.get("parts")
    lines = [f"{n}! is {math.factorial(n)}."]
    rem = n
    for k in parts:
        lines.append(f"Choose {k} from {rem}: {math.comb(rem, k)}.")
        rem -= k
    lines.append(f"The product of the choices is {res['coefficient']}.")
    return lines

def alt_line(inp, res):
    n = inp.get("n")
    parts = inp.get("parts")
    den = 1
    for k in parts:
        den *= math.factorial(k)
    return (f"Work it by factorials: {n}! is {math.factorial(n)}, the factorials of the parts "
            f"multiply to {den}, and {math.factorial(n)} over {den} is {res['coefficient']}.")

def alt_agrees(inp, res):
    n = inp.get("n")
    parts = inp.get("parts")
    den = 1
    for k in parts:
        den *= math.factorial(k)
    return math.factorial(n) // den == res["coefficient"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = [f"coefficient {res['coefficient']}"]
    if "probability" in res:
        out.append(f"probability {res['probability']}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 13)
        k = rng.randrange(1, n)
        if math.comb(n, k) > 100:
            over += 1
    return f"100 seeded multinomials: {over} with a coefficient over 100 and {100 - over} at or under it."

inputs = {'n': 6, 'parts': [2, 4]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

