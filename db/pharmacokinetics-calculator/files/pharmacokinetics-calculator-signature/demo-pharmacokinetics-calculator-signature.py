"""Demo program for the Pharmacokinetics Calculator Database (pharmacokinetics-calculator-signature).
Run: python3 demo-pharmacokinetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# pharmacokinetics-calculator-signature record 1: What A Pharmacokinetics Calculator Is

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
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("dose_mg")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The dose must be a number zero or larger."}
    dose_mg = v
    v = inp.get("half_life_h")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The half-life must be a number from one tenth of an hour to one thousand hours."}
    half_life_h = v
    v = inp.get("time_h")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The time passed must be a number zero or larger."}
    time_h = v
    v = inp.get("volume_l")
    if not _is_num(v) or v < 0.1 or v > 10000:
        return {"error": "The volume of distribution must be a number from one tenth of a litre to ten thousand litres."}
    volume_l = v

    elimination_rate = math.log(2.0) / half_life_h
    remaining_mg = dose_mg * math.exp(-elimination_rate * time_h)
    remaining_percent = (remaining_mg / dose_mg * 100.0) if dose_mg > 0 else 0.0
    clearance_l_per_h = elimination_rate * volume_l

    res = {"dose_mg": dose_mg, "half_life_h": half_life_h, "time_h": time_h, "volume_l": volume_l}
    res["elimination_rate"] = _r5(elimination_rate)
    res["remaining_mg"] = _r5(remaining_mg)
    res["remaining_percent"] = _r5(remaining_percent)
    res["clearance_l_per_h"] = _r5(clearance_l_per_h)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("dose " + _fmt(res["dose_mg"]) + " milligrams")
    parts.append("half-life " + _fmt(res["half_life_h"]) + " hours")
    parts.append("time passed " + _fmt(res["time_h"]) + " hours")
    parts.append("volume of distribution " + _fmt(res["volume_l"]) + " litres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("dose " + _fmt(inp.get("dose_mg")) + " milligrams")
    parts.append("half-life " + _fmt(inp.get("half_life_h")) + " hours")
    parts.append("time passed " + _fmt(inp.get("time_h")) + " hours")
    parts.append("volume of distribution " + _fmt(inp.get("volume_l")) + " litres")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"elimination rate {_fmt(res['elimination_rate'])} per hour", f"amount remaining {_fmt(res['remaining_mg'])} milligrams", f"amount remaining {_fmt(res['remaining_percent'])} percent", f"clearance {_fmt(res['clearance_l_per_h'])} litres per hour"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["elimination_rate"] > 0.1:
            over += 1
    return f"100 seeded pharmacokinetic values: {over} with elimination rate over 0.1 and {100 - over} at or under it."

TABLES = {'dose_mg': [0, 100, 250, 500, 1000], 'half_life_h': [1, 2, 4, 8, 12], 'time_h': [0, 1, 4, 8, 24], 'volume_l': [10, 25, 50, 100]}

inputs = {'dose_mg': 500, 'half_life_h': 4, 'time_h': 8, 'volume_l': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

