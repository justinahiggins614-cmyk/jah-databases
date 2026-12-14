"""Demo program for the Occupancy Load Calculator Database (occupancy-load-calculator-signature).
Run: python3 demo-occupancy-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# occupancy-load-calculator-signature record 1: What An Occupancy Load Calculator Is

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
    area = inp.get("floor_area_sqft")
    per = inp.get("area_per_occupant")
    exits = inp.get("exits")
    width = inp.get("exit_width_in")
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The floor area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(per) or per <= 0 or per > 1000:
        return {"error": "The area per occupant must be a number greater than zero and no more than one thousand."}
    if not _is_whole(exits) or exits < 1 or exits > 20:
        return {"error": "The exits must be a whole number from one to twenty."}
    if not _is_num(width) or width <= 0 or width > 200:
        return {"error": "The exit width must be a number greater than zero and no more than two hundred."}
    load = math.floor(area / per)
    req = _r5(load * 0.2)
    prov = _r5(exits * width)
    ratio = _r5(prov / req) if req > 0 else 0.0
    surplus = _r5(prov - req)
    return {"floor_area_sqft": area, "area_per_occupant": per, "exits": int(exits),
            "exit_width_in": width, "occupant_load": load, "required_exit_width_in": req,
            "provided_exit_width_in": prov, "width_ratio": ratio, "surplus_in": surplus}
def _inputs_phrase(inp):
    return f"a floor of {_fmt(inp.get('floor_area_sqft'))} square feet with {_fmt(inp.get('area_per_occupant'))} square feet per occupant, {_fmt(inp.get('exits'))} exits, and an exit width of {_fmt(inp.get('exit_width_in'))} inches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The occupant load is {_fmt(inp.get('floor_area_sqft'))} over {_fmt(inp.get('area_per_occupant'))}, rounded down, which is {_fmt(res['occupant_load'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The occupant load is {_fmt(inp.get('floor_area_sqft'))} over {_fmt(inp.get('area_per_occupant'))}, rounded down, which is {_fmt(res['occupant_load'])}." , f"The required exit width is {_fmt(res['occupant_load'])} times two tenths, which is {_fmt(res['required_exit_width_in'])}." , f"The provided exit width is {_fmt(inp.get('exits'))} times {_fmt(inp.get('exit_width_in'))}, which is {_fmt(res['provided_exit_width_in'])}." ]
def alt_line(inp, res):
    return f"Check the provided width the other way: the exits times the exit width is {_fmt(_r5(res['exits'] * res['exit_width_in']))}, which is the provided width." 
def alt_agrees(inp, res):
    return abs(res["provided_exit_width_in"] - res["exits"] * res["exit_width_in"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"occupant load {_fmt(res['occupant_load'])}", f"required exit width {_fmt(res['required_exit_width_in'])}", f"provided exit width {_fmt(res['provided_exit_width_in'])}", f"width ratio {_fmt(res['width_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        area = rng.randrange(100, 100001) / 10
        per = rng.randrange(10, 10001) / 10
        if math.floor(area / per) > 100:
            over += 1
    return f'100 seeded rooms: {over} with an occupant load over one hundred and {100 - over} at or under it.'

inputs = {'floor_area_sqft': 10000, 'area_per_occupant': 100, 'exits': 4, 'exit_width_in': 36}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

