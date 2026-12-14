"""Demo program for the Aircraft Range Calculator Database (aircraft-range-calculator-signature).
Run: python3 demo-aircraft-range-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-range-calculator-signature record 1: What A Aircraft Range Calculator Is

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
    v = inp.get("cruise_speed_kmh")
    c = inp.get("fuel_consumption_per_hour")
    ld = inp.get("lift_to_drag")
    w0 = inp.get("initial_weight")
    w1 = inp.get("final_weight")
    if not _is_whole(v) or v < 100 or v > 2000:
        return {"error": "The cruise speed must be a whole number from one hundred to two thousand."}
    if not _is_num(c) or c < 0.1 or c > 2:
        return {"error": "The fuel consumption must be a number from one tenth to two."}
    if not _is_num(ld) or ld < 1 or ld > 30:
        return {"error": "The lift to drag must be a number from one to thirty."}
    if not _is_whole(w0) or w0 < 1000 or w0 > 500000:
        return {"error": "The initial weight must be a whole number from one thousand to five hundred thousand."}
    if not _is_whole(w1) or w1 < 1000 or w1 > 500000:
        return {"error": "The final weight must be a whole number from one thousand to five hundred thousand."}
    if w1 > w0:
        return {"error": "The final weight cannot be more than the initial weight."}
    v = int(v)
    w0 = int(w0)
    w1 = int(w1)
    ratio = _r5(math.log(w0 / w1)) if w0 > w1 else 0.0
    rng = _r5(v / c * ld * ratio)
    rng_nm = _r5(rng / 1.852)
    endurance = _r5(rng / v) if v > 0 else 0.0
    fuel_frac = _r5((w0 - w1) / w0)
    return {"cruise_speed_kmh": v, "fuel_consumption_per_hour": _r5(c),
            "lift_to_drag": _r5(ld), "initial_weight": w0, "final_weight": w1,
            "log_weight_ratio": ratio, "range_km": rng, "range_nm": rng_nm,
            "endurance_hours": endurance, "fuel_fraction": fuel_frac}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('cruise_speed_kmh'))} kilometres per hour with consumption "
            f"{_fmt(inp.get('fuel_consumption_per_hour'))} per hour, lift to drag "
            f"{_fmt(inp.get('lift_to_drag'))}, from {_fmt(inp.get('initial_weight'))} "
            f"to {_fmt(inp.get('final_weight'))} kilograms")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The range is the speed over the consumption times the lift to drag "
            f"times the logarithm of the weight ratio, which is "
            f"{_fmt(res['range_km'])} kilometres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The logarithm of the weight ratio is {_fmt(res['log_weight_ratio'])}.",
            f"The range is {_fmt(inp.get('cruise_speed_kmh'))} over {_fmt(inp.get('fuel_consumption_per_hour'))} times {_fmt(inp.get('lift_to_drag'))} times {_fmt(res['log_weight_ratio'])}, which is {_fmt(res['range_km'])} kilometres.",
            f"The endurance is {_fmt(res['range_km'])} over {_fmt(inp.get('cruise_speed_kmh'))}, which is {_fmt(res['endurance_hours'])} hours."]

def alt_line(inp, res):
    return (f"Check the endurance: the range over the speed is {_fmt(res['range_km'])} "
            f"over {_fmt(inp.get('cruise_speed_kmh'))}, which is {_fmt(res['endurance_hours'])} hours.")

def alt_agrees(inp, res):
    return _r5(res["range_km"] / res["cruise_speed_kmh"]) == res["endurance_hours"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"weight ratio logarithm {_fmt(res['log_weight_ratio'])}",
            f"range {_fmt(res['range_km'])} kilometres",
            f"range {_fmt(res['range_nm'])} nautical miles",
            f"endurance {_fmt(res['endurance_hours'])} hours",
            f"fuel fraction {_fmt(res['fuel_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(400, 1001)
        c = rng.randrange(30, 91) / 100.0
        ld = rng.randrange(800, 2001) / 100.0
        w0 = rng.randrange(50000, 100001)
        w1 = rng.randrange(30000, 50001)
        ratio = _r5(math.log(w0 / w1))
        r = _r5(v / c * ld * ratio)
        if r > 5000:
            over += 1
    return f"100 seeded flights: {over} with a range over five thousand kilometres and {100 - over} at or under it."

inputs = {'cruise_speed_kmh': 800, 'fuel_consumption_per_hour': 0.6, 'lift_to_drag': 15, 'initial_weight': 70000, 'final_weight': 55000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

