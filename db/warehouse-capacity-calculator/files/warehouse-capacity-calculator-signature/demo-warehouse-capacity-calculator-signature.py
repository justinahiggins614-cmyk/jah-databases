"""Demo program for the Warehouse Capacity Calculator Database (warehouse-capacity-calculator-signature).
Run: python3 demo-warehouse-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# warehouse-capacity-calculator-signature record 1: What A Warehouse Capacity Calculator Is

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
    ln = inp.get("length")
    w = inp.get("width")
    ht = inp.get("height")
    u = inp.get("utilization")
    if not _is_num(ln) or ln < 0.01 or ln > 1000:
        return {"error": "The length must be a number from one hundredth to one thousand metres."}
    if not _is_num(w) or w < 0.01 or w > 1000:
        return {"error": "The width must be a number from one hundredth to one thousand metres."}
    if not _is_num(ht) or ht < 0.01 or ht > 1000:
        return {"error": "The height must be a number from one hundredth to one thousand metres."}
    if not _is_num(u) or u < 0 or u > 1:
        return {"error": "The utilization must be a number from zero to one."}
    vol = _r5(ln * w * ht)
    usable = _r5(vol * u)
    return {"length": ln, "width": w, "height": ht, "utilization": u,
            "volume": vol,
            "usable_volume": usable,
            "pallet_slots": int(usable / 1.44)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('length'))} by {_fmt(inp.get('width'))} by {_fmt(inp.get('height'))} metres "
            f"at {_fmt(inp.get('utilization'))} utilization")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The volume is {_fmt(inp.get('length'))} times {_fmt(inp.get('width'))} times "
            f"{_fmt(inp.get('height'))}, which is {_fmt(res['volume'])} cubic metres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('length'))} times {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['volume'])} cubic metres.",
            f"The usable volume is {_fmt(res['volume'])} times {_fmt(inp.get('utilization'))}, which is {_fmt(res['usable_volume'])} cubic metres.",
            f"The pallet slots are {_fmt(res['usable_volume'])} divided by one and forty-four hundredths, rounded down, which is {_fmt(res['pallet_slots'])}."]

def alt_line(inp, res):
    return ("Work the volume the other way, by multiplying the volume by the utilization, "
            "and the usable volume agrees.")

def alt_agrees(inp, res):
    return abs(res["usable_volume"] - res["volume"] * float(inp.get("utilization"))) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume'])}",
            f"usable volume {_fmt(res['usable_volume'])}",
            f"pallet slots {_fmt(res['pallet_slots'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ln = (1 + rng.randrange(100000)) / 100
        w = (1 + rng.randrange(100000)) / 100
        ht = (1 + rng.randrange(100000)) / 100
        u = rng.randrange(0, 101) / 100
        res = calc_compute({"length": ln, "width": w, "height": ht, "utilization": u})
        if "error" not in res and res["pallet_slots"] > 1000:
            over += 1
    return f"100 seeded warehouses: {over} with more than a thousand pallet slots and {100 - over} at or under it."

inputs = {'length': 20, 'width': 10, 'height': 6, 'utilization': 0.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

