"""Demo program for the Generator Efficiency Calculator Database (generator-efficiency-calculator-signature).
Run: python3 demo-generator-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# generator-efficiency-calculator-signature record 1: What A Generator Efficiency Calculator Is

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
    pin = inp.get("input_power_w")
    pout = inp.get("output_power_w")
    v = inp.get("voltage_v")
    if not _is_num(pin) or pin <= 0:
        return {"error": "The input power must be a number larger than zero."}
    if not _is_num(pout) or pout < 0:
        return {"error": "The output power must be a number zero or larger."}
    if pout > pin:
        return {"error": "The output power must not be larger than the input power."}
    if not _is_num(v) or v <= 0:
        return {"error": "The voltage must be a number larger than zero."}
    eff = pout / pin * 100.0
    losses = pin - pout
    i = pout / v
    return {"input_power_w": pin, "output_power_w": pout, "voltage_v": v,
            "efficiency_percent": _r5(eff), "losses_w": _r5(losses),
            "output_current_a": _r5(i)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A generator taking " + _fmt(res["input_power_w"]) + " watts in and giving " +
            _fmt(res["output_power_w"]) + " watts out on " +
            _fmt(res["voltage_v"]) + " volts gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The efficiency is the output power over the input power, times one hundred: " +
            _fmt(res["output_power_w"]) + " over " + _fmt(res["input_power_w"]) +
            " times one hundred is " + _fmt(res["efficiency_percent"]) + " percent.")

def reject_line(inp, res):
    return (f"A generator taking {_fmt(inp.get('input_power_w'))} watts in and giving " +
            f"{_fmt(inp.get('output_power_w'))} watts out is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook generator takes 1000 watts in and gives 850 watts out on 230 volts.",
            "The efficiency is 850 over 1000 times one hundred, which is 85 percent.",
            "The losses are 1000 minus 850, which is 150 watts.",
            "The output current is 850 over 230, which is 3.69565 amperes."]

def alt_line(inp, res):
    return ("The output power plus the losses is " +
            _fmt(res["output_power_w"] + res["losses_w"]) +
            " watts, the same input power.")

def alt_agrees(inp, res):
    return abs((res["output_power_w"] + res["losses_w"]) - res["input_power_w"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"efficiency {_fmt(res['efficiency_percent'])} percent",
            f"losses {_fmt(res['losses_w'])} W",
            f"output current {_fmt(res['output_current_a'])} A"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pin = rng.choice([500.0, 1000.0, 2000.0, 5000.0, 10000.0])
        eff = rng.choice([0.8, 0.85, 0.9, 0.92, 0.95])
        if eff > 0.9:
            over += 1
    return f"100 seeded generators: {over} with an efficiency over 90 and {100 - over} at or under it."

inputs = {'input_power_w': 1000, 'output_power_w': 850, 'voltage_v': 230}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

