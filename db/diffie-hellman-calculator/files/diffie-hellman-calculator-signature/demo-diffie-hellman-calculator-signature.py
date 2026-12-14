"""Demo program for the Diffie-Hellman Calculator Database (diffie-hellman-calculator-signature).
Run: python3 demo-diffie-hellman-calculator-signature.py
The calculator computes from the numbers given.
"""
# diffie-hellman-calculator-signature record 1: What A Diffie-Hellman Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    p = inp.get("p")
    g = inp.get("g")
    a = inp.get("a")
    b = inp.get("b")
    if not _is_whole(p) or int(p) not in (3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        return {"error": "The prime must be one of three, five, seven, eleven, thirteen, seventeen, nineteen, twenty-three, twenty-nine, or thirty-one."}
    p = int(p)
    if not _is_whole(g) or g < 2 or g > p - 1:
        return {"error": "The base must be a whole number from two up to one less than the prime."}
    if not _is_whole(a) or a < 1 or a > 20:
        return {"error": "The first secret must be a whole number from one to twenty."}
    if not _is_whole(b) or b < 1 or b > 20:
        return {"error": "The second secret must be a whole number from one to twenty."}
    g = int(g)
    a = int(a)
    b = int(b)
    pub_a = pow(g, a, p)
    pub_b = pow(g, b, p)
    return {"p": p, "g": g, "a": a, "b": b, "public_a": pub_a,
            "public_b": pub_b, "shared_secret": pow(pub_b, a, p)}

def _inputs_phrase(inp):
    return (f"a prime of {_fmt(inp.get('p'))} with base {_fmt(inp.get('g'))} "
            f"and secrets {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first public value is the base to the power of the first secret, "
            f"modulo the prime, which is {_fmt(res['public_a'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first public value is the base to the power of the first secret, modulo the prime, which is {_fmt(res['public_a'])}.",
            f"The second public value is the base to the power of the second secret, modulo the prime, which is {_fmt(res['public_b'])}.",
            f"The shared secret is the second public value to the power of the first secret, modulo the prime, which is {_fmt(res['shared_secret'])}."]

def alt_line(inp, res):
    return (f"Reach the shared secret the other way: the first public value to the "
            f"power of the second secret gives the same shared secret.")

def alt_agrees(inp, res):
    return pow(res["public_a"], int(inp.get("b")), int(inp.get("p"))) == res["shared_secret"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first public value {_fmt(res['public_a'])}",
            f"second public value {_fmt(res['public_b'])}",
            f"shared secret {_fmt(res['shared_secret'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.choice([3, 5, 7, 11, 13, 17, 19, 23, 29, 31])
        g = rng.randrange(2, p)
        a = rng.randrange(1, 21)
        b = rng.randrange(1, 21)
        res = calc_compute({"p": p, "g": g, "a": a, "b": b})
        if "error" not in res and res["shared_secret"] > p // 2:
            over += 1
    return f"100 seeded exchanges: {over} with a shared secret over half the prime and {100 - over} at or under it."

inputs = {'p': 23, 'g': 5, 'a': 6, 'b': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

