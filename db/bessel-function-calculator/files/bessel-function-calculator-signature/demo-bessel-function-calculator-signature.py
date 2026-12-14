"""Demo program for the Bessel Function Calculator Database (bessel-function-calculator-signature).
Run: python3 demo-bessel-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# bessel-function-calculator-signature record 1: What A Bessel Function Calculator Is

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

def _bessel_j(n, x):
    half = x / 2.0
    half2 = half * half
    term = 1.0
    for i in range(1, n + 1):
        term = term * half / i
    total = term
    for k in range(80):
        term = -term * half2 / ((k + 1) * (k + n + 1))
        total = total + term
    return total

def _bessel_j_long(n, x):
    # Same series, twice as many terms: the second way to the same answer.
    half = x / 2.0
    half2 = half * half
    term = 1.0
    for i in range(1, n + 1):
        term = term * half / i
    total = term
    for k in range(160):
        term = -term * half2 / ((k + 1) * (k + n + 1))
        total = total + term
    return total

def calc_compute(inp):
    n = inp.get("order")
    x = inp.get("x")
    if not _is_whole(n) or n < 0 or n > 10:
        return {"error": "The order must be a whole number from zero to ten."}
    if not _is_num(x) or x < -20 or x > 20:
        return {"error": "The argument must be a number between minus twenty and twenty."}
    n = int(n)
    jn = _r5(_bessel_j(n, x))
    j0 = _r5(_bessel_j(0, x))
    j1 = _r5(_bessel_j(1, x))
    jn1 = _r5(_bessel_j(n + 1, x))
    return {"order": n, "x": x, "bessel_value": jn, "bessel_zero": j0,
            "bessel_one": j1, "bessel_next": jn1, "magnitude": _r5(abs(jn))}

def _inputs_phrase(inp):
    return f"order {_fmt(inp.get('order'))} at argument {_fmt(inp.get('x'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Bessel value of order {_fmt(inp.get('order'))} at argument "
            f"{_fmt(inp.get('x'))} is {_fmt(res['bessel_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The zero order value at this argument is {_fmt(res['bessel_zero'])}.",
            f"The first order value at this argument is {_fmt(res['bessel_one'])}.",
            f"The value of the given order is {_fmt(res['bessel_value'])}, and its magnitude is {_fmt(res['magnitude'])}."]

def alt_line(inp, res):
    return (f"Add the series again with twice as many terms: the terms shrink "
            f"to nothing, and the sum is still {_fmt(res['bessel_value'])}.")

def alt_agrees(inp, res):
    return _r5(_bessel_j_long(int(inp.get("order")), inp.get("x"))) == res["bessel_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"order {_fmt(res['order'])}",
            f"argument {_fmt(res['x'])}",
            f"bessel value {_fmt(res['bessel_value'])}",
            f"zero order value {_fmt(res['bessel_zero'])}",
            f"first order value {_fmt(res['bessel_one'])}",
            f"next order value {_fmt(res['bessel_next'])}",
            f"magnitude {_fmt(res['magnitude'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 11)
        x = rng.randrange(-200, 201) / 20.0
        if _r5(_bessel_j(n, x)) > 0.5:
            over += 1
    return f"100 seeded bessel values: {over} over 0.5 and {100 - over} at or under it."

inputs = {'order': 0, 'x': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

