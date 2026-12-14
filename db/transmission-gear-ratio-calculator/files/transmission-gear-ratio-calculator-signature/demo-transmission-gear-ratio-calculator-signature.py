"""Demo program for the Transmission Gear Ratio Calculator Database (transmission-gear-ratio-calculator-signature).
Run: python3 demo-transmission-gear-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# transmission-gear-ratio-calculator-signature record 1: What A Transmission Gear Ratio Calculator Is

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
    rpm = inp.get("engine_rpm")
    gear = inp.get("gear_ratio")
    final = inp.get("final_drive")
    tire = inp.get("tire_diameter_in")
    if not _is_whole(rpm) or rpm < 0 or rpm > 10000:
        return {"error": "The engine speed must be a whole number from zero to ten thousand."}
    if not _is_num(gear) or gear < 0.1 or gear > 10:
        return {"error": "The gear ratio must be a number from one tenth to ten."}
    if not _is_num(final) or final < 1 or final > 10:
        return {"error": "The final drive must be a number from one to ten."}
    if not _is_num(tire) or tire < 10 or tire > 50:
        return {"error": "The tire diameter must be a number from ten to fifty."}
    overall = _r5(gear * final)
    wheel = _r5(rpm / overall)
    circ = _r5(math.pi * tire)
    speed = _r5(wheel * circ * 60 / 63360)
    return {"engine_rpm": int(rpm), "gear_ratio": _r5(gear), "final_drive": _r5(final),
            "tire_diameter_in": _r5(tire), "overall_ratio": overall,
            "wheel_rpm": wheel, "circumference_in": circ, "speed_mph": speed}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('engine_rpm'))} engine revolutions per minute with gear "
            f"{_fmt(inp.get('gear_ratio'))}, final drive {_fmt(inp.get('final_drive'))}, "
            f"and a {_fmt(inp.get('tire_diameter_in'))} inch tire")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The overall ratio is the gear ratio times the final drive, which is "
            f"{_fmt(inp.get('gear_ratio'))} times {_fmt(inp.get('final_drive'))}, which is "
            f"{_fmt(res['overall_ratio'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The overall ratio is {_fmt(inp.get('gear_ratio'))} times {_fmt(inp.get('final_drive'))}, which is {_fmt(res['overall_ratio'])}.",
            f"The wheel speed is {_fmt(inp.get('engine_rpm'))} over {_fmt(res['overall_ratio'])}, which is {_fmt(res['wheel_rpm'])} revolutions per minute.",
            f"The circumference is pi times {_fmt(inp.get('tire_diameter_in'))}, which is {_fmt(res['circumference_in'])} inches."]

def alt_line(inp, res):
    return (f"Work it from the wheel speed: {_fmt(res['wheel_rpm'])} times "
            f"{_fmt(res['circumference_in'])} times sixty over sixty-three thousand three "
            f"hundred and sixty is {_fmt(res['speed_mph'])} miles per hour.")

def alt_agrees(inp, res):
    return _r5(res["wheel_rpm"] * res["circumference_in"] * 60 / 63360) == res["speed_mph"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"overall ratio {_fmt(res['overall_ratio'])}",
            f"wheel speed {_fmt(res['wheel_rpm'])} revolutions per minute",
            f"circumference {_fmt(res['circumference_in'])} inches",
            f"road speed {_fmt(res['speed_mph'])} miles per hour"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rpm = rng.randrange(1000, 6001)
        gear = rng.randrange(50, 401) / 100.0
        final = rng.randrange(300, 501) / 100.0
        tire = rng.randrange(2000, 3001) / 100.0
        overall = _r5(gear * final)
        wheel = _r5(rpm / overall)
        circ = _r5(math.pi * tire)
        speed = _r5(wheel * circ * 60 / 63360)
        if speed > 60:
            over += 1
    return f"100 seeded gear sets: {over} with a road speed over sixty miles per hour and {100 - over} at or under it."

inputs = {'engine_rpm': 3000, 'gear_ratio': 1, 'final_drive': 3.73, 'tire_diameter_in': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

