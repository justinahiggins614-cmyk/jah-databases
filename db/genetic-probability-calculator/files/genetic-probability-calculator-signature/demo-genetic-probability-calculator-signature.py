"""Demo program for the Genetic Probability Calculator Database (genetic-probability-calculator-signature).
Run: python3 demo-genetic-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# genetic-probability-calculator-signature record 1: What A Genetic Probability Calculator Is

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
    p = inp.get("carrier_probability_a")
    q = inp.get("carrier_probability_b")
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The first carrier probability must be a number from zero to one."}
    if not _is_num(q) or q < 0 or q > 1:
        return {"error": "The second carrier probability must be a number from zero to one."}
    both = _r5(p * q)
    either = _r5(p + q - p * q)
    neither = _r5((1 - p) * (1 - q))
    return {"carrier_probability_a": p, "carrier_probability_b": q,
            "both_carriers": both,
            "either_carrier": either,
            "neither_carrier": neither,
            "child_affected": _r5(both * 0.25)}

def _inputs_phrase(inp):
    return (f"Carrier chances of {_fmt(inp.get('carrier_probability_a'))} and "
            f"{_fmt(inp.get('carrier_probability_b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The chance both are carriers is the first chance times the second, "
            f"which is {_fmt(res['both_carriers'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The chance both are carriers is {_fmt(inp.get('carrier_probability_a'))} times {_fmt(inp.get('carrier_probability_b'))}, which is {_fmt(res['both_carriers'])}.",
            f"The chance either is a carrier is {_fmt(inp.get('carrier_probability_a'))} plus {_fmt(inp.get('carrier_probability_b'))} minus the chance both are, which is {_fmt(res['either_carrier'])}.",
            f"The chance a child is affected is the chance both are carriers times a quarter, which is {_fmt(res['child_affected'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the chance either is a carrier plus the chance neither is a carrier is "
            f"{_fmt(res['either_carrier'])} plus {_fmt(res['neither_carrier'])}, which is "
            f"{_fmt(_r5(res['either_carrier'] + res['neither_carrier']))}, the whole chance.")

def alt_agrees(inp, res):
    return _r5(res["either_carrier"] + res["neither_carrier"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"both carriers {_fmt(res['both_carriers'])}",
            f"either carrier {_fmt(res['either_carrier'])}",
            f"neither carrier {_fmt(res['neither_carrier'])}",
            f"child affected {_fmt(res['child_affected'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 101) / 100
        q = rng.randrange(0, 101) / 100
        if p * q > 0.25:
            over += 1
    return f"100 seeded pairs: {over} with a both-carriers chance above a quarter and {100 - over} at or under it."

inputs = {'carrier_probability_a': 0.5, 'carrier_probability_b': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

