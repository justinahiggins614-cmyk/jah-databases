"""Demo program for the Topological Material Calculator Database (topological-material-calculator-signature).
Run: python3 demo-topological-material-calculator-signature.py
The calculator computes from the numbers given.
"""
# topological-material-calculator-signature record 1: What A Topological Material Calculator Is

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
    gap_mev = inp.get("gap_mev")
    if not _is_whole(gap_mev) or gap_mev < 1 or gap_mev > 10000:
        return {"error": "The gap must be a whole number from one to ten thousand."}
    temp_k = inp.get("temp_k")
    if not _is_whole(temp_k) or temp_k < 1 or temp_k > 1000:
        return {"error": "The temperature must be a whole number from one to one thousand."}
    edge_states = inp.get("edge_states")
    if not _is_whole(edge_states) or edge_states < 1 or edge_states > 100:
        return {"error": "The edge states must be a whole number from one to one hundred."}
    thickness_nm = inp.get("thickness_nm")
    if not _is_whole(thickness_nm) or thickness_nm < 1 or thickness_nm > 10000:
        return {"error": "The thickness must be a whole number from one to ten thousand."}
    thermal = _r5(0.08617 * temp_k)
    ratio = _r5(gap_mev / thermal)
    conductance = _r5(edge_states * 38.74)
    surface_ratio = _r5(2 / thickness_nm * 100)
    return {"gap_mev": int(gap_mev), "temp_k": int(temp_k), "edge_states": int(edge_states), "thickness_nm": int(thickness_nm), "thermal": thermal, "ratio": ratio, "conductance": conductance, "surface_ratio": surface_ratio}
def _inputs_phrase(inp):
    return f"a topological material calculator with gap {_fmt(inp.get('gap_mev'))} millielectronvolts, temperature {_fmt(inp.get('temp_k'))} kelvin, edge states {_fmt(inp.get('edge_states'))} states and thickness {_fmt(inp.get('thickness_nm'))} nanometres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thermal energy is zero point zero eight six one seven times the temperature, which is {_fmt(res['thermal'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thermal energy is zero point zero eight six one seven times the temperature, which is {_fmt(res['thermal'])}.", f"The gap ratio is the gap over the thermal energy, which is {_fmt(res['ratio'])}.", f"The conductance is the edge states times thirty eight point seven four, which is {_fmt(res['conductance'])}."]
def alt_line(inp, res):
    return f"Check the conductance the other way: the edge states times thirty eight point seven four, which is {_fmt(_r5(res['edge_states'] * 38.74))}."
def alt_agrees(inp, res):
    return abs(res['conductance'] - (_r5(res['edge_states'] * 38.74))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thermal energy {_fmt(res['thermal'])}", f"gap ratio {_fmt(res['ratio'])}", f"conductance {_fmt(res['conductance'])}", f"surface ratio {_fmt(res['surface_ratio'])}"]
def seeded_hundred():
    rng = random.Random(1386)
    over = 0
    for _ in range(100):
        gap_mev = rng.randrange(1, 10001)
        temp_k = rng.randrange(1, 1001)
        edge_states = rng.randrange(1, 101)
        thickness_nm = rng.randrange(1, 10001)
        s = calc_compute({'gap_mev': gap_mev, 'temp_k': temp_k, 'edge_states': edge_states, 'thickness_nm': thickness_nm})
        if s['thermal'] > 50:
            over += 1
    return f'100 seeded topological material calculators: {over} with thermal energy over fifty and {100 - over} at or under it.'

inputs = {'gap_mev': 100, 'temp_k': 10, 'edge_states': 2, 'thickness_nm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

