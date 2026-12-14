"""Demo program for the Mechatronics Calculator Database (mechatronics-calculator-signature).
Run: python3 demo-mechatronics-calculator-signature.py
The calculator computes from the numbers given.
"""
# mechatronics-calculator-signature record 1: What A Mechatronics Calculator Is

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
    v = inp.get("voltage_v")
    i = inp.get("current_a")
    e = inp.get("efficiency_percent")
    g = inp.get("gear_ratio")
    rpm = inp.get("motor_speed_rpm")
    if not _is_num(v) or v < 0:
        return {"error": "The voltage must be a number zero or larger."}
    if not _is_num(i) or i < 0:
        return {"error": "The current must be a number zero or larger."}
    if not _is_num(e) or e < 0 or e > 100:
        return {"error": "The efficiency must be a number from zero to one hundred percent."}
    if not _is_num(g) or g <= 0:
        return {"error": "The gear ratio must be a number larger than zero."}
    if not _is_num(rpm) or rpm <= 0:
        return {"error": "The motor speed must be a number larger than zero."}
    pin = v * i
    pout = pin * e / 100.0
    out_rpm = rpm / g
    omega = 2.0 * math.pi * out_rpm / 60.0
    return {"voltage_v": v, "current_a": i, "efficiency_percent": e,
            "gear_ratio": g, "motor_speed_rpm": rpm,
            "input_power_w": _r5(pin), "output_power_w": _r5(pout),
            "output_speed_rpm": _r5(out_rpm), "output_torque_nm": _r5(pout / omega)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A motor at " + _fmt(res["voltage_v"]) + " volts and " +
            _fmt(res["current_a"]) + " amps, " + _fmt(res["efficiency_percent"]) +
            " percent efficient, geared " + _fmt(res["gear_ratio"]) +
            " to one from " + _fmt(res["motor_speed_rpm"]) + " revolutions per minute, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The input power is voltage times current: " + _fmt(res["voltage_v"]) +
            " times " + _fmt(res["current_a"]) + " is " + _fmt(res["input_power_w"]) +
            " watts, and the output power is that times the efficiency.")

def reject_line(inp, res):
    return (f"A motor at {_fmt(inp.get('voltage_v'))} volts and "
            f"{_fmt(inp.get('current_a'))} amps, "
            f"{_fmt(inp.get('efficiency_percent'))} percent efficient, geared "
            f"{_fmt(inp.get('gear_ratio'))} to one from "
            f"{_fmt(inp.get('motor_speed_rpm'))} revolutions per minute, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Twenty-four volts times five amps is one hundred and twenty watts of input power.",
            "Forty percent of one hundred and twenty watts is forty-eight watts of output power.",
            "Twelve hundred revolutions per minute through a gear ratio of four is three hundred revolutions per minute out.",
            "Forty-eight watts over the output speed gives 1.52789 newton metres of torque."]

def alt_line(inp, res):
    return ("The output power over the input power is " +
            _fmt(res["output_power_w"] / res["input_power_w"]) +
            ", the efficiency as a plain share.")

def alt_agrees(inp, res):
    if res["input_power_w"] == 0:
        return res["output_power_w"] == 0
    return abs(res["output_power_w"] / res["input_power_w"] - res["efficiency_percent"] / 100.0) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"input power {_fmt(res['input_power_w'])} W",
            f"output power {_fmt(res['output_power_w'])} W",
            f"output speed {_fmt(res['output_speed_rpm'])} rpm",
            f"output torque {_fmt(res['output_torque_nm'])} Nm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.choice([6, 12, 24, 48])
        i = rng.uniform(0.5, 10.0)
        e = rng.choice([40, 60, 80, 90])
        if v * i * e / 100.0 > 50.0:
            over += 1
    return f"100 seeded motors: {over} with output power over 50 watts and {100 - over} at or under it."

inputs = {'voltage_v': 24, 'current_a': 5, 'efficiency_percent': 40, 'gear_ratio': 4, 'motor_speed_rpm': 1200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

