"""Demo program for the Recovery Calculator Database (recovery-calculator-signature).
Run: python3 demo-recovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# recovery-calculator-signature record 1: What A Recovery Calculator Is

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
    v = inp.get("sleep_hours")
    if not _is_num(v) or v < 0 or v > 16:
        return {"error": "The sleep must be a number from zero to sixteen."}
    sleep_hours = v
    v = inp.get("soreness")
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The soreness must be a number from zero to ten."}
    soreness = v
    v = inp.get("resting_hr")
    if not _is_num(v) or v < 30 or v > 200:
        return {"error": "The resting heart rate must be a number from thirty to two hundred."}
    resting_hr = v
    v = inp.get("baseline_hr")
    if not _is_num(v) or v < 30 or v > 200:
        return {"error": "The usual resting heart rate must be a number from thirty to two hundred."}
    baseline_hr = v

    sleep_points = (sleep_hours - 7.0) * 4.0
    soreness_points = -soreness * 3.0
    hr_points = -max(0.0, resting_hr - baseline_hr) * 2.0
    recovery_score = min(100.0, max(0.0, 60.0 + sleep_points + soreness_points + hr_points))

    res = {"sleep_hours": sleep_hours, "soreness": soreness, "resting_hr": resting_hr, "baseline_hr": baseline_hr}
    res["recovery_score"] = _r5(recovery_score)
    res["sleep_points"] = _r5(sleep_points)
    res["soreness_points"] = _r5(soreness_points)
    res["hr_points"] = _r5(hr_points)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("sleep " + _fmt(res["sleep_hours"]) + " hours")
    parts.append("soreness " + _fmt(res["soreness"]) + " points out of ten")
    parts.append("resting heart rate " + _fmt(res["resting_hr"]) + " beats per minute")
    parts.append("usual resting heart rate " + _fmt(res["baseline_hr"]) + " beats per minute")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("sleep " + _fmt(inp.get("sleep_hours")) + " hours")
    parts.append("soreness " + _fmt(inp.get("soreness")) + " points out of ten")
    parts.append("resting heart rate " + _fmt(inp.get("resting_hr")) + " beats per minute")
    parts.append("usual resting heart rate " + _fmt(inp.get("baseline_hr")) + " beats per minute")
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
    return [f"recovery score {_fmt(res['recovery_score'])} points out of one hundred", f"sleep points {_fmt(res['sleep_points'])} points", f"soreness points {_fmt(res['soreness_points'])} points", f"heart rate points {_fmt(res['hr_points'])} points"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["recovery_score"] > 50:
            over += 1
    return f"100 seeded recovery scores: {over} with recovery score over 50 and {100 - over} at or under it."

TABLES = {'sleep_hours': [4, 6, 7, 8, 9], 'soreness': [0, 2, 5, 8, 10], 'resting_hr': [50, 60, 70, 80], 'baseline_hr': [50, 60, 70, 80]}

inputs = {'sleep_hours': 8, 'soreness': 2, 'resting_hr': 60, 'baseline_hr': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

