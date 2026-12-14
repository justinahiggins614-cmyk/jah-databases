"""Demo program for the Building Energy Calculator Database (building-energy-calculator-signature).
Run: python3 demo-building-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-energy-calculator-signature record 1: What A Building Energy Calculator Is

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
    v = inp.get("power_kw")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The power must be a number zero or larger."}
    power_kw = v
    v = inp.get("hours_per_day")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The hours per day must be a number from zero to twenty-four."}
    hours_per_day = v
    v = inp.get("days_per_year")
    if not _is_whole(v) or v < 0 or v > 366:
        return {"error": "The days must be a whole number from zero to three hundred sixty-six."}
    days_per_year = int(v)
    v = inp.get("price_per_kwh")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The price must be a number zero or larger."}
    price_per_kwh = v

    daily_kwh = power_kw * hours_per_day
    annual_kwh = daily_kwh * days_per_year
    annual_cost = annual_kwh * price_per_kwh
    monthly_kwh = annual_kwh / 12.0

    res = {"power_kw": power_kw, "hours_per_day": hours_per_day, "days_per_year": days_per_year, "price_per_kwh": price_per_kwh}
    res["daily_kwh"] = _r5(daily_kwh)
    res["annual_kwh"] = _r5(annual_kwh)
    res["annual_cost"] = _r5(annual_cost)
    res["monthly_kwh"] = _r5(monthly_kwh)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("power " + _fmt(res["power_kw"]) + " kilowatts")
    parts.append("hours per day " + _fmt(res["hours_per_day"]) + " hours")
    parts.append("days " + _fmt(res["days_per_year"]) + " days")
    parts.append("price " + _fmt(res["price_per_kwh"]) + " dollars per kilowatt-hour")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("power " + _fmt(inp.get("power_kw")) + " kilowatts")
    parts.append("hours per day " + _fmt(inp.get("hours_per_day")) + " hours")
    parts.append("days " + _fmt(inp.get("days_per_year")) + " days")
    parts.append("price " + _fmt(inp.get("price_per_kwh")) + " dollars per kilowatt-hour")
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
    return [f"daily energy {_fmt(res['daily_kwh'])} kilowatt-hours", f"annual energy {_fmt(res['annual_kwh'])} kilowatt-hours", f"annual cost {_fmt(res['annual_cost'])} dollars", f"monthly energy {_fmt(res['monthly_kwh'])} kilowatt-hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["daily_kwh"] > 5000:
            over += 1
    return f"100 seeded building energies: {over} with daily energy over 5000 and {100 - over} at or under it."

TABLES = {'power_kw': [0, 1, 2, 5, 10], 'hours_per_day': [0, 4, 8, 10, 24], 'days_per_year': [0, 30, 100, 300, 365], 'price_per_kwh': [0, 0.1, 0.15, 0.2, 0.5]}

inputs = {'power_kw': 5, 'hours_per_day': 8, 'days_per_year': 150, 'price_per_kwh': 0.15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

