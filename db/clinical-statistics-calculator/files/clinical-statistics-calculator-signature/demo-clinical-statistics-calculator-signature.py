"""Demo program for the Clinical Statistics Calculator Database (clinical-statistics-calculator-signature).
Run: python3 demo-clinical-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# clinical-statistics-calculator-signature record 1: What A Clinical Statistics Calculator Is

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
    v = inp.get("successes")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The successes must be a whole number zero or larger."}
    successes = int(v)
    v = inp.get("trials")
    if not _is_whole(v) or v < 1 or v > 100000:
        return {"error": "The trials must be a whole number from one to one hundred thousand."}
    trials = int(v)
    v = inp.get("reference_rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The reference rate must be a number from zero to one hundred."}
    reference_rate_percent = v

    if successes > trials:
        return {"error": "The successes cannot be more than the trials."}
    p = successes / trials
    proportion_percent = p * 100.0
    expected_count = trials * reference_rate_percent / 100.0
    difference_percent = proportion_percent - reference_rate_percent
    standard_error_percent = math.sqrt(p * (1.0 - p) / trials) * 100.0

    res = {"successes": successes, "trials": trials, "reference_rate_percent": reference_rate_percent}
    res["proportion_percent"] = _r5(proportion_percent)
    res["expected_count"] = _r5(expected_count)
    res["difference_percent"] = _r5(difference_percent)
    res["standard_error_percent"] = _r5(standard_error_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("successes " + _fmt(res["successes"]) + " successes")
    parts.append("trials " + _fmt(res["trials"]) + " trials")
    parts.append("reference rate " + _fmt(res["reference_rate_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("successes " + _fmt(inp.get("successes")) + " successes")
    parts.append("trials " + _fmt(inp.get("trials")) + " trials")
    parts.append("reference rate " + _fmt(inp.get("reference_rate_percent")) + " percent")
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
    return [f"proportion {_fmt(res['proportion_percent'])} percent", f"expected count {_fmt(res['expected_count'])} successes", f"difference {_fmt(res['difference_percent'])} percentage points", f"standard error {_fmt(res['standard_error_percent'])} percentage points"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["proportion_percent"] > 40:
            over += 1
    return f"100 seeded clinical statistics: {over} with proportion over 40 and {100 - over} at or under it."

TABLES = {'successes': [0, 10, 25, 45, 90], 'trials': [100, 200, 500], 'reference_rate_percent': [0, 25, 50, 75, 100]}

inputs = {'successes': 45, 'trials': 100, 'reference_rate_percent': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

