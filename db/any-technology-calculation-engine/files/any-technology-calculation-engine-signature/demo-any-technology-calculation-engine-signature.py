"""Demo program for the Any-Technology Calculation Engine Database (any-technology-calculation-engine-signature).
Run: python3 demo-any-technology-calculation-engine-signature.py
The calculator computes from the numbers given.
"""
# any-technology-calculation-engine-signature record 1: What An Any-Technology Calculation Engine Is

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
    systems = inp.get("systems")
    devices = inp.get("devices")
    operations = inp.get("operations")
    networks = inp.get("networks")
    if not _is_whole(systems) or systems < 1 or systems > 100000:
        return {"error": "The systems must be a whole number from one to one hundred thousand."}
    if not _is_whole(devices) or devices < 1 or devices > 100000:
        return {"error": "The devices must be a whole number from one to one hundred thousand."}
    if not _is_whole(operations) or operations < 1 or operations > 100000:
        return {"error": "The operations must be a whole number from one to one hundred thousand."}
    if not _is_whole(networks) or networks < 1 or networks > 1000:
        return {"error": "The networks must be a whole number from one to one thousand."}
    total = systems + devices + operations + networks
    share = _r5(systems / (systems + devices) * 100)
    product = systems * operations
    per = _r5(total / networks)
    return {"systems": int(systems), "devices": int(devices), "operations": int(operations), "networks": int(networks),
            "total": total, "share_pct": share, "product": product, "per_unit": per}
def _inputs_phrase(inp):
    return f"a any-technology calculation engine of {_fmt(inp.get('systems'))} systems, {_fmt(inp.get('devices'))} devices, {_fmt(inp.get('operations'))} operations, and {_fmt(inp.get('networks'))} networks"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the systems plus the devices plus the operations plus the networks, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the systems plus the devices plus the operations plus the networks, which is {_fmt(res['total'])}.", f"The first share is the systems over the systems plus the devices times one hundred, which is {_fmt(res['share_pct'])}.", f"The combined product is the systems times the operations, which is {_fmt(res['product'])}."]
def alt_line(inp, res):
    return f"Check the first share the other way: one hundred minus the devices over the systems plus the devices times one hundred is {_fmt(_r5(100 - res['devices'] / (res['systems'] + res['devices']) * 100))}, which is the first share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["devices"] / (res["systems"] + res["devices"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_pct'])}", f"combined product {_fmt(res['product'])}", f"work each network {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if a / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded any-technology calculation engine sets: {over} with a first share over fifty percent and {100 - over} at or under it.'

inputs = {'systems': 100, 'devices': 40, 'operations': 60, 'networks': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

