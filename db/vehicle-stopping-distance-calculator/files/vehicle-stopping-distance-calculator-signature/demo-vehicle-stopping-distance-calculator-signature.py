"""Demo program for the Vehicle Stopping Distance Calculator Database (vehicle-stopping-distance-calculator-signature).
Run: python3 demo-vehicle-stopping-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# vehicle-stopping-distance-calculator-signature record 1: What A Vehicle Stopping Distance Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    v = inp.get("speed_kmh")
    t = inp.get("reaction_time")
    mu = inp.get("friction")
    if not _is_num(v) or v < 0.01 or v > 500:
        return {"error": "The speed must be a number from one hundredth to five hundred kilometres an hour."}
    if not _is_num(t) or t < 0 or t > 10:
        return {"error": "The reaction time must be a number from zero to ten seconds."}
    if not _is_num(mu) or mu < 0.01 or mu > 1:
        return {"error": "The friction must be a number from one hundredth to one."}
    vms = _r5(v / 3.6)
    react = _r5(vms * t)
    brake = _r5(vms * vms / (2 * 9.81 * mu))
    return {"speed_kmh": v, "reaction_time": t, "friction": mu,
            "speed_ms": vms,
            "reaction_distance": react,
            "braking_distance": brake,
            "total_distance": _r5(react + brake)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('speed_kmh'))} kilometres an hour with {_fmt(inp.get('reaction_time'))} seconds "
            f"of reaction and friction {_fmt(inp.get('friction'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The stopping distance is {_fmt(res['reaction_distance'])} reaction plus "
            f"{_fmt(res['braking_distance'])} braking, which is {_fmt(res['total_distance'])} metres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The speed is {_fmt(inp.get('speed_kmh'))} over three and six tenths, which is {_fmt(res['speed_ms'])} metres a second.",
            f"The reaction distance is {_fmt(res['speed_ms'])} times {_fmt(inp.get('reaction_time'))}, which is {_fmt(res['reaction_distance'])} metres.",
            f"The braking distance is {_fmt(res['speed_ms'])} squared over twice nine and eighty-one hundredths times {_fmt(inp.get('friction'))}, which is {_fmt(res['braking_distance'])} metres."]

def alt_line(inp, res):
    return ("Work the stop the other way, by adding the reaction distance to the braking "
            "distance, and the sum agrees with the total.")

def alt_agrees(inp, res):
    return abs(res["total_distance"] - (res["reaction_distance"] + res["braking_distance"])) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"speed {_fmt(res['speed_ms'])}",
            f"reaction distance {_fmt(res['reaction_distance'])}",
            f"braking distance {_fmt(res['braking_distance'])}",
            f"total distance {_fmt(res['total_distance'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = (1 + rng.randrange(50000)) / 100
        t = rng.randrange(0, 1001) / 100
        mu = (1 + rng.randrange(100)) / 100
        res = calc_compute({"speed_kmh": v, "reaction_time": t, "friction": mu})
        if "error" not in res and res["total_distance"] > 50:
            over += 1
    return f"100 seeded stops: {over} with a total distance over fifty metres and {100 - over} at or under it."

inputs = {'speed_kmh': 72, 'reaction_time': 1.5, 'friction': 0.7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

