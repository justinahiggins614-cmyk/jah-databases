"""Demo program for the Vehicle Mileage Calculator Database (vehicle-mileage-calculator-signature).
Run: python3 demo-vehicle-mileage-calculator-signature.py
The calculator computes from the numbers given.
"""
# vehicle-mileage-calculator-signature record 1: What A Vehicle Mileage Calculator Is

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
    v = inp.get("distance_km")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The distance must be a number from zero to one hundred thousand kilometres."}
    distance_km = v
    v = inp.get("fuel_used_litres")
    if not _is_num(v) or v < 0.1 or v > 10000:
        return {"error": "The fuel used must be a number from one tenth to ten thousand litres."}
    fuel_used_litres = v
    v = inp.get("days")
    if not _is_whole(v) or v < 1 or v > 365:
        return {"error": "The days must be a whole number from one to three hundred and sixty-five."}
    days = int(v)
    v = inp.get("fuel_price_per_litre")
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The fuel price must be a number from zero to ten dollars per litre."}
    fuel_price_per_litre = v

    km_per_litre = distance_km / fuel_used_litres
    daily_distance_km = distance_km / days
    total_fuel_cost = fuel_used_litres * fuel_price_per_litre

    res = {"distance_km": distance_km, "fuel_used_litres": fuel_used_litres, "days": days, "fuel_price_per_litre": fuel_price_per_litre}
    res["km_per_litre"] = _r5(km_per_litre)
    res["daily_distance_km"] = _r5(daily_distance_km)
    res["total_fuel_cost"] = _r5(total_fuel_cost)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_km"]) + " kilometres")
    parts.append("fuel used " + _fmt(res["fuel_used_litres"]) + " litres")
    parts.append("days " + _fmt(res["days"]) + " days")
    parts.append("fuel price " + _fmt(res["fuel_price_per_litre"]) + " dollars per litre")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_km")) + " kilometres")
    parts.append("fuel used " + _fmt(inp.get("fuel_used_litres")) + " litres")
    parts.append("days " + _fmt(inp.get("days")) + " days")
    parts.append("fuel price " + _fmt(inp.get("fuel_price_per_litre")) + " dollars per litre")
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
    return [f"mileage {_fmt(res['km_per_litre'])} kilometres per litre", f"daily distance {_fmt(res['daily_distance_km'])} kilometres", f"total fuel cost {_fmt(res['total_fuel_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["km_per_litre"] > 10:
            over += 1
    return f"100 seeded vehicle mileages: {over} with mileage over 10 and {100 - over} at or under it."

TABLES = {'distance_km': [0, 100, 500, 1000], 'fuel_used_litres': [10, 20, 40, 100], 'days': [1, 2, 4, 7], 'fuel_price_per_litre': [1, 1.5, 2, 3]}

inputs = {'distance_km': 500, 'fuel_used_litres': 40, 'days': 4, 'fuel_price_per_litre': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

