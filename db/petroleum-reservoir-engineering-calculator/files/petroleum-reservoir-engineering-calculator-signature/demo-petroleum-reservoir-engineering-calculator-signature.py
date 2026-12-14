"""Demo program for the Petroleum Reservoir Engineering Calculator Database (petroleum-reservoir-engineering-calculator-signature).
Run: python3 demo-petroleum-reservoir-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# petroleum-reservoir-engineering-calculator-signature record 1: What A Petroleum Reservoir Engineering Calculator Is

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
    thick = inp.get("thickness")
    por = inp.get("porosity")
    sat = inp.get("saturation")
    if not _is_num(area) or area < 10 or area > 10000:
        return {"error": "The area must be a number from ten to ten thousand."}
    if not _is_num(thick) or thick < 1 or thick > 500:
        return {"error": "The thickness must be a number from one to five hundred."}
    if not _is_num(por) or por < 0.05 or por > 0.4:
        return {"error": "The porosity must be a number from five hundredths to four tenths."}
    if not _is_num(sat) or sat < 0.1 or sat > 0.9:
        return {"error": "The saturation must be a number from one tenth to nine tenths."}
    pore = _r5(7758 * area * thick * por)
    ooip = _r5(pore * sat)
    rec = _r5(ooip * 0.3)
    water = _r5(pore * (1 - sat))
    return {"area": area, "thickness": thick, "porosity": por, "saturation": sat,
            "pore_volume": pore, "ooip": ooip,
            "recoverable_oil": rec, "water_volume": water}
def _inputs_phrase(inp):
    return f"a reservoir of {_fmt(inp.get('area'))} acres, {_fmt(inp.get('thickness'))} feet thick, with porosity {_fmt(inp.get('porosity'))} and saturation {_fmt(inp.get('saturation'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pore volume is seven thousand seven hundred and fifty-eight times {_fmt(inp.get('area'))} times {_fmt(inp.get('thickness'))} times {_fmt(inp.get('porosity'))}, which is {_fmt(res['pore_volume'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pore volume is seven thousand seven hundred and fifty-eight times {_fmt(inp.get('area'))} times {_fmt(inp.get('thickness'))} times {_fmt(inp.get('porosity'))}, which is {_fmt(res['pore_volume'])}." , f"The oil in place is {_fmt(res['pore_volume'])} times {_fmt(inp.get('saturation'))}, which is {_fmt(res['ooip'])}." , f"The recoverable oil is {_fmt(res['ooip'])} times three tenths, which is {_fmt(res['recoverable_oil'])}." ]
def alt_line(inp, res):
    return f"Check the pore volume the other way: the oil in place plus the water volume is {_fmt(_r5(res['ooip'] + res['water_volume']))}, which is close to the pore volume." 
def alt_agrees(inp, res):
    return abs(res["pore_volume"] - (res["ooip"] + res["water_volume"])) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pore volume {_fmt(res['pore_volume'])}", f"oil in place {_fmt(res['ooip'])}", f"recoverable oil {_fmt(res['recoverable_oil'])}", f"water volume {_fmt(res['water_volume'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"area": rng.randrange(1000, 1000001) / 100, "thickness": rng.randrange(100, 50001) / 100, "porosity": rng.randrange(5, 41) / 100, "saturation": rng.randrange(10, 91) / 100}
        res = calc_compute(inp)
        if res["ooip"] > 100000000:
            over += 1
    return f'100 seeded petroleum reservoir engineering calculators: {over} over one hundred million barrels of oil in place and {100 - over} at or under one hundred million barrels of oil in place.'

inputs = {'area': 640, 'thickness': 20, 'porosity': 0.2, 'saturation': 0.35}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

