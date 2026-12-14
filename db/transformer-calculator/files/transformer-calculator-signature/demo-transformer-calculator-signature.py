"""Demo program for the Transformer Calculator Database (transformer-calculator-signature).
Run: python3 demo-transformer-calculator-signature.py
The calculator computes from the numbers given.
"""
# transformer-calculator-signature record 1: What A Transformer Calculator Is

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
    vp = inp.get("primary_voltage_v")
    np_ = inp.get("primary_turns")
    ns = inp.get("secondary_turns")
    ip = inp.get("primary_current_a")
    losses = inp.get("losses_w")
    if not _is_num(vp) or vp <= 0:
        return {"error": "The primary voltage must be a number larger than zero."}
    if not _is_whole(np_) or np_ < 1:
        return {"error": "The primary turns must be a whole number of one or more."}
    if not _is_whole(ns) or ns < 1:
        return {"error": "The secondary turns must be a whole number of one or more."}
    if not _is_num(ip) or ip < 0:
        return {"error": "The primary current must be a number zero or larger."}
    if not _is_num(losses) or losses < 0:
        return {"error": "The losses must be a number zero or larger."}
    pin = vp * ip
    if losses > pin:
        return {"error": "The losses must not be larger than the input power."}
    ratio = np_ / ns
    vs = vp / ratio
    isec = ip * ratio
    pout = pin - losses
    eff = (pout / pin * 100.0) if pin > 0 else None
    return {"primary_voltage_v": vp, "primary_turns": int(np_),
            "secondary_turns": int(ns), "primary_current_a": ip,
            "losses_w": losses, "turns_ratio": _r5(ratio),
            "secondary_voltage_v": _r5(vs), "secondary_current_a": _r5(isec),
            "output_power_w": _r5(pout),
            "efficiency_percent": _r5(eff) if eff is not None else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A transformer taking " + _fmt(res["primary_voltage_v"]) + " volts on " +
            _fmt(res["primary_turns"]) + " primary turns and " +
            _fmt(res["secondary_turns"]) + " secondary turns, at a primary current of " +
            _fmt(res["primary_current_a"]) + " amperes, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The turns ratio is the primary turns over the secondary turns: " +
            _fmt(res["primary_turns"]) + " over " + _fmt(res["secondary_turns"]) +
            " is " + _fmt(res["turns_ratio"]) + ".")

def reject_line(inp, res):
    return (f"A transformer taking {_fmt(inp.get('primary_voltage_v'))} volts on " +
            f"{_fmt(inp.get('primary_turns'))} primary turns and " +
            f"{_fmt(inp.get('secondary_turns'))} secondary turns is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook transformer takes 230 volts on 460 primary turns and 24 secondary turns, at a primary current of 0.5 amperes, with losses of 5 watts.",
            "The turns ratio is 460 over 24, which is 19.16667.",
            "The secondary voltage is 230 over 19.16667, which is 12 volts.",
            "The secondary current is 0.5 times 19.16667, which is 9.58333 amperes.",
            "The input power is 230 times 0.5, which is 115 watts, and the output power is 115 minus 5, which is 110 watts.",
            "The efficiency is 110 over 115 times one hundred, which is 95.65217 percent."]

def alt_line(inp, res):
    return ("The output power plus the losses is " +
            _fmt(res["output_power_w"] + res["losses_w"]) +
            " watts, the same input power.")

def alt_agrees(inp, res):
    return abs((res["output_power_w"] + res["losses_w"]) - (res["primary_voltage_v"] * res["primary_current_a"])) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"turns ratio {_fmt(res['turns_ratio'])}",
            f"secondary voltage {_fmt(res['secondary_voltage_v'])} V",
            f"secondary current {_fmt(res['secondary_current_a'])} A",
            f"output power {_fmt(res['output_power_w'])} W",
            f"efficiency {_fmt(res['efficiency_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nps = rng.choice([100, 200, 460, 1000])
        nss = rng.choice([12, 24, 100, 230])
        if nps / nss > 10.0:
            over += 1
    return f"100 seeded transformers: {over} with a turns ratio over 10 and {100 - over} at or under it."

inputs = {'primary_voltage_v': 230, 'primary_turns': 460, 'secondary_turns': 24, 'primary_current_a': 0.5, 'losses_w': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

