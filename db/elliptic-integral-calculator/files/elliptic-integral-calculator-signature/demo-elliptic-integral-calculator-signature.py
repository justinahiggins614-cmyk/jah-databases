"""Demo program for the Elliptic Integral Calculator Database (elliptic-integral-calculator-signature).
Run: python3 demo-elliptic-integral-calculator-signature.py
The calculator computes from the numbers given.
"""
# elliptic-integral-calculator-signature record 1: What An Elliptic Integral Calculator Is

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

def _elliptic_n(k, n):
    h = (math.pi / 2.0) / n
    sk = 0.0
    se = 0.0
    k2 = k * k
    for i in range(n + 1):
        th = i * h
        s = math.sin(th)
        d = 1.0 - k2 * s * s
        if i == 0 or i == n:
            w = 1.0
        elif i % 2 == 1:
            w = 4.0
        else:
            w = 2.0
        sk = sk + w / math.sqrt(d)
        se = se + w * math.sqrt(d)
    return sk * h / 3.0, se * h / 3.0

def _elliptic(k):
    return _elliptic_n(k, 1000)

def calc_compute(inp):
    k = inp.get("modulus")
    if not _is_num(k) or k < 0 or k > 0.9:
        return {"error": "The modulus must be a number between zero and nine tenths."}
    kk, ee = _elliptic(k)
    kr = _r5(kk)
    er = _r5(ee)
    return {"modulus": k, "elliptic_first": kr, "elliptic_second": er,
            "elliptic_ratio": _r5(kr / er), "elliptic_sum": _r5(kr + er),
            "elliptic_difference": _r5(kr - er)}

def _inputs_phrase(inp):
    return f"modulus {_fmt(inp.get('modulus'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first elliptic integral at modulus {_fmt(inp.get('modulus'))} "
            f"is {_fmt(res['elliptic_first'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first integral is {_fmt(res['elliptic_first'])}.",
            f"The second integral is {_fmt(res['elliptic_second'])}.",
            f"The ratio is {_fmt(res['elliptic_ratio'])}, and the sum is {_fmt(res['elliptic_sum'])}."]

def alt_line(inp, res):
    return (f"Work Simpson's rule again with twice as many slices: the first "
            f"integral is still {_fmt(res['elliptic_first'])}.")

def alt_agrees(inp, res):
    kk, ee = _elliptic_n(inp.get("modulus"), 2000)
    return _r5(kk) == res["elliptic_first"] and _r5(ee) == res["elliptic_second"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"modulus {_fmt(res['modulus'])}",
            f"first integral {_fmt(res['elliptic_first'])}",
            f"second integral {_fmt(res['elliptic_second'])}",
            f"ratio {_fmt(res['elliptic_ratio'])}",
            f"sum {_fmt(res['elliptic_sum'])}",
            f"difference {_fmt(res['elliptic_difference'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(0, 91) / 100.0
        kk, _ee = _elliptic(k)
        if _r5(kk) > 1.7:
            over += 1
    return f"100 seeded elliptic integrals: {over} with a first integral over 1.7 and {100 - over} at or under it."

inputs = {'modulus': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

