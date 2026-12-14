"""Demo program for the Blockchain Difficulty Calculator Database (blockchain-difficulty-calculator-signature).
Run: python3 demo-blockchain-difficulty-calculator-signature.py
The calculator computes from the numbers given.
"""
# blockchain-difficulty-calculator-signature record 1: What A Blockchain Difficulty Calculator Is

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
    zeros = inp.get("leading_zeros")
    rate = inp.get("hash_rate")
    if not _is_whole(zeros) or zeros < 1 or zeros > 64:
        return {"error": "The leading zeros must be a whole number from one to sixty-four."}
    if not _is_whole(rate) or rate < 1 or rate > 1000000000:
        return {"error": "The hash rate must be a whole number from one to one billion."}
    zeros = int(zeros)
    rate = int(rate)
    hashes = 2.0 ** zeros
    seconds = hashes / rate
    return {"leading_zeros": zeros, "hash_rate": rate,
            "expected_hashes": _r5(hashes),
            "expected_seconds": _r5(seconds),
            "expected_minutes": _r5(seconds / 60)}

def _inputs_phrase(inp):
    return (f"a target of {_fmt(inp.get('leading_zeros'))} leading zero bits "
            f"at {_fmt(inp.get('hash_rate'))} hashes a second")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected hashes are two to the power of the leading zeros, "
            f"which is {_fmt(res['expected_hashes'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected hashes are two to the power of the leading zeros, which is {_fmt(res['expected_hashes'])}.",
            f"The expected seconds are the hashes over the hash rate, which is {_fmt(res['expected_seconds'])}.",
            f"That is {_fmt(res['expected_minutes'])} minutes."]

def alt_line(inp, res):
    return (f"Check the minutes the other way: the minutes times sixty returns "
            f"the seconds, to the rounding of the page.")

def alt_agrees(inp, res):
    return abs(res["expected_minutes"] * 60 - res["expected_seconds"]) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected hashes {_fmt(res['expected_hashes'])}",
            f"expected seconds {_fmt(res['expected_seconds'])}",
            f"expected minutes {_fmt(res['expected_minutes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        zeros = rng.randrange(1, 65)
        rate = rng.randrange(1, 1000001)
        res = calc_compute({"leading_zeros": zeros, "hash_rate": rate})
        if "error" not in res and res["expected_minutes"] > 60:
            over += 1
    return f"100 seeded blocks: {over} taking over an hour on average and {100 - over} at or under it."

inputs = {'leading_zeros': 20, 'hash_rate': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

