"""Demo program for the Chebyshev Polynomial Calculator Database (chebyshev-polynomial-calculator-signature).
Run: python3 demo-chebyshev-polynomial-calculator-signature.py
The calculator computes from the numbers given.
"""
# chebyshev-polynomial-calculator-signature record 1: What A Chebyshev Polynomial Calculator Is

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

def _chebyshev_t(n, x):
    if n == 0:
        return 1.0
    t_prev = 1.0
    t_cur = x
    if n == 1:
        return t_cur
    for k in range(1, n):
        t_next = 2.0 * x * t_cur - t_prev
        t_prev, t_cur = t_cur, t_next
    return t_cur

def _chebyshev_t_sum(n, x):
    # Same value by the closed sum formula: the second way.
    if n == 0:
        return 1.0
    total = 0.0
    for k in range(n // 2 + 1):
        num = math.factorial(n - k - 1)
        den = math.factorial(k) * math.factorial(n - 2 * k)
        total += ((-1) ** k) * num / den * ((2.0 * x) ** (n - 2 * k))
    return (n / 2.0) * total

def calc_compute(inp):
    n = inp.get("order")
    x = inp.get("x")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The order must be a whole number from zero to twenty."}
    if not _is_num(x) or x < -1 or x > 1:
        return {"error": "The argument must be a number between minus one and one."}
    n = int(n)
    val = _r5(_chebyshev_t(n, x))
    return {"order": n, "x": x, "chebyshev_value": val, "chebyshev_zero": 1,
            "chebyshev_one": _r5(x), "chebyshev_next": _r5(_chebyshev_t(n + 1, x)),
            "magnitude": _r5(abs(val))}

def _inputs_phrase(inp):
    return f"order {_fmt(inp.get('order'))} at argument {_fmt(inp.get('x'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Chebyshev value of order {_fmt(inp.get('order'))} at argument "
            f"{_fmt(inp.get('x'))} is {_fmt(res['chebyshev_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The zero order value is {_fmt(res['chebyshev_zero'])}.",
            f"The first order value is {_fmt(res['chebyshev_one'])}.",
            f"The value of the given order is {_fmt(res['chebyshev_value'])}, and its magnitude is {_fmt(res['magnitude'])}."]

def alt_line(inp, res):
    return (f"Work the closed sum formula instead of the recurrence: the terms "
            f"add to the same value of {_fmt(res['chebyshev_value'])}.")

def alt_agrees(inp, res):
    return _r5(_chebyshev_t_sum(int(inp.get("order")), inp.get("x"))) == res["chebyshev_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"order {_fmt(res['order'])}",
            f"argument {_fmt(res['x'])}",
            f"chebyshev value {_fmt(res['chebyshev_value'])}",
            f"zero order value {_fmt(res['chebyshev_zero'])}",
            f"first order value {_fmt(res['chebyshev_one'])}",
            f"next order value {_fmt(res['chebyshev_next'])}",
            f"magnitude {_fmt(res['magnitude'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 21)
        x = rng.randrange(-100, 101) / 100.0
        if _r5(_chebyshev_t(n, x)) > 0:
            over += 1
    return f"100 seeded chebyshev values: {over} over 0 and {100 - over} at or under it."

inputs = {'order': 4, 'x': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

