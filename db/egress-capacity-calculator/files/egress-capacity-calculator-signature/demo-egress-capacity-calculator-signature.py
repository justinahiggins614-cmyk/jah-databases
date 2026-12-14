"""Demo program for the Egress Capacity Calculator Database (egress-capacity-calculator-signature).
Run: python3 demo-egress-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# egress-capacity-calculator-signature record 1: What An Egress Capacity Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    ew = inp.get("exit_width_in")
    sw = inp.get("stair_width_in")
    occ = inp.get("occupants")
    dist = inp.get("travel_distance_ft")
    if not _is_num(ew) or ew <= 0 or ew > 500:
        return {"error": "The exit width must be a number greater than zero and no more than five hundred."}
    if not _is_num(sw) or sw <= 0 or sw > 500:
        return {"error": "The stair width must be a number greater than zero and no more than five hundred."}
    if not _is_whole(occ) or occ < 1 or occ > 100000:
        return {"error": "The occupants must be a whole number from one to one hundred thousand."}
    if not _is_num(dist) or dist <= 0 or dist > 1000:
        return {"error": "The travel distance must be a number greater than zero and no more than one thousand."}
    neck = min(ew, sw)
    cap = math.floor(neck / 0.2)
    req = _r5(occ * 0.2)
    flow = _r5(neck * 2.5)
    egress = _r5(occ / flow + dist / 210)
    travel = _r5(dist / 210)
    return {"exit_width_in": ew, "stair_width_in": sw, "occupants": int(occ),
            "travel_distance_ft": dist, "bottleneck_in": neck, "capacity_persons": cap,
            "required_width_in": req, "flow_per_min": flow, "egress_time_min": egress,
            "travel_time_min": travel}
def _inputs_phrase(inp):
    return f"an exit of {_fmt(inp.get('exit_width_in'))} inches, a stair of {_fmt(inp.get('stair_width_in'))} inches, {_fmt(inp.get('occupants'))} occupants, and a travel distance of {_fmt(inp.get('travel_distance_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity is the bottleneck width over two tenths, rounded down, which is {_fmt(res['capacity_persons'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bottleneck is the smaller of the exit and the stair, which is {_fmt(res['bottleneck_in'])}." , f"The capacity is the bottleneck over two tenths, rounded down, which is {_fmt(res['capacity_persons'])}." , f"The egress time is the occupants over the flow plus the travel over two hundred and ten, which is {_fmt(res['egress_time_min'])}." ]
def alt_line(inp, res):
    return f"Check the capacity the other way: the bottleneck times five is {_fmt(_r5(res['bottleneck_in'] * 5))}, which is the capacity." 
def alt_agrees(inp, res):
    return abs(res["capacity_persons"] - res["bottleneck_in"] * 5) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"capacity {_fmt(res['capacity_persons'])}", f"required width {_fmt(res['required_width_in'])}", f"flow {_fmt(res['flow_per_min'])}", f"egress time {_fmt(res['egress_time_min'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(100, 5001) / 10
        if math.floor(w / 0.2) > 200:
            over += 1
    return f'100 seeded exits: {over} with a capacity over two hundred persons and {100 - over} at or under it.'

inputs = {'exit_width_in': 72, 'stair_width_in': 60, 'occupants': 100, 'travel_distance_ft': 105}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

