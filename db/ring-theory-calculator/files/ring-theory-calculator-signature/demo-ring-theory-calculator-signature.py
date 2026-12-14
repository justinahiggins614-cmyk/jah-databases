"""Demo program for the Ring Theory Calculator Database (ring-theory-calculator-signature).
Run: python3 demo-ring-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# ring-theory-calculator-signature record 1: What A Ring Theory Calculator Is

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

def _product_loop(n, a, b):
    # Same product by repeated addition: the second way.
    total = 0
    for _ in range(b):
        total = (total + a) % n
    return total

def calc_compute(inp):
    n = inp.get("modulus")
    a = inp.get("a")
    b = inp.get("b")
    if not _is_whole(n) or n < 2 or n > 100:
        return {"error": "The modulus must be a whole number from two to one hundred."}
    if not _is_whole(a) or a < 0 or a >= n:
        return {"error": "The first residue must be a whole number from zero to one less than the modulus."}
    if not _is_whole(b) or b < 0 or b >= n:
        return {"error": "The second residue must be a whole number from zero to one less than the modulus."}
    n = int(n)
    a = int(a)
    b = int(b)
    return {"modulus": n, "a": a, "b": b, "ring_sum": (a + b) % n,
            "ring_product": (a * b) % n, "ring_difference": (a - b) % n,
            "units": _phi(n), "a_is_unit": math.gcd(a, n) == 1,
            "is_field": _is_prime(n)}

def _inputs_phrase(inp):
    return (f"modulus {_fmt(inp.get('modulus'))} with residues "
            f"{_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The sum of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} modulo "
            f"{_fmt(inp.get('modulus'))} is {_fmt(res['ring_sum'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sum is {_fmt(res['ring_sum'])}.",
            f"The product is {_fmt(res['ring_product'])}.",
            f"The difference is {_fmt(res['ring_difference'])}, and the units are {_fmt(res['units'])}."]

def alt_line(inp, res):
    return (f"Add the first residue to itself as many times as the second "
            f"residue says: the total is still {_fmt(res['ring_product'])}.")

def alt_agrees(inp, res):
    return _product_loop(int(inp.get("modulus")), int(inp.get("a")), int(inp.get("b"))) == res["ring_product"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"modulus {_fmt(res['modulus'])}",
            f"first residue {_fmt(res['a'])}",
            f"second residue {_fmt(res['b'])}",
            f"ring sum {_fmt(res['ring_sum'])}",
            f"ring product {_fmt(res['ring_product'])}",
            f"ring difference {_fmt(res['ring_difference'])}",
            f"units {_fmt(res['units'])}",
            f"first is unit {_fmt(res['a_is_unit'])}",
            f"field {_fmt(res['is_field'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 101)
        a = rng.randrange(0, n)
        if math.gcd(a, n) == 1:
            over += 1
    return f"100 seeded ring pairs: {over} with a first residue that is a unit and {100 - over} without one."

inputs = {'modulus': 12, 'a': 4, 'b': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

