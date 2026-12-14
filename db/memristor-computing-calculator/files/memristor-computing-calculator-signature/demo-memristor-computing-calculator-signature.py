"""Demo program for the Memristor Computing Calculator Database (memristor-computing-calculator-signature).
Run: python3 demo-memristor-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# memristor-computing-calculator-signature record 1: What A Memristor Computing Calculator Is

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
    m = inp.get("memristors")
    l = inp.get("low_resistance")
    h = inp.get("high_resistance")
    v = inp.get("voltage")
    if not _is_whole(m) or m < 1 or m > 100000:
        return {"error": "The memristors must be a whole number from one to one hundred thousand."}
    if not _is_whole(l) or l < 1 or l > 1000:
        return {"error": "The low resistance must be a whole number from one to one thousand."}
    if not _is_whole(h) or h < 1 or h > 100000:
        return {"error": "The high resistance must be a whole number from one to one hundred thousand."}
    if not _is_num(v) or v <= 0 or v > 5:
        return {"error": "The voltage must be a number more than zero and no more than five."}
    m = int(m)
    l = int(l)
    h = int(h)
    v = float(v)
    if h < l:
        return {"error": "The high resistance cannot be less than the low resistance."}
    return {"memristors": m, "low_resistance": l, "high_resistance": h, "voltage": v,
            "on_off_ratio": _r5(h / l),
            "conductance_low_us": _r5(1000 / l),
            "conductance_high_us": _r5(1000 / h),
            "current_ua": _r5(v / l * 1000)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('memristors'))} memristors with low resistance {_fmt(inp.get('low_resistance'))}, "
            f"high resistance {_fmt(inp.get('high_resistance'))}, voltage {_fmt(inp.get('voltage'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The on-off ratio is {_fmt(inp.get('high_resistance'))} over "
            f"{_fmt(inp.get('low_resistance'))}, which is {_fmt(res['on_off_ratio'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The on-off ratio is {_fmt(inp.get('high_resistance'))} over {_fmt(inp.get('low_resistance'))}, which is {_fmt(res['on_off_ratio'])}.",
            f"The low conductance is one thousand over {_fmt(inp.get('low_resistance'))}, which is {_fmt(res['conductance_low_us'])}.",
            f"The current is {_fmt(inp.get('voltage'))} over {_fmt(inp.get('low_resistance'))} times one thousand, which is {_fmt(res['current_ua'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the low conductance times the low resistance are "
            f"{_fmt(res['conductance_low_us'])} times {_fmt(inp.get('low_resistance'))}, which is "
            f"{_fmt(_r5(res['conductance_low_us'] * int(inp.get('low_resistance'))))}, one thousand.")

def alt_agrees(inp, res):
    return _r5(res["conductance_low_us"] * int(inp.get("low_resistance"))) == 1000

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"on-off ratio {_fmt(res['on_off_ratio'])}",
            f"low conductance {_fmt(res['conductance_low_us'])}",
            f"high conductance {_fmt(res['conductance_high_us'])}",
            f"current {_fmt(res['current_ua'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(1, 501)
        h = rng.randrange(l, 50001)
        if h / l > 100:
            over += 1
    return f"100 seeded memristor arrays: {over} with an on-off ratio over a hundred and {100 - over} at or under it."

inputs = {'memristors': 100, 'low_resistance': 10, 'high_resistance': 1000, 'voltage': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

