"""Demo program for the Galois Theory Calculator Database (galois-theory-calculator-signature).
Run: python3 demo-galois-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# galois-theory-calculator-signature record 1: What A Galois Theory Calculator Is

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

def _group_label(n, order):
    if n == 2:
        return "cyclic group of order 2"
    if n == 3:
        return "symmetric group of order 6"
    if n == 4:
        return "dihedral group of order 8"
    if _is_prime(n):
        return f"frobenius group of order {order}"
    return f"a group of order {order}"

def calc_compute(inp):
    n = inp.get("degree")
    if not _is_whole(n) or n < 2 or n > 12:
        return {"error": "The degree must be a whole number from two to twelve."}
    n = int(n)
    phi = _phi(n)
    order = n * phi
    return {"degree": n, "galois_order": order, "roots": n,
            "real_roots": 1 if n % 2 == 1 else 2, "euler_phi": phi,
            "is_abelian": n <= 2, "group_label": _group_label(n, order)}

def _inputs_phrase(inp):
    return f"degree {_fmt(inp.get('degree'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Galois order at degree {_fmt(inp.get('degree'))} is "
            f"{_fmt(res['galois_order'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The roots are {_fmt(res['roots'])}, of which {_fmt(res['real_roots'])} are real.",
            f"The Euler phi is {_fmt(res['euler_phi'])}.",
            f"The Galois order is {_fmt(res['galois_order'])}, and the group is {_fmt(res['group_label'])}."]

def alt_line(inp, res):
    return (f"Count the totient a second way, by the prime-factor product: "
            f"the count is still {_fmt(res['euler_phi'])}, so the order is still {_fmt(res['galois_order'])}.")

def alt_agrees(inp, res):
    n = int(inp.get("degree"))
    return _phi_factor(n) == res["euler_phi"] and n * _phi_factor(n) == res["galois_order"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"degree {_fmt(res['degree'])}",
            f"galois order {_fmt(res['galois_order'])}",
            f"roots {_fmt(res['roots'])}",
            f"real roots {_fmt(res['real_roots'])}",
            f"euler phi {_fmt(res['euler_phi'])}",
            f"abelian {_fmt(res['is_abelian'])}",
            f"group {_fmt(res['group_label'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 13)
        if n * _phi(n) > 20:
            over += 1
    return f"100 seeded degrees: {over} with a Galois order over 20 and {100 - over} at or under it."

inputs = {'degree': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

