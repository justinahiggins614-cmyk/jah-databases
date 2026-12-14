"""Demo program for the Environmental Impact Calculator Database (environmental-impact-calculator-signature).
Run: python3 demo-environmental-impact-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-impact-calculator-signature record 1: What An Environmental Impact Calculator Is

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
    v = inp.get("electricity_kwh")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The electricity used must be a number zero or larger."}
    electricity_kwh = v
    v = inp.get("car_km")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The car travel must be a number zero or larger."}
    car_km = v
    v = inp.get("flights")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The flight count must be a number zero or larger."}
    flights = v
    v = inp.get("waste_kg")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The waste must be a number zero or larger."}
    waste_kg = v

    electricity_co2_kg = electricity_kwh * 0.4
    transport_co2_kg = car_km * 0.12 + flights * 500.0
    waste_co2_kg = waste_kg * 0.5
    total_co2_kg = electricity_co2_kg + transport_co2_kg + waste_co2_kg

    res = {"electricity_kwh": electricity_kwh, "car_km": car_km, "flights": flights, "waste_kg": waste_kg}
    res["electricity_co2_kg"] = _r5(electricity_co2_kg)
    res["transport_co2_kg"] = _r5(transport_co2_kg)
    res["waste_co2_kg"] = _r5(waste_co2_kg)
    res["total_co2_kg"] = _r5(total_co2_kg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("electricity used " + _fmt(res["electricity_kwh"]) + " kilowatt-hours")
    parts.append("car travel " + _fmt(res["car_km"]) + " kilometres")
    parts.append("flights " + _fmt(res["flights"]) + " flights")
    parts.append("waste " + _fmt(res["waste_kg"]) + " kilograms")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("electricity used " + _fmt(inp.get("electricity_kwh")) + " kilowatt-hours")
    parts.append("car travel " + _fmt(inp.get("car_km")) + " kilometres")
    parts.append("flights " + _fmt(inp.get("flights")) + " flights")
    parts.append("waste " + _fmt(inp.get("waste_kg")) + " kilograms")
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
    return [f"electricity carbon dioxide {_fmt(res['electricity_co2_kg'])} kilograms", f"transport carbon dioxide {_fmt(res['transport_co2_kg'])} kilograms", f"waste carbon dioxide {_fmt(res['waste_co2_kg'])} kilograms", f"total carbon dioxide {_fmt(res['total_co2_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["electricity_co2_kg"] > 1000:
            over += 1
    return f"100 seeded environmental impacts: {over} with electricity carbon dioxide over 1000 and {100 - over} at or under it."

TABLES = {'electricity_kwh': [0, 1000, 3000, 10000], 'car_km': [0, 5000, 10000, 50000], 'flights': [0, 1, 2, 5], 'waste_kg': [0, 100, 500, 2000]}

inputs = {'electricity_kwh': 3000, 'car_km': 10000, 'flights': 2, 'waste_kg': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

