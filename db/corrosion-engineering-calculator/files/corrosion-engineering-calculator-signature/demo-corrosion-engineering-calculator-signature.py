"""Demo program for the Corrosion Engineering Calculator Database (corrosion-engineering-calculator-signature).
Run: python3 demo-corrosion-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# corrosion-engineering-calculator-signature record 1: What A Corrosion Engineering Calculator Is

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
    rate = inp.get("rate")
    thick = inp.get("thickness")
    area = inp.get("area")
    if not _is_num(rate) or rate < 0.001 or rate > 10:
        return {"error": "The corrosion rate must be a number from one thousandth to ten."}
    if not _is_num(thick) or thick < 1 or thick > 100:
        return {"error": "The thickness must be a number from one to one hundred."}
    if not _is_num(area) or area < 0.1 or area > 1000:
        return {"error": "The area must be a number from one tenth to one thousand."}
    life = _r5(thick / rate)
    mass_loss = _r5(rate * area * 7.85)
    remain = _r5(max(0, thick - 10 * rate))
    used = _r5(10 * rate / thick * 100)
    return {"rate": rate, "thickness": thick, "area": area,
            "life_years": life, "mass_loss": mass_loss,
            "remaining_thickness": remain, "used_pct": used}
def _inputs_phrase(inp):
    return f"a plate {_fmt(inp.get('thickness'))} millimetres thick with a corrosion rate of {_fmt(inp.get('rate'))} millimetres per year over {_fmt(inp.get('area'))} square metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The life is {_fmt(inp.get('thickness'))} over {_fmt(inp.get('rate'))}, which is {_fmt(res['life_years'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The life is {_fmt(inp.get('thickness'))} over {_fmt(inp.get('rate'))}, which is {_fmt(res['life_years'])}." , f"The mass loss is {_fmt(inp.get('rate'))} times {_fmt(inp.get('area'))} times seven point eight five, which is {_fmt(res['mass_loss'])}." , f"The remaining thickness is {_fmt(inp.get('thickness'))} minus ten times {_fmt(inp.get('rate'))}, which is {_fmt(res['remaining_thickness'])}." ]
def alt_line(inp, res):
    return f"Check the life the other way: the remaining thickness over the rate plus ten is {_fmt(_r5(res['remaining_thickness'] / res['rate'] + 10))}, which is close to the life." 
def alt_agrees(inp, res):
    return abs(res["life_years"] - (res["remaining_thickness"] / res["rate"] + 10)) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"life in years {_fmt(res['life_years'])}", f"mass loss {_fmt(res['mass_loss'])}", f"remaining thickness {_fmt(res['remaining_thickness'])}", f"used percent {_fmt(res['used_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.randrange(1, 10001) / 1000
        thickness = rng.randrange(100, 10001) / 100
        area = rng.randrange(10, 100001) / 100
        inp = {"rate": rate, "thickness": thickness, "area": area}
        res = calc_compute(inp)
        if res["life_years"] > 50:
            over += 1
    return f'100 seeded corrosion engineering calculators: {over} over fifty years of life and {100 - over} at or under fifty years of life.'

inputs = {'rate': 0.5, 'thickness': 10, 'area': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

