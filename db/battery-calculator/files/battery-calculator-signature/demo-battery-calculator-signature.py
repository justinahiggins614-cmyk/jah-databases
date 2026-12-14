"""Demo program for the Battery Calculator Database (battery-calculator-signature).
Run: python3 demo-battery-calculator-signature.py
The calculator computes from the numbers given.
"""
# battery-calculator-signature record 1: What A Battery Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for beam inertias,
    # viscosities, and other tiny values, where 5-decimal printing loses
    # precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    ah = inp.get("capacity_ah")
    v = inp.get("voltage_v")
    i = inp.get("load_current_a")
    if not _is_num(ah) or ah < 0:
        return {"error": "The capacity must be a number zero or larger."}
    if not _is_num(v) or v <= 0:
        return {"error": "The voltage must be a number larger than zero."}
    if not _is_num(i) or i < 0:
        return {"error": "The load current must be a number zero or larger."}
    energy = ah * v
    runtime = (ah / i) if i > 0 else None
    p = v * i
    return {"capacity_ah": ah, "voltage_v": v, "load_current_a": i,
            "energy_wh": _r5(energy),
            "runtime_hours": _r5(runtime) if runtime is not None else None,
            "power_w": _r5(p)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["runtime_hours"] is None:
        return ("A battery of " + _fmt(res["capacity_ah"]) + " amp hours at " +
                _fmt(res["voltage_v"]) + " volts, with no load current, gives " +
                ", ".join(segments(res)) + ".")
    return ("A battery of " + _fmt(res["capacity_ah"]) + " amp hours at " +
            _fmt(res["voltage_v"]) + " volts, at a load of " +
            _fmt(res["load_current_a"]) + " amperes, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The energy is the capacity times the voltage: " +
            _fmt(res["capacity_ah"]) + " times " + _fmt(res["voltage_v"]) +
            " is " + _fmt(res["energy_wh"]) + " watt hours.")

def reject_line(inp, res):
    return (f"A battery of {_fmt(inp.get('capacity_ah'))} amp hours at " +
            f"{_fmt(inp.get('voltage_v'))} volts is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook battery holds 100 amp hours at 12 volts, at a load of 5 amperes.",
            "The energy is 100 times 12, which is 1200 watt hours.",
            "The runtime is 100 over 5, which is 20 hours.",
            "The power is 12 times 5, which is 60 watts."]

def alt_line(inp, res):
    return ("The energy over the runtime is " +
            _fmt(res["energy_wh"] / res["runtime_hours"]) +
            " watts, the same power.")

def alt_agrees(inp, res):
    return abs(res["energy_wh"] / res["runtime_hours"] - res["power_w"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy {_fmt(res['energy_wh'])} Wh",
            f"runtime {_fmt(res['runtime_hours'])} hours",
            f"power {_fmt(res['power_w'])} W"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ah = rng.choice([10.0, 50.0, 100.0, 200.0])
        i = rng.choice([1.0, 2.0, 5.0, 10.0, 25.0])
        if ah / i > 10.0:
            over += 1
    return f"100 seeded batteries: {over} with a runtime over 10 and {100 - over} at or under it."

inputs = {'capacity_ah': 100, 'voltage_v': 12, 'load_current_a': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

