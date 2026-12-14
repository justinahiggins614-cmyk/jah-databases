"""Demo program for the Seed Density Calculator Database (seed-density-calculator-signature).
Run: python3 demo-seed-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# seed-density-calculator-signature record 1: What A Seed Density Calculator Is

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
    v = inp.get("area_ha")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The field area must be a number zero or larger."}
    area_ha = v
    v = inp.get("seeds_per_m2")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The seeds on each square metre must be a number zero or larger."}
    seeds_per_m2 = v
    v = inp.get("germination_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The sprouting share must be a number from zero to one hundred."}
    germination_percent = v
    v = inp.get("thousand_seed_weight_g")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The weight of a thousand seeds must be a number from one tenth of a gram to one thousand grams."}
    thousand_seed_weight_g = v

    total_seeds = area_ha * 10000.0 * seeds_per_m2
    viable_seeds = total_seeds * (germination_percent / 100.0)
    seed_rate_kg_per_ha = seeds_per_m2 * thousand_seed_weight_g / 100.0
    total_seed_kg = seed_rate_kg_per_ha * area_ha

    res = {"area_ha": area_ha, "seeds_per_m2": seeds_per_m2, "germination_percent": germination_percent, "thousand_seed_weight_g": thousand_seed_weight_g}
    res["total_seeds"] = _r5(total_seeds)
    res["viable_seeds"] = _r5(viable_seeds)
    res["seed_rate_kg_per_ha"] = _r5(seed_rate_kg_per_ha)
    res["total_seed_kg"] = _r5(total_seed_kg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("field area " + _fmt(res["area_ha"]) + " hectares")
    parts.append("seeds on each square metre " + _fmt(res["seeds_per_m2"]) + " seeds per square metre")
    parts.append("sprouting share " + _fmt(res["germination_percent"]) + " percent")
    parts.append("weight of a thousand seeds " + _fmt(res["thousand_seed_weight_g"]) + " grams")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("field area " + _fmt(inp.get("area_ha")) + " hectares")
    parts.append("seeds on each square metre " + _fmt(inp.get("seeds_per_m2")) + " seeds per square metre")
    parts.append("sprouting share " + _fmt(inp.get("germination_percent")) + " percent")
    parts.append("weight of a thousand seeds " + _fmt(inp.get("thousand_seed_weight_g")) + " grams")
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
    return [f"total seeds {_fmt(res['total_seeds'])} seeds", f"viable seeds {_fmt(res['viable_seeds'])} seeds", f"seed rate {_fmt(res['seed_rate_kg_per_ha'])} kilograms per hectare", f"total seed weight {_fmt(res['total_seed_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_seeds"] > 1000000:
            over += 1
    return f"100 seeded seed counts: {over} with total seeds over 1000000 and {100 - over} at or under it."

TABLES = {'area_ha': [1, 2, 5, 10], 'seeds_per_m2': [50, 100, 200, 400], 'germination_percent': [0, 45, 90, 100], 'thousand_seed_weight_g': [10, 25, 40, 100]}

inputs = {'area_ha': 5, 'seeds_per_m2': 200, 'germination_percent': 45, 'thousand_seed_weight_g': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

