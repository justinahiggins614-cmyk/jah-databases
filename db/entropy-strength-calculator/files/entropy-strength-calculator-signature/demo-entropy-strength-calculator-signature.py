"""Demo program for the Entropy Strength Calculator Database (entropy-strength-calculator-signature).
Run: python3 demo-entropy-strength-calculator-signature.py
The calculator computes from the numbers given.
"""
# entropy-strength-calculator-signature record 1: What An Entropy Strength Calculator Is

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
    length = inp.get("length")
    alpha = inp.get("alphabet_size")
    if not _is_whole(length) or length < 1 or length > 20:
        return {"error": "The length must be a whole number from one to twenty."}
    if not _is_whole(alpha) or alpha < 2 or alpha > 94:
        return {"error": "The alphabet size must be a whole number from two to ninety-four."}
    length = int(length)
    alpha = int(alpha)
    entropy = _r5(length * math.log2(alpha))
    space = alpha ** length
    return {"length": length, "alphabet_size": alpha, "entropy_bits": entropy,
            "keyspace": space, "half_guesses": _r5(2.0 ** (entropy - 1))}

def _inputs_phrase(inp):
    return (f"a password of {_fmt(inp.get('length'))} characters over an "
            f"alphabet of {_fmt(inp.get('alphabet_size'))} symbols")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The entropy is the length times the base-two logarithm of the alphabet "
            f"size, which is {_fmt(res['entropy_bits'])} bits.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The entropy is the length times the base-two logarithm of the alphabet size, which is {_fmt(res['entropy_bits'])} bits.",
            f"The key space is the alphabet size to the power of the length, which is {_fmt(res['keyspace'])}.",
            f"Trying half the space takes {_fmt(res['half_guesses'])} guesses on average."]

def alt_line(inp, res):
    return (f"Check the entropy the other way: the base-two logarithm of the key "
            f"space returns the entropy, to the rounding of the page.")

def alt_agrees(inp, res):
    return abs(math.log2(res["keyspace"]) - res["entropy_bits"]) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"entropy {_fmt(res['entropy_bits'])} bits",
            f"key space {_fmt(res['keyspace'])}",
            f"half the space in {_fmt(res['half_guesses'])} guesses"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.randrange(1, 21)
        alpha = rng.randrange(2, 95)
        res = calc_compute({"length": length, "alphabet_size": alpha})
        if "error" not in res and res["entropy_bits"] > 50:
            over += 1
    return f"100 seeded passwords: {over} with entropy over fifty bits and {100 - over} at or under it."

inputs = {'length': 10, 'alphabet_size': 62}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

