"""Demo program for the Strength Calculator Database (strength-calculator-signature).
Run: python3 demo-strength-calculator-signature.py
The calculator computes from the numbers given.
"""
# strength-calculator-signature record 1: What A Strength Calculator Is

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
    v = inp.get("weight_kg")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The weight lifted must be a number zero or larger."}
    weight_kg = v
    v = inp.get("reps")
    if not _is_whole(v) or v < 1 or v > 30:
        return {"error": "The repetitions must be a whole number from one to thirty."}
    reps = int(v)

    epley_1rm = weight_kg * (1.0 + reps / 30.0)
    brzycki_1rm = weight_kg * 36.0 / (37.0 - reps)
    lombardi_1rm = weight_kg * (reps ** 0.1)
    average_1rm = (epley_1rm + brzycki_1rm + lombardi_1rm) / 3.0

    res = {"weight_kg": weight_kg, "reps": reps}
    res["epley_1rm"] = _r5(epley_1rm)
    res["brzycki_1rm"] = _r5(brzycki_1rm)
    res["lombardi_1rm"] = _r5(lombardi_1rm)
    res["average_1rm"] = _r5(average_1rm)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("weight lifted " + _fmt(res["weight_kg"]) + " kilograms")
    parts.append("repetitions " + _fmt(res["reps"]) + " repetitions")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("weight lifted " + _fmt(inp.get("weight_kg")) + " kilograms")
    parts.append("repetitions " + _fmt(inp.get("reps")) + " repetitions")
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
    return [f"Epley estimate {_fmt(res['epley_1rm'])} kilograms", f"Brzycki estimate {_fmt(res['brzycki_1rm'])} kilograms", f"Lombardi estimate {_fmt(res['lombardi_1rm'])} kilograms", f"average estimate {_fmt(res['average_1rm'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["epley_1rm"] > 100:
            over += 1
    return f"100 seeded strength estimates: {over} with Epley estimate over 100 and {100 - over} at or under it."

TABLES = {'weight_kg': [20, 50, 100, 150, 200], 'reps': [1, 3, 5, 8, 10]}

inputs = {'weight_kg': 100, 'reps': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

