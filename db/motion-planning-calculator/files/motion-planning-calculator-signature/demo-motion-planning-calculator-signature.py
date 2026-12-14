"""Demo program for the Motion Planning Calculator Database (motion-planning-calculator-signature).
Run: python3 demo-motion-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# motion-planning-calculator-signature record 1: What A Motion Planning Calculator Is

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
    d = inp.get("distance")
    vmax = inp.get("vmax")
    a = inp.get("accel")
    if not _is_num(d) or d <= 0:
        return {"error": "The distance must be a number greater than zero."}
    if not _is_num(vmax) or vmax <= 0:
        return {"error": "The maximum velocity must be a number greater than zero."}
    if not _is_num(a) or a <= 0:
        return {"error": "The acceleration must be a number greater than zero."}
    t_acc = _r5(vmax / a)
    d_acc = _r5(0.5 * a * t_acc * t_acc)
    if d < 2 * d_acc:
        peak = _r5(math.sqrt(d * a))
        return {"distance": d, "vmax": vmax, "accel": a,
                "t_acc": t_acc, "d_acc": d_acc, "t_cruise": 0.0,
                "t_total": _r5(2 * math.sqrt(d / a)), "peak_velocity": peak}
    t_cruise = _r5((d - 2 * d_acc) / vmax)
    return {"distance": d, "vmax": vmax, "accel": a,
            "t_acc": t_acc, "d_acc": d_acc, "t_cruise": t_cruise,
            "t_total": _r5(2 * t_acc + t_cruise), "peak_velocity": vmax}

def _inputs_phrase(inp):
    return (f"A distance of {_fmt(inp.get('distance'))} at a maximum velocity of "
            f"{_fmt(inp.get('vmax'))} with an acceleration of {_fmt(inp.get('accel'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The acceleration time is {_fmt(inp.get('vmax'))} over {_fmt(inp.get('accel'))}, "
            f"which is {_fmt(res['t_acc'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The acceleration time is {_fmt(inp.get('vmax'))} over {_fmt(inp.get('accel'))}, which is {_fmt(res['t_acc'])}.",
            f"The acceleration distance is half the acceleration times the acceleration time squared, which is {_fmt(res['d_acc'])}.",
            f"The total time is {_fmt(res['t_total'])} with a peak velocity of {_fmt(res['peak_velocity'])}."]

def alt_line(inp, res):
    if res["t_cruise"] == 0 and res["peak_velocity"] != inp.get("vmax"):
        return (f"Work it the other way: the peak velocity squared over the acceleration is "
                f"{_fmt(_r5(res['peak_velocity'] * res['peak_velocity'] / inp.get('accel')))}, the distance.")
    return (f"Work it the other way: twice the acceleration distance plus the cruise time "
            f"times the peak velocity is {_fmt(_r5(2 * res['d_acc'] + res['t_cruise'] * res['peak_velocity']))}, the distance.")

def alt_agrees(inp, res):
    if res["t_cruise"] == 0 and res["peak_velocity"] != inp.get("vmax"):
        return _r5(res["peak_velocity"] * res["peak_velocity"] / inp.get("accel")) == inp.get("distance")
    return _r5(2 * res["d_acc"] + res["t_cruise"] * res["peak_velocity"]) == inp.get("distance")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total time {_fmt(res['t_total'])}",
            f"peak velocity {_fmt(res['peak_velocity'])}",
            f"cruise time {_fmt(res['t_cruise'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = (rng.randrange(10, 100)) * 10
        vmax = (rng.randrange(1, 10)) * 10
        a = (rng.randrange(1, 10)) * 5
        if d / vmax > 10:
            over += 1
    return f"100 seeded trips: {over} with a cruise time above ten and {100 - over} at or under it."

inputs = {'distance': 100, 'vmax': 10, 'accel': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

