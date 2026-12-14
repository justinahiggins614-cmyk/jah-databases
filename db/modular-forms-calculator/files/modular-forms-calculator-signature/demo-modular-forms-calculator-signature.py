"""Demo program for the Modular Forms Calculator Database (modular-forms-calculator-signature).
Run: python3 demo-modular-forms-calculator-signature.py
The calculator computes from the numbers given.
"""
# modular-forms-calculator-signature record 1: What A Modular Forms Calculator Is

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
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _phi(n):
    # Count of numbers from one to n that share no common divisor with n.
    c = 0
    for i in range(1, n + 1):
        if math.gcd(i, n) == 1:
            c += 1
    return c

def _phi_factor(n):
    # Same count, by the prime-factor product formula (a second route).
    if n <= 0:
        return 0
    m = n
    result = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result -= result // p
        p += 1 if p == 2 else 2
    if m > 1:
        result -= result // m
    return result

def _is_prime(n):
    if not _is_whole(n) or n < 2:
        return False
    n = int(n)
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True

def _divisor_count(n):
    c = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            c += 1 if d * d == n else 2
        d += 1
    return c

def _dim_mod(k):
    q = k // 12
    return q + 1 if k % 12 != 2 else q

def _dim_cusp(k):
    return _dim_mod(k) - 1 if k >= 4 else 0

def _dim_eis(k):
    return 1 if (k == 0 or k >= 4) else 0

def calc_compute(inp):
    k = inp.get("weight")
    if not _is_whole(k) or k < 0 or k > 120 or int(k) % 2 != 0:
        return {"error": "The weight must be an even whole number from zero to one hundred twenty."}
    k = int(k)
    dm = _dim_mod(k)
    ds = _dim_cusp(k)
    de = _dim_eis(k)
    return {"weight": k, "modular_dimension": dm, "cusp_dimension": ds,
            "eisenstein_dimension": de, "total_check": ds + de,
            "twelfths": k // 12}

def _inputs_phrase(inp):
    return f"weight {_fmt(inp.get('weight'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The modular dimension at weight {_fmt(inp.get('weight'))} is "
            f"{_fmt(res['modular_dimension'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The cusp dimension is {_fmt(res['cusp_dimension'])}.",
            f"The Eisenstein dimension is {_fmt(res['eisenstein_dimension'])}.",
            f"The two parts add to {_fmt(res['total_check'])}, which is the modular dimension of {_fmt(res['modular_dimension'])}."]

def alt_line(inp, res):
    return (f"Count the parts instead of the whole: the cusp forms plus the "
            f"Eisenstein part give the same dimension of {_fmt(res['modular_dimension'])}.")

def alt_agrees(inp, res):
    k = int(inp.get("weight"))
    return _dim_cusp(k) + _dim_eis(k) == res["modular_dimension"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"weight {_fmt(res['weight'])}",
            f"modular dimension {_fmt(res['modular_dimension'])}",
            f"cusp dimension {_fmt(res['cusp_dimension'])}",
            f"eisenstein dimension {_fmt(res['eisenstein_dimension'])}",
            f"total check {_fmt(res['total_check'])}",
            f"twelfths {_fmt(res['twelfths'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(0, 61) * 2
        if _dim_mod(k) > 5:
            over += 1
    return f"100 seeded weights: {over} with a modular dimension over 5 and {100 - over} at or under it."

inputs = {'weight': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

