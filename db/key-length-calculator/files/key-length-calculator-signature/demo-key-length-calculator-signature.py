"""Demo program for the Key Length Calculator Database (key-length-calculator-signature).
Run: python3 demo-key-length-calculator-signature.py
The calculator computes from the numbers given.
"""
# key-length-calculator-signature record 1: What A Key Length Calculator Is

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
    bits = inp.get("key_bits")
    k = inp.get("attack_exponent")
    if not _is_whole(bits) or bits < 8 or bits > 64:
        return {"error": "The key bits must be a whole number from eight to sixty-four."}
    if not _is_whole(k) or k < 0 or k > 40:
        return {"error": "The attack exponent must be a whole number from zero to forty."}
    bits = int(bits)
    k = int(k)
    combos = 2 ** bits
    seconds = 2.0 ** (bits - k)
    return {"key_bits": bits, "attack_exponent": k, "combinations": combos,
            "seconds": _r5(seconds), "days": _r5(seconds / 86400),
            "years": _r5(seconds / 31536000)}

def _inputs_phrase(inp):
    return (f"a key of {_fmt(inp.get('key_bits'))} bits against an attacker "
            f"trying two to the power of {_fmt(inp.get('attack_exponent'))} guesses a second")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The combinations are two to the power of {_fmt(inp.get('key_bits'))}, "
            f"which is {_fmt(res['combinations'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The combinations are two to the power of {_fmt(inp.get('key_bits'))}, which is {_fmt(res['combinations'])}.",
            f"The search takes the combinations over the guesses a second, which is {_fmt(res['seconds'])} seconds.",
            f"That is {_fmt(res['days'])} days, which is {_fmt(res['years'])} years."]

def alt_line(inp, res):
    return (f"Check the days the other way: the days times the seconds in a day "
            f"returns the seconds, to the rounding of the page.")

def alt_agrees(inp, res):
    return abs(res["days"] * 86400 - res["seconds"]) < 0.5

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"combinations {_fmt(res['combinations'])}",
            f"seconds {_fmt(res['seconds'])}",
            f"days {_fmt(res['days'])}",
            f"years {_fmt(res['years'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bits = rng.randrange(8, 65)
        k = rng.randrange(0, 41)
        res = calc_compute({"key_bits": bits, "attack_exponent": k})
        if "error" not in res and res["years"] > 100:
            over += 1
    return f"100 seeded keys: {over} taking over a hundred years to search and {100 - over} at or under it."

inputs = {'key_bits': 32, 'attack_exponent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

