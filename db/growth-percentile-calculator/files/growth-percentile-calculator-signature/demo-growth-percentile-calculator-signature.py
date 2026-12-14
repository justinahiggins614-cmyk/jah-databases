"""Demo program for the Growth Percentile Calculator Database (growth-percentile-calculator-signature).
Run: python3 demo-growth-percentile-calculator-signature.py
The calculator computes from the numbers given.
"""
# growth-percentile-calculator-signature record 1: What A Growth Percentile Calculator Is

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
    v = inp.get("measurement")
    if not _is_num(v) or v < 1 or v > 300:
        return {"error": "The measurement must be a number from one to three hundred."}
    measurement = v
    v = inp.get("age_months")
    if not _is_whole(v) or v < 0 or v > 240:
        return {"error": "The age must be a whole number from zero to two hundred and forty."}
    age_months = int(v)
    v = inp.get("median")
    if not _is_num(v) or v < 1 or v > 300:
        return {"error": "The reference median must be a number from one to three hundred."}
    median = v
    v = inp.get("sd")
    if not _is_num(v) or v < 0.1 or v > 50:
        return {"error": "The reference spread must be a number from one tenth to fifty."}
    sd = v

    z_score = (measurement - median) / sd
    percentile = 100.0 / (1.0 + math.exp(-1.702 * z_score))
    deviation = measurement - median
    percent_of_median = measurement / median * 100.0

    res = {"measurement": measurement, "age_months": age_months, "median": median, "sd": sd}
    res["z_score"] = _r5(z_score)
    res["percentile"] = _r5(percentile)
    res["deviation"] = _r5(deviation)
    res["percent_of_median"] = _r5(percent_of_median)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("measurement " + _fmt(res["measurement"]) + " centimetres")
    parts.append("age " + _fmt(res["age_months"]) + " months")
    parts.append("reference median " + _fmt(res["median"]) + " centimetres")
    parts.append("reference spread " + _fmt(res["sd"]) + " centimetres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("measurement " + _fmt(inp.get("measurement")) + " centimetres")
    parts.append("age " + _fmt(inp.get("age_months")) + " months")
    parts.append("reference median " + _fmt(inp.get("median")) + " centimetres")
    parts.append("reference spread " + _fmt(inp.get("sd")) + " centimetres")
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
    return [f"z score {_fmt(res['z_score'])} standard deviations", f"percentile {_fmt(res['percentile'])} percentile", f"deviation from median {_fmt(res['deviation'])} centimetres", f"share of median {_fmt(res['percent_of_median'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["z_score"] > 75:
            over += 1
    return f"100 seeded growth percentiles: {over} with z score over 75 and {100 - over} at or under it."

TABLES = {'measurement': [80, 90, 100, 110, 120], 'age_months': [12, 24, 60, 120], 'median': [85, 90, 95, 100], 'sd': [3, 5, 8]}

inputs = {'measurement': 100, 'age_months': 60, 'median': 95, 'sd': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

