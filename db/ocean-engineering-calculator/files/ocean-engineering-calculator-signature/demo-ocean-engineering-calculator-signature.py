"""Demo program for the Ocean Engineering Calculator Database (ocean-engineering-calculator-signature).
Run: python3 demo-ocean-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-engineering-calculator-signature record 1: What An Ocean Engineering Calculator Is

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
    depth = inp.get("depth_m")
    H = inp.get("wave_height_m")
    v = inp.get("current_speed_m_s")
    area = inp.get("area_m2")
    if not _is_num(depth) or depth < 0 or depth > 11000:
        return {"error": "The depth must be a number from zero to eleven thousand."}
    if not _is_num(H) or H < 0 or H > 20:
        return {"error": "The wave height must be a number from zero to twenty."}
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The current speed must be a number from zero to thirty."}
    if not _is_num(area) or area < 1 or area > 100000:
        return {"error": "The area must be a number from one to one hundred thousand."}
    hydro = _r5(1025 * 9.81 * depth / 1000)
    drag = _r5(0.5 * 1.025 * area * v * v)
    wave = _r5(H * area * 0.5)
    total = _r5(drag + wave)
    return {"depth_m": depth, "wave_height_m": H, "current_speed_m_s": v, "area_m2": area,
            "hydrostatic_kpa": hydro, "drag_kn": drag, "wave_load_kn": wave,
            "total_load_kn": total}
def _inputs_phrase(inp):
    return f"a structure at {_fmt(inp.get('depth_m'))} depth in waves of {_fmt(inp.get('wave_height_m'))} with a current of {_fmt(inp.get('current_speed_m_s'))} over {_fmt(inp.get('area_m2'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hydrostatic pressure is one thousand twenty-five times nine and eighty-one hundredths times the depth over one thousand, which is {_fmt(res['hydrostatic_kpa'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hydrostatic pressure is one thousand twenty-five times nine and eighty-one hundredths times {_fmt(inp.get('depth_m'))} over one thousand, which is {_fmt(res['hydrostatic_kpa'])}." , f"The drag is one half times one and twenty-five thousandths times {_fmt(inp.get('area_m2'))} times {_fmt(inp.get('current_speed_m_s'))} squared, which is {_fmt(res['drag_kn'])}." , f"The wave load is {_fmt(inp.get('wave_height_m'))} times {_fmt(inp.get('area_m2'))} times one half, which is {_fmt(res['wave_load_kn'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the drag plus the wave load is {_fmt(_r5(res['drag_kn'] + res['wave_load_kn']))}, which is the total load." 
def alt_agrees(inp, res):
    return abs(res["total_load_kn"] - (res["drag_kn"] + res["wave_load_kn"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hydrostatic pressure {_fmt(res['hydrostatic_kpa'])}", f"drag {_fmt(res['drag_kn'])}", f"wave load {_fmt(res['wave_load_kn'])}", f"total load {_fmt(res['total_load_kn'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 11001) / 10
        if 1025 * 9.81 * d / 1000 > 50000:
            over += 1
    return f'100 seeded structures: {over} with hydrostatic pressure over fifty thousand and {100 - over} at or under it.'

inputs = {'depth_m': 100, 'wave_height_m': 5, 'current_speed_m_s': 1.5, 'area_m2': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

