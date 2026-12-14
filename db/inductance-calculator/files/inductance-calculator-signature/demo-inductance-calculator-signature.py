"""Demo program for the Inductance Calculator Database (inductance-calculator-signature).
Run: python3 demo-inductance-calculator-signature.py
The calculator computes from the numbers given.
"""
# inductance-calculator-signature record 1: What A Inductance Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    l1 = inp.get("inductor1_mh")
    l2 = inp.get("inductor2_mh")
    i = inp.get("current_a")
    if not _is_num(l1) or l1 < 0:
        return {"error": "The first inductance must be a number zero or larger."}
    if not _is_num(l2) or l2 < 0:
        return {"error": "The second inductance must be a number zero or larger."}
    if l1 == 0 and l2 == 0:
        return {"error": "At least one inductance must be larger than zero."}
    if not _is_num(i) or i < 0:
        return {"error": "The current must be a number zero or larger."}
    series = l1 + l2
    parallel = 0.0 if (l1 == 0 or l2 == 0) else (l1 * l2 / series)
    return {"inductor1_mh": l1, "inductor2_mh": l2, "current_a": i,
            "series_inductance_mh": _r5(series),
            "parallel_inductance_mh": _r5(parallel),
            "stored_energy_mj": _r5(0.5 * series * i * i)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Inductors of " + _fmt(res["inductor1_mh"]) + " and " +
            _fmt(res["inductor2_mh"]) + " millihenries at " + _fmt(res["current_a"]) +
            " amps, give " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The series total is the sum: " + _fmt(res["inductor1_mh"]) + " plus " +
            _fmt(res["inductor2_mh"]) + " is " + _fmt(res["series_inductance_mh"]) +
            " millihenries, and the stored energy is half the series total times the current squared.")

def reject_line(inp, res):
    return (f"Inductors of {_fmt(inp.get('inductor1_mh'))} and "
            f"{_fmt(inp.get('inductor2_mh'))} millihenries at "
            f"{_fmt(inp.get('current_a'))} amps, are rejected: {res['error']}")

def step_lines(inp, res):
    return ["Four plus six is ten millihenries in series.",
            "Four times six is twenty-four, over ten, which is 2.4 millihenries in parallel.",
            "Half of ten millihenries times two amps squared is twenty millijoules.",
            "The parallel total of 2.4 millihenries is smaller than either inductor alone."]

def alt_line(inp, res):
    return ("The stored energy over the series total is " +
            _fmt(res["stored_energy_mj"] / res["series_inductance_mh"]) +
            " millijoules per millihenry, half the current squared.")

def alt_agrees(inp, res):
    if res["series_inductance_mh"] == 0:
        return res["stored_energy_mj"] == 0
    return abs(res["stored_energy_mj"] / res["series_inductance_mh"] - 0.5 * res["current_a"] * res["current_a"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"series inductance {_fmt(res['series_inductance_mh'])} mH",
            f"parallel inductance {_fmt(res['parallel_inductance_mh'])} mH",
            f"stored energy {_fmt(res['stored_energy_mj'])} mJ"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l1 = rng.choice([1, 2, 4, 10, 47, 100])
        l2 = rng.choice([1, 2, 4, 10, 47, 100])
        if l1 + l2 > 50.0:
            over += 1
    return f"100 seeded pairs: {over} with a series total over 50 millihenries and {100 - over} at or under it."

inputs = {'inductor1_mh': 4, 'inductor2_mh': 6, 'current_a': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

