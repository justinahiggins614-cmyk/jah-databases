"""Demo program for the Fire Protection Engineering Calculator Database (fire-protection-engineering-calculator-signature).
Run: python3 demo-fire-protection-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# fire-protection-engineering-calculator-signature record 1: What A Fire Protection Engineering Calculator Is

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
    area = inp.get("area")
    dens = inp.get("density")
    heads = inp.get("heads")
    pres = inp.get("pressure")
    if not _is_num(area) or area < 10 or area > 10000:
        return {"error": "The area must be a number from ten to ten thousand."}
    if not _is_num(dens) or dens < 1 or dens > 30:
        return {"error": "The density must be a number from one to thirty."}
    if not _is_whole(heads) or heads < 1 or heads > 1000:
        return {"error": "The heads must be a whole number from one to one thousand."}
    if not _is_num(pres) or pres < 1 or pres > 16:
        return {"error": "The pressure must be a number from one to sixteen."}
    demand = _r5(area * dens)
    per_head = _r5(demand / heads)
    per_100 = _r5(heads / area * 100)
    head_m = _r5(pres * 10.2)
    return {"area": area, "density": dens, "heads": heads, "pressure": pres,
            "water_demand": demand, "demand_per_head": per_head,
            "heads_per_100": per_100, "head_metres": head_m}
def _inputs_phrase(inp):
    return f"a floor of {_fmt(inp.get('area'))} square metres with density {_fmt(inp.get('density'))}, {_fmt(inp.get('heads'))} heads, and pressure {_fmt(inp.get('pressure'))} bar" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The water demand is {_fmt(inp.get('area'))} times {_fmt(inp.get('density'))}, which is {_fmt(res['water_demand'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The water demand is {_fmt(inp.get('area'))} times {_fmt(inp.get('density'))}, which is {_fmt(res['water_demand'])}." , f"The demand per head is {_fmt(res['water_demand'])} over {_fmt(inp.get('heads'))}, which is {_fmt(res['demand_per_head'])}." , f"The heads per hundred are {_fmt(inp.get('heads'))} over {_fmt(inp.get('area'))} times one hundred, which is {_fmt(res['heads_per_100'])}." ]
def alt_line(inp, res):
    return f"Check the water demand the other way: the demand per head times the heads is {_fmt(_r5(res['demand_per_head'] * res['heads']))}, which is the water demand." 
def alt_agrees(inp, res):
    return abs(res["water_demand"] - res["demand_per_head"] * res["heads"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"water demand {_fmt(res['water_demand'])}", f"demand per head {_fmt(res['demand_per_head'])}", f"heads per hundred {_fmt(res['heads_per_100'])}", f"head in metres {_fmt(res['head_metres'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"area": rng.randrange(1000, 1000001) / 100, "density": rng.randrange(100, 3001) / 100, "heads": rng.randrange(1, 1001), "pressure": rng.randrange(100, 1601) / 100}
        res = calc_compute(inp)
        if res["water_demand"] > 10000:
            over += 1
    return f'100 seeded fire protection engineering calculators: {over} over ten thousand litres per minute of demand and {100 - over} at or under ten thousand litres per minute of demand.'

inputs = {'area': 500, 'density': 5, 'heads': 50, 'pressure': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

