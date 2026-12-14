"""Demo program for the Cellular Network Calculator Database (cellular-network-calculator-signature).
Run: python3 demo-cellular-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# cellular-network-calculator-signature record 1: What A Cellular Network Calculator Is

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
    towers = inp.get("towers")
    users = inp.get("users")
    bw = inp.get("bandwidth_mhz")
    radius = inp.get("cell_radius_km")
    if not _is_whole(towers) or towers < 1 or towers > 10000:
        return {"error": "The towers must be a whole number from one to ten thousand."}
    if not _is_whole(users) or users < 1 or users > 10000000:
        return {"error": "The users must be a whole number from one to ten million."}
    if not _is_num(bw) or bw <= 0 or bw > 1000:
        return {"error": "The bandwidth must be a number greater than zero and no more than one thousand."}
    if not _is_num(radius) or radius <= 0 or radius > 50:
        return {"error": "The cell radius must be a number greater than zero and no more than fifty."}
    upt = _r5(users / towers)
    coverage = _r5(towers * math.pi * radius * radius)
    capacity = _r5(bw * 5)
    per_user = _r5(capacity / users)
    return {"towers": int(towers), "users": int(users), "bandwidth_mhz": bw,
            "cell_radius_km": radius, "users_per_tower": upt, "coverage_km2": coverage,
            "capacity_mbps": capacity, "per_user_mbps": per_user}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('towers'))} towers serving {_fmt(inp.get('users'))} users with {_fmt(inp.get('bandwidth_mhz'))} megahertz and cells of {_fmt(inp.get('cell_radius_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The users per tower are {_fmt(inp.get('users'))} over {_fmt(inp.get('towers'))}, which is {_fmt(res['users_per_tower'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The users per tower are {_fmt(inp.get('users'))} over {_fmt(inp.get('towers'))}, which is {_fmt(res['users_per_tower'])}." , f"The coverage is {_fmt(inp.get('towers'))} times pi times {_fmt(inp.get('cell_radius_km'))} squared, which is {_fmt(res['coverage_km2'])}." , f"The per-user share is {_fmt(res['capacity_mbps'])} over {_fmt(inp.get('users'))}, which is {_fmt(res['per_user_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the per-user share times the users is {_fmt(_r5(res['per_user_mbps'] * res['users']))}, near the capacity." 
def alt_agrees(inp, res):
    return abs(res["per_user_mbps"] * res["users"] - res["capacity_mbps"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"users per tower {_fmt(res['users_per_tower'])}", f"coverage {_fmt(res['coverage_km2'])}", f"capacity {_fmt(res['capacity_mbps'])}", f"per-user share {_fmt(res['per_user_mbps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 101)
        u = rng.randrange(1, 100001)
        if u / t > 1000:
            over += 1
    return f'100 seeded networks: {over} with more than a thousand users per tower and {100 - over} at or under it.'

inputs = {'towers': 10, 'users': 5000, 'bandwidth_mhz': 20, 'cell_radius_km': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

