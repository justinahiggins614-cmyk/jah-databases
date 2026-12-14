"""Demo program for the Date Calculator Database (date-calculator-signature).
Run: python3 demo-date-calculator-signature.py
The calculator computes from the numbers given.
"""
# date-calculator-signature record 25: What A Date Calculator Is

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
    v = inp.get("start_day")
    if not _is_num(v) or v < 0 or v > 36525:
        return {"error": "The start day must be a number from zero to thirty-six thousand five hundred and twenty-five."}
    start_day = v
    v = inp.get("span_days")
    if not _is_num(v) or v < 0 or v > 36525:
        return {"error": "The span must be a number from zero to thirty-six thousand five hundred and twenty-five days."}
    span_days = v

    end_day = start_day + span_days
    days = span_days
    weeks = span_days / 7.0
    years = span_days / 365.25

    res = {"start_day": start_day, "span_days": span_days}
    res["end_day"] = _r5(end_day)
    res["days"] = _r5(days)
    res["weeks"] = _r5(weeks)
    res["years"] = _r5(years)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("start day " + _fmt(res["start_day"]) + " days after the first of January")
    parts.append("span " + _fmt(res["span_days"]) + " days")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("start day " + _fmt(inp.get("start_day")) + " days after the first of January")
    parts.append("span " + _fmt(inp.get("span_days")) + " days")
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
    return [f"end day {_fmt(res['end_day'])} days after the first of January", f"days {_fmt(res['days'])} days", f"weeks {_fmt(res['weeks'])} weeks", f"years {_fmt(res['years'])} years"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["end_day"] > 90:
            over += 1
    return f"100 seeded date calculations: {over} with end day over 90 and {100 - over} at or under it."

TABLES = {'start_day': [0, 30, 90, 365], 'span_days': [0, 30, 90, 365]}

inputs = {'start_day': 30, 'span_days': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

