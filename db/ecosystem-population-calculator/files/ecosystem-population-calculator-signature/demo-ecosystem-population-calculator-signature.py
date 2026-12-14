"""Demo program for the Ecosystem Population Calculator Database (ecosystem-population-calculator-signature).
Run: python3 demo-ecosystem-population-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-population-calculator-signature record 1: What An Ecosystem Population Calculator Is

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
            return str(int(v)) if abs(v) < 2 ** 53 else f"{v:.5f}"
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
    # Snap: a value within 4 ulps of a whole number is that whole number, so
    # a one-ulp log divergence between Python and Node cannot flip a
    # .00000/.99999 rounding. The tolerance is 4 ulps, NOT 1e-9 relative:
    # 1e-9 relative at 1e13 is ~10000, which would corrupt real values
    # (9460730472580.8 sits 0.2 from an integer).
    # Non-finite values pass through untouched: the caller's finite check
    # turns them into an honest error (a parabolic trajectory has no finite
    # semi-major axis, and math.floor(inf) would raise instead).
    if not math.isfinite(float(v)):
        return float(v)
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    if r == 0:
        return 0.0
    _n = round(r)
    if _n != 0 and abs(r - _n) <= 4 * 2 ** -52 * abs(_n):
        return float(_n)
    return r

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
    v = inp.get("initial_population")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The starting population must be a number zero or larger."}
    initial_population = v
    v = inp.get("carrying_capacity")
    if not _is_num(v) or v < 1 or v > 10000000000:
        return {"error": "The carrying capacity must be a number larger than zero."}
    carrying_capacity = v
    v = inp.get("growth_rate")
    if not _is_num(v) or v < 0.001 or v > 5:
        return {"error": "The growth rate must be a number larger than zero and no larger than five."}
    growth_rate = v
    v = inp.get("years")
    if not _is_num(v) or v < 0 or v > 200:
        return {"error": "The years must be a number zero or larger."}
    years = v

    _k = carrying_capacity
    _n0 = initial_population
    population_after_years = (_k / (1.0 + ((_k - _n0) / _n0) * math.exp(-growth_rate * years))) if _n0 > 0 else 0.0
    population_change = population_after_years - _n0
    doubling_time_years = math.log(2.0) / growth_rate
    growth_factor = (population_after_years / _n0) if _n0 > 0 else 0.0

    res = {"initial_population": initial_population, "carrying_capacity": carrying_capacity, "growth_rate": growth_rate, "years": years}
    res["population_after_years"] = _r5(population_after_years)
    res["population_change"] = _r5(population_change)
    res["doubling_time_years"] = _r5(doubling_time_years)
    res["growth_factor"] = _r5(growth_factor)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("starting population " + _fmt(res["initial_population"]) + " animals")
    parts.append("carrying capacity " + _fmt(res["carrying_capacity"]) + " animals")
    parts.append("growth rate " + _fmt(res["growth_rate"]) + " per year")
    parts.append("years " + _fmt(res["years"]) + " years")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("starting population " + _fmt(inp.get("initial_population")) + " animals")
    parts.append("carrying capacity " + _fmt(inp.get("carrying_capacity")) + " animals")
    parts.append("growth rate " + _fmt(inp.get("growth_rate")) + " per year")
    parts.append("years " + _fmt(inp.get("years")) + " years")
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
    return [f"population after the years {_fmt(res['population_after_years'])} animals", f"population change {_fmt(res['population_change'])} animals", f"doubling time {_fmt(res['doubling_time_years'])} years", f"growth factor {_fmt(res['growth_factor'])} times"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["population_after_years"] > 100:
            over += 1
    return f"100 seeded ecosystem populations: {over} with population after the years over 100 and {100 - over} at or under it."

TABLES = {'initial_population': [0, 50, 100, 500], 'carrying_capacity': [100, 500, 1000, 10000], 'growth_rate': [0.05, 0.1, 0.2, 0.5], 'years': [0, 5, 10, 20]}

inputs = {'initial_population': 100, 'carrying_capacity': 1000, 'growth_rate': 0.1, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

