"""Demo program for the Hypergeometric Function Calculator Database (hypergeometric-function-calculator-signature).
Run: python3 demo-hypergeometric-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# hypergeometric-function-calculator-signature record 1: What A Hypergeometric Function Calculator Is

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

def _hyp2f1(a, b, c, z):
    term = 1.0
    total = 1.0
    used = 1
    for k in range(1000):
        term = term * (a + k) * (b + k) / (c + k) * z / (k + 1)
        total = total + term
        used = used + 1
        if abs(term) < 1e-14:
            break
    return total, used

def _hyp2f1_pfaff(a, b, c, z):
    # Same value by the Pfaff transformation: the second way.
    w = z / (z - 1.0)
    inner, _u = _hyp2f1(a, c - b, c, w)
    return ((1.0 - z) ** (-a)) * inner

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    z = inp.get("z")
    if not _is_num(a) or a < -5 or a > 5:
        return {"error": "The first parameter must be a number between minus five and five."}
    if not _is_num(b) or b < -5 or b > 5:
        return {"error": "The second parameter must be a number between minus five and five."}
    if not _is_num(c) or c <= 0 or c > 10:
        return {"error": "The third parameter must be a number larger than zero and no larger than ten."}
    if not _is_num(z) or z < -0.9 or z > 0.9:
        return {"error": "The argument must be a number between minus nine tenths and nine tenths."}
    if a + b - c > 4:
        return {"error": "The parameters must keep the series within its working range."}
    total, used = _hyp2f1(a, b, c, z)
    val = _r5(total)
    return {"a": a, "b": b, "c": c, "z": z, "hypergeometric_value": val,
            "first_term": 1, "second_term": _r5(a * b * z / c),
            "terms_used": used, "magnitude": _r5(abs(val))}

def _inputs_phrase(inp):
    return (f"parameters {_fmt(inp.get('a'))}, {_fmt(inp.get('b'))}, "
            f"{_fmt(inp.get('c'))} at argument {_fmt(inp.get('z'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The hypergeometric value for parameters {_fmt(inp.get('a'))}, "
            f"{_fmt(inp.get('b'))}, {_fmt(inp.get('c'))} at argument "
            f"{_fmt(inp.get('z'))} is {_fmt(res['hypergeometric_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first term is {_fmt(res['first_term'])}.",
            f"The second term is {_fmt(res['second_term'])}.",
            f"The series uses {_fmt(res['terms_used'])} terms and sums to {_fmt(res['hypergeometric_value'])}."]

def alt_line(inp, res):
    return (f"Work the Pfaff transformation instead of the plain series: the "
            f"transformed series sums to the same value of {_fmt(res['hypergeometric_value'])}.")

def alt_agrees(inp, res):
    return _r5(_hyp2f1_pfaff(inp.get("a"), inp.get("b"), inp.get("c"), inp.get("z"))) == res["hypergeometric_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first parameter {_fmt(res['a'])}",
            f"second parameter {_fmt(res['b'])}",
            f"third parameter {_fmt(res['c'])}",
            f"argument {_fmt(res['z'])}",
            f"hypergeometric value {_fmt(res['hypergeometric_value'])}",
            f"first term {_fmt(res['first_term'])}",
            f"second term {_fmt(res['second_term'])}",
            f"terms used {_fmt(res['terms_used'])}",
            f"magnitude {_fmt(res['magnitude'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        while True:
            a = rng.randrange(-10, 11) / 2.0
            b = rng.randrange(-10, 11) / 2.0
            c = rng.randrange(1, 21) / 2.0
            z = rng.randrange(-9, 10) / 10.0
            if a + b - c <= 4:
                break
        total, _u = _hyp2f1(a, b, c, z)
        if _r5(total) > 1:
            over += 1
    return f"100 seeded hypergeometric values: {over} over 1 and {100 - over} at or under it."

inputs = {'a': 1, 'b': 1, 'c': 2, 'z': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

