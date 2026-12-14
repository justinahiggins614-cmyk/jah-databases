"""Demo program for the Population Health Calculator Database (population-health-calculator-signature).
Run: python3 demo-population-health-calculator-signature.py
The calculator computes from the numbers given.
"""
# population-health-calculator-signature record 1: What A Population Health Calculator Is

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
    v = inp.get("population")
    if not _is_num(v) or v < 1 or v > 10000000000:
        return {"error": "The population must be a number larger than zero."}
    population = v
    v = inp.get("deaths")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The death count must be a number zero or larger."}
    deaths = v
    v = inp.get("births")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The birth count must be a number zero or larger."}
    births = v
    v = inp.get("disease_cases")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The disease case count must be a number zero or larger."}
    disease_cases = v

    mortality_per_1000 = deaths / population * 1000.0
    birth_rate_per_1000 = births / population * 1000.0
    natural_increase_per_1000 = (births - deaths) / population * 1000.0
    disease_rate_per_100k = disease_cases / population * 100000.0

    res = {"population": population, "deaths": deaths, "births": births, "disease_cases": disease_cases}
    res["mortality_per_1000"] = _r5(mortality_per_1000)
    res["birth_rate_per_1000"] = _r5(birth_rate_per_1000)
    res["natural_increase_per_1000"] = _r5(natural_increase_per_1000)
    res["disease_rate_per_100k"] = _r5(disease_rate_per_100k)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("population " + _fmt(res["population"]) + " people")
    parts.append("deaths " + _fmt(res["deaths"]) + " deaths")
    parts.append("births " + _fmt(res["births"]) + " births")
    parts.append("disease cases " + _fmt(res["disease_cases"]) + " cases")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("population " + _fmt(inp.get("population")) + " people")
    parts.append("deaths " + _fmt(inp.get("deaths")) + " deaths")
    parts.append("births " + _fmt(inp.get("births")) + " births")
    parts.append("disease cases " + _fmt(inp.get("disease_cases")) + " cases")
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
    return [f"mortality rate {_fmt(res['mortality_per_1000'])} deaths per thousand people", f"birth rate {_fmt(res['birth_rate_per_1000'])} births per thousand people", f"natural increase {_fmt(res['natural_increase_per_1000'])} people per thousand people", f"disease rate {_fmt(res['disease_rate_per_100k'])} cases per hundred thousand people"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["mortality_per_1000"] > 5:
            over += 1
    return f"100 seeded population health rates: {over} with mortality rate over 5 and {100 - over} at or under it."

TABLES = {'population': [10000, 50000, 100000, 1000000], 'deaths': [0, 100, 800, 5000], 'births': [0, 500, 1200, 10000], 'disease_cases': [0, 100, 500, 5000]}

inputs = {'population': 100000, 'deaths': 800, 'births': 1200, 'disease_cases': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

