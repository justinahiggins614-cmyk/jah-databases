"""Demo program for the Climate Calculator Database (climate-calculator-signature).
Run: python3 demo-climate-calculator-signature.py
The calculator computes from the numbers given.
"""
# climate-calculator-signature record 1: What A Climate Calculator Is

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
    v = inp.get("mean_temp_c")
    if not _is_num(v) or v < -9 or v > 50:
        return {"error": "The mean temperature must be a number from minus nine to fifty degrees."}
    mean_temp_c = v
    v = inp.get("annual_rainfall_mm")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The yearly rainfall must be a number zero or larger."}
    annual_rainfall_mm = v
    v = inp.get("warmest_month_temp_c")
    if not _is_num(v) or v < -50 or v > 60:
        return {"error": "The warmest month must be a number from minus fifty to sixty degrees."}
    warmest_month_temp_c = v
    v = inp.get("coldest_month_temp_c")
    if not _is_num(v) or v < -60 or v > 50:
        return {"error": "The coldest month must be a number from minus sixty to fifty degrees."}
    coldest_month_temp_c = v
    v = inp.get("latitude_deg")
    if not _is_num(v) or v < 1 or v > 90:
        return {"error": "The latitude must be a number from one to ninety degrees."}
    latitude_deg = v

    if warmest_month_temp_c < coldest_month_temp_c:
        return {"error": "The warmest month must not be colder than the coldest month."}
    annual_temperature_range_c = warmest_month_temp_c - coldest_month_temp_c
    de_martonne_aridity_index = annual_rainfall_mm / (mean_temp_c + 10.0)
    mean_monthly_rainfall_mm = annual_rainfall_mm / 12.0
    gorczynski_continentality = 1.7 * annual_temperature_range_c / math.sin(math.radians(latitude_deg)) - 20.4

    res = {"mean_temp_c": mean_temp_c, "annual_rainfall_mm": annual_rainfall_mm, "warmest_month_temp_c": warmest_month_temp_c, "coldest_month_temp_c": coldest_month_temp_c, "latitude_deg": latitude_deg}
    res["annual_temperature_range_c"] = _r5(annual_temperature_range_c)
    res["de_martonne_aridity_index"] = _r5(de_martonne_aridity_index)
    res["mean_monthly_rainfall_mm"] = _r5(mean_monthly_rainfall_mm)
    res["gorczynski_continentality"] = _r5(gorczynski_continentality)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("mean temperature " + _fmt(res["mean_temp_c"]) + " degrees Celsius")
    parts.append("yearly rainfall " + _fmt(res["annual_rainfall_mm"]) + " millimetres")
    parts.append("warmest month " + _fmt(res["warmest_month_temp_c"]) + " degrees Celsius")
    parts.append("coldest month " + _fmt(res["coldest_month_temp_c"]) + " degrees Celsius")
    parts.append("latitude " + _fmt(res["latitude_deg"]) + " degrees")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("mean temperature " + _fmt(inp.get("mean_temp_c")) + " degrees Celsius")
    parts.append("yearly rainfall " + _fmt(inp.get("annual_rainfall_mm")) + " millimetres")
    parts.append("warmest month " + _fmt(inp.get("warmest_month_temp_c")) + " degrees Celsius")
    parts.append("coldest month " + _fmt(inp.get("coldest_month_temp_c")) + " degrees Celsius")
    parts.append("latitude " + _fmt(inp.get("latitude_deg")) + " degrees")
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
    return [f"yearly temperature range {_fmt(res['annual_temperature_range_c'])} degrees Celsius", f"dryness index {_fmt(res['de_martonne_aridity_index'])} index points", f"monthly rainfall {_fmt(res['mean_monthly_rainfall_mm'])} millimetres", f"continentality index {_fmt(res['gorczynski_continentality'])} index points"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["annual_temperature_range_c"] > 15:
            over += 1
    return f"100 seeded climate ranges: {over} with yearly temperature range over 15 and {100 - over} at or under it."

TABLES = {'mean_temp_c': [-5, 0, 15, 25], 'annual_rainfall_mm': [0, 100, 800, 2000], 'warmest_month_temp_c': [20, 25, 30, 35], 'coldest_month_temp_c': [-10, 0, 5, 10, 15], 'latitude_deg': [30, 45, 60, 89]}

inputs = {'mean_temp_c': 15, 'annual_rainfall_mm': 800, 'warmest_month_temp_c': 25, 'coldest_month_temp_c': 5, 'latitude_deg': 45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

