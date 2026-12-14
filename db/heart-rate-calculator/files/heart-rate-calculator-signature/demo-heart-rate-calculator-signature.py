"""Demo program for the Heart Rate Calculator Database (heart-rate-calculator-signature).
Run: python3 demo-heart-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# heart-rate-calculator-signature record 1: What A Heart Rate Calculator Is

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
    v = inp.get("age")
    if not _is_whole(v) or v < 0 or v > 120:
        return {"error": "The age must be a whole number from zero to one hundred and twenty."}
    age = int(v)
    v = inp.get("resting_hr")
    if not _is_num(v) or v < 0 or v > 200:
        return {"error": "The resting heart rate must be a number from zero to two hundred."}
    resting_hr = v

    max_heart_rate = 220 - age
    heart_rate_reserve = max_heart_rate - resting_hr
    target_low = resting_hr + heart_rate_reserve * 0.5
    target_high = resting_hr + heart_rate_reserve * 0.85

    res = {"age": age, "resting_hr": resting_hr}
    res["max_heart_rate"] = _r5(max_heart_rate)
    res["heart_rate_reserve"] = _r5(heart_rate_reserve)
    res["target_low"] = _r5(target_low)
    res["target_high"] = _r5(target_high)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("age " + _fmt(res["age"]) + " years")
    parts.append("resting heart rate " + _fmt(res["resting_hr"]) + " beats per minute")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("age " + _fmt(inp.get("age")) + " years")
    parts.append("resting heart rate " + _fmt(inp.get("resting_hr")) + " beats per minute")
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
    return [f"maximum heart rate {_fmt(res['max_heart_rate'])} beats per minute", f"heart rate reserve {_fmt(res['heart_rate_reserve'])} beats per minute", f"lower target {_fmt(res['target_low'])} beats per minute", f"upper target {_fmt(res['target_high'])} beats per minute"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["max_heart_rate"] > 150:
            over += 1
    return f"100 seeded heart rate zones: {over} with maximum heart rate over 150 and {100 - over} at or under it."

TABLES = {'age': [20, 30, 40, 50, 60], 'resting_hr': [40, 50, 60, 70, 80]}

inputs = {'age': 30, 'resting_hr': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

