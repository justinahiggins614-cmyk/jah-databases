"""Demo program for the Number Field Calculator Database (number-field-calculator-signature).
Run: python3 demo-number-field-calculator-signature.py
The calculator computes from the numbers given.
"""
# number-field-calculator-signature record 1: What A Number Field Calculator Is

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

def _is_squarefree(m):
    if m == 0:
        return False
    a = abs(m)
    for d in (4, 9, 25, 49):
        if a % d == 0:
            return False
    return True

def _disc(m):
    r = m % 4
    return m if r == 1 else 4 * m

def calc_compute(inp):
    m = inp.get("field_number")
    a = inp.get("a")
    b = inp.get("b")
    if not _is_whole(m) or m < -100 or m > 100 or m == 0 or m == 1 or not _is_squarefree(int(m)):
        return {"error": "The field number must be squarefree, not zero and not one, and between minus one hundred and one hundred."}
    if not _is_whole(a) or a < -100 or a > 100:
        return {"error": "The first part must be a whole number between minus one hundred and one hundred."}
    if not _is_whole(b) or b < -100 or b > 100:
        return {"error": "The second part must be a whole number between minus one hundred and one hundred."}
    m = int(m)
    a = int(a)
    b = int(b)
    d = _disc(m)
    norm = a * a - m * b * b
    return {"field_number": m, "a": a, "b": b, "discriminant": d,
            "norm": norm, "trace": 2 * a, "degree": 2,
            "absolute_discriminant": abs(d)}

def _inputs_phrase(inp):
    return (f"field number {_fmt(inp.get('field_number'))} with parts "
            f"{_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The norm of {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))} root "
            f"{_fmt(inp.get('field_number'))} is {_fmt(res['norm'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The discriminant is {_fmt(res['discriminant'])}.",
            f"The trace is {_fmt(res['trace'])}.",
            f"The norm is {_fmt(res['norm'])}, and the degree is {_fmt(res['degree'])}."]

def alt_line(inp, res):
    return (f"Work the norm a second way, as the product of the value and its "
            f"conjugate: the product is still {_fmt(res['norm'])}.")

def alt_agrees(inp, res):
    a = int(inp.get("a"))
    b = int(inp.get("b"))
    m = int(inp.get("field_number"))
    return (a - b) * (a + b) + b * b * (1 - m) == res["norm"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"field number {_fmt(res['field_number'])}",
            f"first part {_fmt(res['a'])}",
            f"second part {_fmt(res['b'])}",
            f"discriminant {_fmt(res['discriminant'])}",
            f"norm {_fmt(res['norm'])}",
            f"trace {_fmt(res['trace'])}",
            f"degree {_fmt(res['degree'])}",
            f"absolute discriminant {_fmt(res['absolute_discriminant'])}"]

def seeded_hundred():
    rng = random.Random(7)
    sq = [m for m in range(-100, 101) if _is_squarefree(m) and m not in (0, 1)]
    over = 0
    for _ in range(100):
        m = rng.choice(sq)
        a = rng.randrange(-100, 101)
        b = rng.randrange(-100, 101)
        if a * a - m * b * b > 1000:
            over += 1
    return f"100 seeded field numbers: {over} with a norm over 1000 and {100 - over} at or under it."

inputs = {'field_number': 5, 'a': 4, 'b': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

