"""Demo program for the Epidemiology Calculator Database (epidemiology-calculator-signature).
Run: python3 demo-epidemiology-calculator-signature.py
The calculator computes from the numbers given.
"""
# epidemiology-calculator-signature record 1: What An Epidemiology Calculator Is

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
    v = inp.get("new_cases")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The new case count must be a number zero or larger."}
    new_cases = v
    v = inp.get("population")
    if not _is_num(v) or v < 1 or v > 10000000000:
        return {"error": "The population must be a number larger than zero."}
    population = v
    v = inp.get("days")
    if not _is_num(v) or v < 1 or v > 3650:
        return {"error": "The days watched must be a number from one to three thousand six hundred and fifty."}
    days = v
    v = inp.get("r0")
    if not _is_num(v) or v < 0 or v > 20:
        return {"error": "The reproduction number must be a number from zero to twenty."}
    r0 = v

    incidence_per_100k = new_cases / population * 100000.0
    annual_incidence_per_100k = incidence_per_100k * 365.0 / days
    attack_rate_percent = new_cases / population * 100.0
    expected_secondary_cases = new_cases * r0

    res = {"new_cases": new_cases, "population": population, "days": days, "r0": r0}
    res["incidence_per_100k"] = _r5(incidence_per_100k)
    res["annual_incidence_per_100k"] = _r5(annual_incidence_per_100k)
    res["attack_rate_percent"] = _r5(attack_rate_percent)
    res["expected_secondary_cases"] = _r5(expected_secondary_cases)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("new cases " + _fmt(res["new_cases"]) + " cases")
    parts.append("population " + _fmt(res["population"]) + " people")
    parts.append("days watched " + _fmt(res["days"]) + " days")
    parts.append("reproduction number " + _fmt(res["r0"]) + " new cases per case")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("new cases " + _fmt(inp.get("new_cases")) + " cases")
    parts.append("population " + _fmt(inp.get("population")) + " people")
    parts.append("days watched " + _fmt(inp.get("days")) + " days")
    parts.append("reproduction number " + _fmt(inp.get("r0")) + " new cases per case")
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
    return [f"incidence rate {_fmt(res['incidence_per_100k'])} cases per hundred thousand people", f"annual incidence rate {_fmt(res['annual_incidence_per_100k'])} cases per hundred thousand people per year", f"attack rate {_fmt(res['attack_rate_percent'])} percent", f"expected secondary cases {_fmt(res['expected_secondary_cases'])} cases"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["incidence_per_100k"] > 100:
            over += 1
    return f"100 seeded epidemiology rates: {over} with incidence rate over 100 and {100 - over} at or under it."

TABLES = {'new_cases': [0, 10, 100, 250, 1000], 'population': [1000, 10000, 50000, 100000], 'days': [1, 30, 90, 365], 'r0': [0, 1, 2.5, 5]}

inputs = {'new_cases': 250, 'population': 50000, 'days': 365, 'r0': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

