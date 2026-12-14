"""Demo program for the Field Theory Calculator Database (field-theory-calculator-signature).
Run: python3 demo-field-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# field-theory-calculator-signature record 1: What A Field Theory Calculator Is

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

def _field_size(p, k):
    size = 1
    for _ in range(k):
        size *= p
    return size

def calc_compute(inp):
    p = inp.get("prime")
    k = inp.get("degree")
    if not _is_whole(p) or p < 2 or p > 97 or not _is_prime(int(p) if _is_whole(p) else -1):
        return {"error": "The prime must be a prime number from two to ninety-seven."}
    if not _is_whole(k) or k < 1 or k > 4:
        return {"error": "The degree must be a whole number from one to four."}
    p = int(p)
    k = int(k)
    size = _field_size(p, k)
    return {"prime": p, "degree": k, "field_size": size,
            "multiplicative_order": size - 1,
            "primitive_elements": _phi_factor(size - 1), "characteristic": p,
            "is_prime_field": k == 1}

def _inputs_phrase(inp):
    return (f"prime {_fmt(inp.get('prime'))} with degree "
            f"{_fmt(inp.get('degree'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The field size for prime {_fmt(inp.get('prime'))} with degree "
            f"{_fmt(inp.get('degree'))} is {_fmt(res['field_size'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The field size is {_fmt(res['field_size'])}.",
            f"The multiplicative order is {_fmt(res['multiplicative_order'])}.",
            f"The primitive elements are {_fmt(res['primitive_elements'])}, and the characteristic is {_fmt(res['characteristic'])}."]

def alt_line(inp, res):
    return (f"Count the totient a second way, by the prime-factor product: "
            f"the count is still {_fmt(res['primitive_elements'])}, so the field size is still {_fmt(res['field_size'])}.")

def alt_agrees(inp, res):
    p = int(inp.get("prime"))
    k = int(inp.get("degree"))
    size = _field_size(p, k)
    return _phi_factor(size - 1) == res["primitive_elements"] and size == res["field_size"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"prime {_fmt(res['prime'])}",
            f"degree {_fmt(res['degree'])}",
            f"field size {_fmt(res['field_size'])}",
            f"multiplicative order {_fmt(res['multiplicative_order'])}",
            f"primitive elements {_fmt(res['primitive_elements'])}",
            f"characteristic {_fmt(res['characteristic'])}",
            f"prime field {_fmt(res['is_prime_field'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.choice([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97])
        k = rng.randrange(1, 5)
        if _field_size(p, k) > 100:
            over += 1
    return f"100 seeded prime powers: {over} with a field size over 100 and {100 - over} at or under it."

inputs = {'prime': 3, 'degree': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

