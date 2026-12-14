"""Demo program for the Gestational Age Calculator Database (gestational-age-calculator-signature).
Run: python3 demo-gestational-age-calculator-signature.py
The calculator computes from the numbers given.
"""
# gestational-age-calculator-signature record 1: What A Gestational Age Calculator Is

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
    v = inp.get("days_since_lmp")
    if not _is_whole(v) or v < 0 or v > 300:
        return {"error": "The days since the last menstrual period must be a whole number from zero to three hundred."}
    days_since_lmp = int(v)
    v = inp.get("cycle_length_days")
    if not _is_whole(v) or v < 21 or v > 45:
        return {"error": "The cycle length must be a whole number from twenty-one to forty-five."}
    cycle_length_days = int(v)

    gestational_weeks = days_since_lmp / 7.0
    gestational_days = days_since_lmp % 7
    trimester = 1 if gestational_weeks < 14 else (2 if gestational_weeks < 28 else 3)
    due_in_days = 280 + (cycle_length_days - 28) - days_since_lmp

    res = {"days_since_lmp": days_since_lmp, "cycle_length_days": cycle_length_days}
    res["gestational_weeks"] = _r5(gestational_weeks)
    res["gestational_days"] = _r5(gestational_days)
    res["trimester"] = _r5(trimester)
    res["due_in_days"] = _r5(due_in_days)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("days since last menstrual period " + _fmt(res["days_since_lmp"]) + " days")
    parts.append("cycle length " + _fmt(res["cycle_length_days"]) + " days")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("days since last menstrual period " + _fmt(inp.get("days_since_lmp")) + " days")
    parts.append("cycle length " + _fmt(inp.get("cycle_length_days")) + " days")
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
    return [f"gestational age {_fmt(res['gestational_weeks'])} weeks", f"extra days {_fmt(res['gestational_days'])} days", f"trimester {_fmt(res['trimester'])} trimester", f"days until due date {_fmt(res['due_in_days'])} days"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["gestational_weeks"] > 20:
            over += 1
    return f"100 seeded gestational ages: {over} with gestational age over 20 and {100 - over} at or under it."

TABLES = {'days_since_lmp': [0, 28, 70, 140, 280], 'cycle_length_days': [21, 28, 35]}

inputs = {'days_since_lmp': 70, 'cycle_length_days': 28}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

