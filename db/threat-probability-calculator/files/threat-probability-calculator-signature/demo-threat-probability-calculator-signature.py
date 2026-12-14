"""Demo program for the Threat Probability Calculator Database (threat-probability-calculator-signature).
Run: python3 demo-threat-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# threat-probability-calculator-signature record 1: What A Threat Probability Calculator Is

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
    a = inp.get("attempts")
    p = inp.get("probability")
    if not _is_whole(a) or a < 0 or a > 10000:
        return {"error": "The number of attempts must be a whole number from zero to ten thousand."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The chance must be a number from zero to one."}
    a = int(a)
    none = _r5((1.0 - p) ** a)
    return {"attempts": a, "probability": p,
            "expected_successes": _r5(a * p),
            "at_least_one": _r5(1.0 - (1.0 - p) ** a),
            "none": none}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('attempts'))} attempts with a chance of {_fmt(inp.get('probability'))} each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected successes are {_fmt(inp.get('attempts'))} attempts times a chance of "
            f"{_fmt(inp.get('probability'))}, which is {_fmt(res['expected_successes'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected successes are {_fmt(inp.get('attempts'))} attempts times a chance of {_fmt(inp.get('probability'))}, which is {_fmt(res['expected_successes'])}.",
            f"The chance of none is one minus {_fmt(inp.get('probability'))} raised to the power of {_fmt(inp.get('attempts'))}, which is {_fmt(res['none'])}.",
            f"The chance of at least one is one minus {_fmt(res['none'])}, which is {_fmt(res['at_least_one'])}."]

def alt_line(inp, res):
    return ("Work the chances the other way, by adding the chance of at least one to the "
            "chance of none, and the sum agrees with one.")

def alt_agrees(inp, res):
    return abs(res["at_least_one"] + res["none"] - 1) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected successes {_fmt(res['expected_successes'])}",
            f"chance of at least one {_fmt(res['at_least_one'])}",
            f"chance of none {_fmt(res['none'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 10001)
        p = rng.randrange(0, 101) / 100
        res = calc_compute({"attempts": a, "probability": p})
        if "error" not in res and res["at_least_one"] > 0.5:
            over += 1
    return f"100 seeded threats: {over} with a chance over one half of at least one success and {100 - over} at or under it."

inputs = {'attempts': 100, 'probability': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

