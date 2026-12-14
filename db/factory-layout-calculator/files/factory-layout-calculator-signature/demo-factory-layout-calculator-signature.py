"""Demo program for the Factory Layout Calculator Database (factory-layout-calculator-signature).
Run: python3 demo-factory-layout-calculator-signature.py
The calculator computes from the numbers given.
"""
# factory-layout-calculator-signature record 1: What A Factory Layout Calculator Is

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
    t = inp.get("total_area")
    p = inp.get("productive_area")
    s = inp.get("stations")
    if not _is_num(t) or t < 1 or t > 1000000:
        return {"error": "The total area must be a number from one to one million square metres."}
    if not _is_num(p) or p < 0 or p > 1000000:
        return {"error": "The productive area must be a number from zero to one million square metres."}
    if p > t:
        return {"error": "The productive area cannot be larger than the total area."}
    if not _is_whole(s) or s < 1 or s > 10000:
        return {"error": "The stations must be a whole number from one to ten thousand."}
    return {"total_area": t, "productive_area": p, "stations": int(s),
            "efficiency": _r5(p / t * 100),
            "area_per_station": _r5(p / s),
            "waste_area": _r5(t - p)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('total_area'))} total with {_fmt(inp.get('productive_area'))} productive "
            f"over {_fmt(inp.get('stations'))} stations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The efficiency is {_fmt(inp.get('productive_area'))} productive over "
            f"{_fmt(inp.get('total_area'))} total, times one hundred, which is {_fmt(res['efficiency'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The efficiency is {_fmt(inp.get('productive_area'))} productive over {_fmt(inp.get('total_area'))} total, times one hundred, which is {_fmt(res['efficiency'])} percent.",
            f"The area per station is {_fmt(inp.get('productive_area'))} divided by {_fmt(inp.get('stations'))}, which is {_fmt(res['area_per_station'])} square metres.",
            f"The waste area is {_fmt(inp.get('total_area'))} minus {_fmt(inp.get('productive_area'))}, which is {_fmt(res['waste_area'])} square metres."]

def alt_line(inp, res):
    return ("Work the layout the other way, by adding the efficiency to the waste area over "
            "the total area times one hundred, and the sum agrees with one hundred.")

def alt_agrees(inp, res):
    return abs(res["efficiency"] + res["waste_area"] / float(inp.get("total_area")) * 100 - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"efficiency {_fmt(res['efficiency'])}",
            f"area per station {_fmt(res['area_per_station'])}",
            f"waste area {_fmt(res['waste_area'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = (1 + rng.randrange(100000000)) / 100
        p = _r5(t * rng.randrange(0, 10001) / 10000)
        s = rng.randrange(1, 10001)
        res = calc_compute({"total_area": t, "productive_area": p, "stations": s})
        if "error" not in res and res["efficiency"] > 80:
            over += 1
    return f"100 seeded layouts: {over} with an efficiency over eighty percent and {100 - over} at or under it."

inputs = {'total_area': 10000, 'productive_area': 7500, 'stations': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

