"""Demo program for the Aerodynamic Coefficient Calculator Database (aerodynamic-coefficient-calculator-signature).
Run: python3 demo-aerodynamic-coefficient-calculator-signature.py
The calculator computes from the numbers given.
"""
# aerodynamic-coefficient-calculator-signature record 1: What An Aerodynamic Coefficient Calculator Is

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
    lift_n = inp.get("lift_n")
    drag_n = inp.get("drag_n")
    dynamic_pressure_pa = inp.get("dynamic_pressure_pa")
    area_m2 = inp.get("area_m2")
    if not _is_num(lift_n) or lift_n < 0.1 or lift_n > 10000000:
        return {"error": "The lift must be a number from one tenth to ten million."}
    if not _is_num(drag_n) or drag_n < 0.1 or drag_n > 10000000:
        return {"error": "The drag must be a number from one tenth to ten million."}
    if not _is_num(dynamic_pressure_pa) or dynamic_pressure_pa < 1 or dynamic_pressure_pa > 1000000:
        return {"error": "The dynamic pressure must be a number from one to one million."}
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 10000:
        return {"error": "The area must be a number from one tenth to ten thousand."}
    lift_coefficient = _r5(lift_n / (dynamic_pressure_pa * area_m2))
    drag_coefficient = _r5(drag_n / (dynamic_pressure_pa * area_m2))
    lift_to_drag = _r5(lift_n / drag_n)
    resultant_coefficient = _r5(math.sqrt(lift_coefficient * lift_coefficient + drag_coefficient * drag_coefficient))
    return {"lift_n": lift_n, "drag_n": drag_n, "dynamic_pressure_pa": dynamic_pressure_pa, "area_m2": area_m2, "lift_coefficient": lift_coefficient, "drag_coefficient": drag_coefficient, "lift_to_drag": lift_to_drag, "resultant_coefficient": resultant_coefficient}
def _inputs_phrase(inp):
    return f"a aerodynamic coefficient calculator with lift {_fmt(inp.get('lift_n'))} newtons, drag {_fmt(inp.get('drag_n'))} newtons, dynamic pressure {_fmt(inp.get('dynamic_pressure_pa'))} pascals and area {_fmt(inp.get('area_m2'))} square metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From lift {_fmt(inp.get('lift_n'))} newtons, drag {_fmt(inp.get('drag_n'))} newtons, dynamic pressure {_fmt(inp.get('dynamic_pressure_pa'))} pascals and area {_fmt(inp.get('area_m2'))} square metres, the lift coefficient is {_fmt(res['lift_coefficient'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Lift coefficient is the lift over the dynamic pressure times the area, which is {_fmt(res['lift_coefficient'])}." , f"Drag coefficient is the drag over the dynamic pressure times the area, which is {_fmt(res['drag_coefficient'])}." , f"Lift-to-drag ratio is the lift over the drag, which is {_fmt(res['lift_to_drag'])}." ]
def alt_line(inp, res):
    return f"Check the lift coefficient the other way: the lift over the dynamic pressure times the area, which is {_fmt(res['lift_n'] / (res['dynamic_pressure_pa'] * res['area_m2']))}." 
def alt_agrees(inp, res):
    return abs(res["lift_coefficient"] - (res['lift_n'] / (res['dynamic_pressure_pa'] * res['area_m2']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lift coefficient {_fmt(res['lift_coefficient'])}", f"drag coefficient {_fmt(res['drag_coefficient'])}", f"lift-to-drag ratio {_fmt(res['lift_to_drag'])}", f"resultant coefficient {_fmt(res['resultant_coefficient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100000001) / 10
        if s > 10000:
            over += 1
    return f'100 seeded aerodynamic coefficient calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'lift_n': 10000, 'drag_n': 1000, 'dynamic_pressure_pa': 5000, 'area_m2': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

