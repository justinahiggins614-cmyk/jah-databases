"""Demo program for the Solar Energy Calculator Database (solar-energy-calculator-signature).
Run: python3 demo-solar-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# solar-energy-calculator-signature record 1: What A Solar Energy Calculator Is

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
    v = inp.get("panel_area_m2")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The panel area must be a number zero or larger."}
    panel_area_m2 = v
    v = inp.get("irradiance_w_m2")
    if not _is_num(v) or v < 0 or v > 2000:
        return {"error": "The sunlight must be a number zero or larger."}
    irradiance_w_m2 = v
    v = inp.get("hours_per_day")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The hours of sun must be a number from zero to twenty-four."}
    hours_per_day = v
    v = inp.get("efficiency_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The share turned into power must be a number from zero to one hundred."}
    efficiency_percent = v

    daily_energy_kwh = panel_area_m2 * irradiance_w_m2 * hours_per_day * (efficiency_percent / 100.0) / 1000.0
    peak_power_kw = panel_area_m2 * irradiance_w_m2 * (efficiency_percent / 100.0) / 1000.0
    monthly_energy_kwh = daily_energy_kwh * 30.0
    annual_energy_kwh = daily_energy_kwh * 365.0

    res = {"panel_area_m2": panel_area_m2, "irradiance_w_m2": irradiance_w_m2, "hours_per_day": hours_per_day, "efficiency_percent": efficiency_percent}
    res["daily_energy_kwh"] = _r5(daily_energy_kwh)
    res["peak_power_kw"] = _r5(peak_power_kw)
    res["monthly_energy_kwh"] = _r5(monthly_energy_kwh)
    res["annual_energy_kwh"] = _r5(annual_energy_kwh)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("panel area " + _fmt(res["panel_area_m2"]) + " square metres")
    parts.append("sunlight " + _fmt(res["irradiance_w_m2"]) + " watts per square metre")
    parts.append("hours of sun " + _fmt(res["hours_per_day"]) + " hours")
    parts.append("share turned into power " + _fmt(res["efficiency_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("panel area " + _fmt(inp.get("panel_area_m2")) + " square metres")
    parts.append("sunlight " + _fmt(inp.get("irradiance_w_m2")) + " watts per square metre")
    parts.append("hours of sun " + _fmt(inp.get("hours_per_day")) + " hours")
    parts.append("share turned into power " + _fmt(inp.get("efficiency_percent")) + " percent")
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
    return [f"daily energy {_fmt(res['daily_energy_kwh'])} kilowatt hours", f"peak power {_fmt(res['peak_power_kw'])} kilowatts", f"monthly energy {_fmt(res['monthly_energy_kwh'])} kilowatt hours", f"yearly energy {_fmt(res['annual_energy_kwh'])} kilowatt hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["daily_energy_kwh"] > 5:
            over += 1
    return f"100 seeded solar energy days: {over} with daily energy over 5 and {100 - over} at or under it."

TABLES = {'panel_area_m2': [1, 10, 20, 50], 'irradiance_w_m2': [200, 500, 800, 1000], 'hours_per_day': [1, 3, 5, 8], 'efficiency_percent': [10, 15, 20, 25]}

inputs = {'panel_area_m2': 10, 'irradiance_w_m2': 1000, 'hours_per_day': 5, 'efficiency_percent': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

