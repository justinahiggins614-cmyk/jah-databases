"""Demo program for the Computational Architecture Calculator Database (computational-architecture-calculator-signature).
Run: python3 demo-computational-architecture-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-architecture-calculator-signature record 1: What A Computational Architecture Calculator Is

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
    floors = inp.get("floors")
    area = inp.get("area_per_floor")
    eff = inp.get("efficiency")
    if not _is_whole(floors) or floors < 1 or floors > 100:
        return {"error": "The floors must be a whole number from one to one hundred."}
    if not _is_num(area) or area < 1 or area > 10000:
        return {"error": "The area per floor must be a number from one to ten thousand."}
    if not _is_num(eff) or eff < 0.01 or eff > 1:
        return {"error": "The efficiency must be a number from one hundredth to one."}
    floors = int(floors)
    gross = _r5(floors * area)
    net = _r5(gross * eff)
    footprint = _r5(area)
    volume = _r5(gross * 3)
    return {"floors": floors, "area_per_floor": _r5(area), "efficiency": _r5(eff),
            "gross_area": gross, "net_area": net, "footprint": footprint, "volume_m3": volume}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('floors'))} floors of {_fmt(inp.get('area_per_floor'))} square metres "
            f"with an efficiency of {_fmt(inp.get('efficiency'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The gross area is the floors times the area per floor, which is "
            f"{_fmt(res['floors'])} times {_fmt(res['area_per_floor'])}, which is "
            f"{_fmt(res['gross_area'])} square metres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The gross area is {_fmt(inp.get('floors'))} times {_fmt(inp.get('area_per_floor'))}, which is {_fmt(res['gross_area'])} square metres.",
            f"The net area is {_fmt(res['gross_area'])} times {_fmt(inp.get('efficiency'))}, which is {_fmt(res['net_area'])} square metres.",
            f"The volume is {_fmt(res['gross_area'])} times three, which is {_fmt(res['volume_m3'])} cubic metres."]

def alt_line(inp, res):
    return (f"Work it from the gross area: {_fmt(res['gross_area'])} times {_fmt(res['efficiency'])} "
            f"is {_fmt(res['net_area'])}, the net area.")

def alt_agrees(inp, res):
    return _r5(res["gross_area"] * res["efficiency"]) == res["net_area"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gross area {_fmt(res['gross_area'])} square metres",
            f"net area {_fmt(res['net_area'])} square metres",
            f"footprint {_fmt(res['footprint'])} square metres",
            f"volume {_fmt(res['volume_m3'])} cubic metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        floors = rng.randrange(1, 21)
        area = rng.randrange(100, 1001)
        gross = _r5(floors * area)
        if gross > 5000:
            over += 1
    return f"100 seeded buildings: {over} with a gross area over five thousand square metres and {100 - over} at or under it."

inputs = {'floors': 4, 'area_per_floor': 400, 'efficiency': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

