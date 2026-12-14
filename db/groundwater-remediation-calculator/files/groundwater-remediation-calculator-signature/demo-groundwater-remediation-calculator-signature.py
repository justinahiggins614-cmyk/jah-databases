"""Demo program for the Groundwater Remediation Calculator Database (groundwater-remediation-calculator-signature).
Run: python3 demo-groundwater-remediation-calculator-signature.py
The calculator computes from the numbers given.
"""
# groundwater-remediation-calculator-signature record 1: What A Groundwater Remediation Calculator Is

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
    K = inp.get("conductivity")
    i = inp.get("gradient")
    n = inp.get("porosity")
    L = inp.get("distance_m")
    if not _is_num(K) or K < 0.01 or K > 1000:
        return {"error": "The conductivity must be a number from one hundredth to one thousand."}
    if not _is_num(i) or i < 0.0001 or i > 1:
        return {"error": "The gradient must be a number from one ten-thousandth to one."}
    if not _is_num(n) or n < 0.05 or n > 0.9:
        return {"error": "The porosity must be a number from five hundredths to nine tenths."}
    if not _is_num(L) or L < 1 or L > 10000:
        return {"error": "The distance must be a number from one to ten thousand."}
    d = _r5(K * i)
    p = _r5(d / n)
    t = _r5(L / p) if p > 0 else 0.0
    return {"conductivity": K, "gradient": i, "porosity": n, "distance_m": L,
            "darcy_velocity": d, "pore_velocity": p, "travel_time_days": t}
def _inputs_phrase(inp):
    return f"an aquifer with conductivity {_fmt(inp.get('conductivity'))}, gradient {_fmt(inp.get('gradient'))}, porosity {_fmt(inp.get('porosity'))}, and distance {_fmt(inp.get('distance_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The travel time is the distance over the pore velocity, which is {_fmt(res['travel_time_days'])} days." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Darcy velocity is the conductivity {_fmt(inp.get('conductivity'))} times the gradient {_fmt(inp.get('gradient'))}, which is {_fmt(res['darcy_velocity'])}." , f"The pore velocity is the Darcy velocity {_fmt(res['darcy_velocity'])} over the porosity {_fmt(inp.get('porosity'))}, which is {_fmt(res['pore_velocity'])}." , f"The travel time is the distance {_fmt(inp.get('distance_m'))} over the pore velocity {_fmt(res['pore_velocity'])}, which is {_fmt(res['travel_time_days'])}." ]
def alt_line(inp, res):
    return f"Check the pore velocity the other way: the pore velocity times the porosity is {_fmt(_r5(res['pore_velocity'] * res['porosity']))}, which is the Darcy velocity." 
def alt_agrees(inp, res):
    return abs(res["darcy_velocity"] - _r5(res["pore_velocity"] * res["porosity"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Darcy velocity {_fmt(res['darcy_velocity'])}", f"pore velocity {_fmt(res['pore_velocity'])}", f"travel time {_fmt(res['travel_time_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        K = rng.randrange(1, 100001) / 100
        i = rng.randrange(1, 101) / 100
        n = rng.randrange(5, 91) / 100
        L = rng.randrange(100, 1000001) / 100
        d = _r5(K * i)
        p = _r5(d / n)
        t = _r5(L / p) if p > 0 else 0.0
        if t > 100:
            over += 1
    return f'100 seeded aquifers: {over} with a travel time over one hundred days and {100 - over} at or under it.'

inputs = {'conductivity': 10, 'gradient': 0.01, 'porosity': 0.25, 'distance_m': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

