"""Demo program for the Urban Planning Calculator Database (urban-planning-calculator-signature).
Run: python3 demo-urban-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# urban-planning-calculator-signature record 1: What A Urban Planning Calculator Is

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
    area_km2 = inp.get("area_km2")
    green_pct = inp.get("green_pct")
    plots = inp.get("plots")
    if not _is_num(area_km2) or area_km2 < 1 or area_km2 > 100000:
        return {"error": "The area must be a number from one to one hundred thousand."}
    if not _is_num(green_pct) or green_pct < 0 or green_pct > 100:
        return {"error": "The green share must be a number from zero to one hundred."}
    if not _is_whole(plots) or plots < 1 or plots > 1000000:
        return {"error": "The plots must be a whole number from one to one million."}
    green_area_km2 = _r5(area_km2 * green_pct / 100)
    built_area_km2 = _r5(area_km2 - green_area_km2)
    plot_size_m2 = _r5(built_area_km2 * 1000000 / plots)
    plots_per_km2 = _r5(plots / area_km2)
    return {"area_km2": area_km2, "green_pct": green_pct, "plots": int(plots), "green_area_km2": green_area_km2, "built_area_km2": built_area_km2, "plot_size_m2": plot_size_m2, "plots_per_km2": plots_per_km2}
def _inputs_phrase(inp):
    return f"a district of {_fmt(inp.get('area_km2'))} square kilometres with a green share of {_fmt(inp.get('green_pct'))} and {_fmt(inp.get('plots'))} plots" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The green area is {_fmt(inp.get('area_km2'))} times {_fmt(inp.get('green_pct'))} over one hundred, which is {_fmt(res['green_area_km2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The green area is the area times the green share over one hundred, which is {_fmt(res['green_area_km2'])}." , f"The built area is the area minus the green area, which is {_fmt(res['built_area_km2'])}." , f"The plot size is the built area times one million over the plots, which is {_fmt(res['plot_size_m2'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the green area plus the built area is {_fmt(_r5(res['green_area_km2'] + res['built_area_km2']))}, which is the area." 
def alt_agrees(inp, res):
    return abs(_r5(res["green_area_km2"] + res["built_area_km2"]) - res["area_km2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"green area {_fmt(res['green_area_km2'])}", f"built area {_fmt(res['built_area_km2'])}", f"plot size {_fmt(res['plot_size_m2'])}", f"plots per square kilometre {_fmt(res['plots_per_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "area_km2": rng.randrange(100, 10000001) / 100.0,
        "green_pct": rng.randrange(0, 10001) / 100.0,
        "plots": rng.randrange(1, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["green_area_km2"] > 10:
            over += 1
    return f'100 seeded urban planning calculators: {over} with a green area over ten square kilometres and {100 - over} at or under it.'

inputs = {'area_km2': 100, 'green_pct': 30, 'plots': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

