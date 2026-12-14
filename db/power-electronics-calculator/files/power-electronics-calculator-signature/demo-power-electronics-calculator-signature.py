"""Demo program for the Power Electronics Calculator Database (power-electronics-calculator-signature).
Run: python3 demo-power-electronics-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-electronics-calculator-signature record 1: What A Power Electronics Calculator Is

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
    vin = inp.get("input_voltage_v")
    vout = inp.get("output_voltage_v")
    iout = inp.get("load_current_a")
    freq = inp.get("switching_frequency_khz")
    ind = inp.get("inductance_uh")
    if not _is_num(vin) or vin <= 0:
        return {"error": "The input voltage must be a number larger than zero."}
    if not _is_num(vout) or vout <= 0:
        return {"error": "The output voltage must be a number larger than zero."}
    if vout > vin:
        return {"error": "The output voltage must not be larger than the input voltage."}
    if not _is_num(iout) or iout < 0:
        return {"error": "The load current must be a number zero or larger."}
    if not _is_num(freq) or freq <= 0:
        return {"error": "The switching frequency must be a number larger than zero."}
    if not _is_num(ind) or ind <= 0:
        return {"error": "The inductance must be a number larger than zero."}
    d = vout / vin
    p = vout * iout
    ripple = vout * (1.0 - d) / (ind * 1e-6 * freq * 1000.0)
    return {"input_voltage_v": vin, "output_voltage_v": vout,
            "load_current_a": iout, "switching_frequency_khz": freq,
            "inductance_uh": ind, "duty_cycle": _r5(d),
            "output_power_w": _r5(p), "current_ripple_a": _r5(ripple)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A buck converter taking " + _fmt(res["input_voltage_v"]) + " volts in and giving " +
            _fmt(res["output_voltage_v"]) + " volts out, at a load of " +
            _fmt(res["load_current_a"]) + " amperes, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The duty cycle is the output voltage over the input voltage: " +
            _fmt(res["output_voltage_v"]) + " over " + _fmt(res["input_voltage_v"]) +
            " is " + _fmt(res["duty_cycle"]) + ".")

def reject_line(inp, res):
    return (f"A buck converter taking {_fmt(inp.get('input_voltage_v'))} volts in and giving " +
            f"{_fmt(inp.get('output_voltage_v'))} volts out is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook converter takes 24 volts in and gives 12 volts out, at a load of 2 amperes.",
            "The duty cycle is 12 over 24, which is 0.5.",
            "The output power is 12 times 2, which is 24 watts.",
            "The ripple is 12 times one minus 0.5, over the inductance times the frequency, which is 0.6 amperes."]

def alt_line(inp, res):
    return ("The input power times the duty cycle is " +
            _fmt(res["input_voltage_v"] * res["load_current_a"] * res["duty_cycle"]) +
            " watts, the same output power when the load current is steady.")

def alt_agrees(inp, res):
    return abs(res["input_voltage_v"] * res["load_current_a"] * res["duty_cycle"] - res["output_power_w"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"duty cycle {_fmt(res['duty_cycle'])}",
            f"output power {_fmt(res['output_power_w'])} W",
            f"current ripple {_fmt(res['current_ripple_a'])} A"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vin = rng.choice([5.0, 12.0, 24.0, 48.0])
        vout = vin * rng.choice([0.25, 0.5, 0.75])
        if vout / vin > 0.4:
            over += 1
    return f"100 seeded converters: {over} with a duty cycle over 0.4 and {100 - over} at or under it."

inputs = {'input_voltage_v': 24, 'output_voltage_v': 12, 'load_current_a': 2, 'switching_frequency_khz': 100, 'inductance_uh': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

