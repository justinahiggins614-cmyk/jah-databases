"""Demo program for the Water Treatment Plant Calculator Database (water-treatment-plant-calculator-signature).
Run: python3 demo-water-treatment-plant-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-treatment-plant-calculator-signature record 1: What A Water Treatment Plant Calculator Is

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
    flow = inp.get("flow_mgd")
    raw = inp.get("raw_turbidity_ntu")
    treated = inp.get("treated_turbidity_ntu")
    dose = inp.get("dose_mg_l")
    if not _is_num(flow) or flow < 0.1 or flow > 100:
        return {"error": "The flow must be a number from one tenth to one hundred."}
    if not _is_num(raw) or raw < 1 or raw > 1000:
        return {"error": "The raw turbidity must be a number from one to one thousand."}
    if not _is_num(treated) or treated < 0.1 or treated > 10:
        return {"error": "The treated turbidity must be a number from one tenth to ten."}
    if not _is_num(dose) or dose < 0.1 or dose > 100:
        return {"error": "The dose must be a number from one tenth to one hundred."}
    if treated >= raw:
        return {"error": "The treated turbidity must be below the raw turbidity."}
    removal = _r5((raw - treated) / raw * 100)
    chem = _r5(dose * flow * 8.34)
    gpm = _r5(flow * 694.44)
    gal = _r5(flow * 1000000)
    return {"flow_mgd": flow, "raw_turbidity_ntu": raw, "treated_turbidity_ntu": treated,
            "dose_mg_l": dose, "removal_pct": removal, "chemical_lbs_per_day": chem,
            "flow_gpm": gpm, "daily_gallons": gal}
def _inputs_phrase(inp):
    return f"a flow of {_fmt(inp.get('flow_mgd'))} million gallons per day, a raw turbidity of {_fmt(inp.get('raw_turbidity_ntu'))} NTU, a treated turbidity of {_fmt(inp.get('treated_turbidity_ntu'))} NTU, and a dose of {_fmt(inp.get('dose_mg_l'))} milligrams per liter" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The removal is {_fmt(res['removal_pct'])} percent." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The removal is the raw turbidity minus the treated turbidity over the raw turbidity times one hundred, which is {_fmt(res['removal_pct'])} percent." , f"The chemical use is the dose times the flow times eight point three four, which is {_fmt(res['chemical_lbs_per_day'])} pounds per day." , f"The flow is {_fmt(res['flow_gpm'])} gallons per minute, so the plant treats {_fmt(res['daily_gallons'])} gallons each day." ]
def alt_line(inp, res):
    return f"Check the removal the other way: one hundred minus the treated turbidity over the raw turbidity times one hundred is {_fmt(_r5(100 - inp.get('treated_turbidity_ntu') / inp.get('raw_turbidity_ntu') * 100))}, which is the removal." 
def alt_agrees(inp, res):
    return abs(res["removal_pct"] - (100 - inp.get("treated_turbidity_ntu") / inp.get("raw_turbidity_ntu") * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"removal {_fmt(res['removal_pct'])}", f"chemical use {_fmt(res['chemical_lbs_per_day'])}", f"flow {_fmt(res['flow_gpm'])}", f"daily gallons {_fmt(res['daily_gallons'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        flow = rng.randrange(1, 1001) / 10
        raw = rng.randrange(101, 1001)
        treated = rng.randrange(1, 101) / 10
        dose = rng.randrange(1, 1001) / 10
        removal = (raw - treated) / raw * 100
        if removal > 99:
            over += 1
    return f'100 seeded plants: {over} remove more than ninety-nine percent and {100 - over} remove less.'

inputs = {'flow_mgd': 10, 'raw_turbidity_ntu': 50, 'treated_turbidity_ntu': 0.5, 'dose_mg_l': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

